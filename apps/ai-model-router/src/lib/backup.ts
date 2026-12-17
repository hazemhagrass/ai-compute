import fs from "node:fs";
import path from "node:path";

import Database from "better-sqlite3";

import { DB_PATH } from "./paths";

export interface BackupResult {
  dir: string;
  dbFile: string;
  secretFile: string | null;
  providers: number;
  storedKeys: number;
}

export interface BackupOptions {
  srcDbPath?: string;
}

function snapshotStats(dbFile: string): { providers: number; storedKeys: number } {
  const db = new Database(dbFile, { readonly: true, fileMustExist: true });
  try {
    const integrity = db.prepare("PRAGMA integrity_check").pluck().get();
    if (String(integrity).trim() !== "ok") {
      throw new Error(`snapshot failed integrity check: ${JSON.stringify(integrity)}`);
    }
    const hasProviders = db
      .prepare("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'providers'")
      .get();
    if (!hasProviders) return { providers: 0, storedKeys: 0 };
    const providers = (db.prepare("SELECT COUNT(*) AS n FROM providers").get() as { n: number }).n;
    const storedKeys = (
      db.prepare("SELECT COUNT(*) AS n FROM providers WHERE api_key_enc != ''").get() as {
        n: number;
      }
    ).n;
    return { providers, storedKeys };
  } finally {
    db.close();
  }
}

export async function createBackup(
  destDir: string,
  opts: BackupOptions = {},
): Promise<BackupResult> {
  if (process.env.AI_MODEL_ROUTER_DATABASE_URL && !opts.srcDbPath) {
    throw new Error("SQLite backup is unavailable with the PostgreSQL backend");
  }
  const srcDbPath = opts.srcDbPath ?? DB_PATH;
  if (!fs.existsSync(srcDbPath)) {
    throw new Error(`database not found at ${srcDbPath}`);
  }

  fs.mkdirSync(destDir, { recursive: true });
  const dbFile = path.join(destDir, "router.db");
  for (const f of [dbFile, `${dbFile}-wal`, `${dbFile}-shm`]) {
    fs.rmSync(f, { force: true });
  }

  const src = new Database(srcDbPath, { readonly: true, fileMustExist: true });
  try {
    await src.backup(dbFile);
  } finally {
    src.close();
  }

  const { providers, storedKeys } = snapshotStats(dbFile);

  for (const f of [`${dbFile}-wal`, `${dbFile}-shm`]) {
    fs.rmSync(f, { force: true });
  }

  const srcSecret = path.join(path.dirname(srcDbPath), ".secret");
  let secretFile: string | null = null;
  if (fs.existsSync(srcSecret)) {
    secretFile = path.join(destDir, ".secret");
    fs.copyFileSync(srcSecret, secretFile);
    fs.chmodSync(secretFile, 0o600);
  }

  return { dir: destDir, dbFile, secretFile, providers, storedKeys };
}
