import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import pg from "pg";

const sourceFile = process.argv[2];
const database = process.argv[3];
if (!sourceFile || !database) {
  throw new Error("usage: node scripts/copy-router-to-postgres.mjs SNAPSHOT.db ai_computer_test|ai_computer [--cutover]");
}
if (database !== "ai_computer_test" && !(database === "ai_computer" && process.argv.includes("--cutover"))) {
  throw new Error("production copy requires explicit --cutover");
}
const sourcePath = fs.realpathSync(sourceFile);
const livePath = fs.realpathSync(path.resolve(process.env.AMR_DB_PATH ?? path.join(process.cwd(), "data/router.db")));
if (sourcePath === livePath) throw new Error("copy a SQLite snapshot first; the live file cannot be used");
const passwordFile = path.resolve(process.cwd(), "../../config/postgres_password");
if ((fs.statSync(passwordFile).mode & 0o077) !== 0) throw new Error("password file must have mode 600");

const tables = ["providers", "models", "tasks", "settings", "recommendations", "usage_events", "subscriptions", "provider_keys"];
const source = new Database(sourcePath, { readonly: true, fileMustExist: true });
const client = new pg.Client({ host: "127.0.0.1", port: 55440, user: "app_ai_computer", database,
  password: fs.readFileSync(passwordFile, "utf8").trim() });
pg.types.setTypeParser(20, Number);

function digest(rows, columns) {
  const hash = createHash("sha256");
  for (const row of rows) hash.update(JSON.stringify(columns.map((column) => row[column])) + "\n");
  return hash.digest("hex");
}

try {
  await client.connect();
  await client.query("BEGIN");
  await client.query("SET LOCAL search_path TO router_runtime");
  for (const table of tables) {
    const result = await client.query("SELECT to_regclass($1) AS name", [`router_runtime.${table}`]);
    if (!result.rows[0].name) throw new Error("router_runtime schema must be initialized by the app first");
  }
  await client.query(`TRUNCATE ${tables.join(", ")} RESTART IDENTITY CASCADE`);
  for (const table of tables) {
    const columns = source.prepare(`PRAGMA table_info(${table})`).all().map((column) => column.name);
    const key = table === "settings" ? "key" : table === "subscriptions" ? "provider_id" : "id";
    const rows = source.prepare(`SELECT * FROM ${table} ORDER BY ${key}`).all();
    for (const row of rows) {
      await client.query(`INSERT INTO ${table} (${columns.join(",")}) VALUES (${columns.map((_, i) => `$${i + 1}`).join(",")})`,
        columns.map((column) => row[column]));
    }
    const target = (await client.query(`SELECT ${columns.join(",")} FROM ${table} ORDER BY ${key}`)).rows;
    const sourceHash = digest(rows, columns);
    const targetHash = digest(target, columns);
    if (rows.length !== target.length || sourceHash !== targetHash) {
      throw new Error(`${table}: verification failed`);
    }
    if (columns.includes("id")) {
      await client.query(`SELECT setval(pg_get_serial_sequence('router_runtime.${table}', 'id'), COALESCE((SELECT MAX(id) FROM ${table}), 1), (SELECT COUNT(*) > 0 FROM ${table}))`);
    }
    console.log(`${table}: ${rows.length} rows, sha256 ${sourceHash}`);
  }
  await client.query("COMMIT");
} catch (error) {
  await client.query("ROLLBACK").catch(() => {});
  throw error;
} finally {
  source.close();
  await client.end();
}
