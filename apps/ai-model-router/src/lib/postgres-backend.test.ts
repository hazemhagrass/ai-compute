import { expect, it } from "vitest";
import { getDb, getSetting, setSetting } from "./db";

it("uses all eight PostgreSQL tables and preserves transactions", () => {
  if (!process.env.AI_MODEL_ROUTER_DATABASE_URL?.endsWith("/ai_computer_test")) return;
  const db = getDb();
  const tables = ["providers", "models", "tasks", "settings", "recommendations", "usage_events", "subscriptions", "provider_keys"];
  for (const table of tables) {
    const row = db.prepare(`SELECT count(*) AS n FROM ${table}`).get() as { n: number };
    expect(Number(row.n)).toBeGreaterThanOrEqual(0);
  }
  const key = `pg-test-${crypto.randomUUID()}`;
  try {
    setSetting(key, "first");
    expect(getSetting(key)).toBe("first");
    setSetting(key, "second");
    expect(getSetting(key)).toBe("second");
    expect(() => db.transaction(() => {
      db.prepare("UPDATE settings SET value = ? WHERE key = ?").run("rolled-back", key);
      throw new Error("rollback");
    })()).toThrow("rollback");
    expect(getSetting(key)).toBe("second");
  } finally {
    db.prepare("DELETE FROM settings WHERE key = ?").run(key);
  }
});
