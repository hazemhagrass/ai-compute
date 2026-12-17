import { getDb } from "../src/lib/db";

if (!process.env.AI_MODEL_ROUTER_DATABASE_URL) {
  throw new Error("AI_MODEL_ROUTER_DATABASE_URL is required");
}
getDb().close();
