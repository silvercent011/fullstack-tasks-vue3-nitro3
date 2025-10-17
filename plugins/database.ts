import { defineNitroPlugin, useDatabase } from "nitro/runtime";

export default defineNitroPlugin(async () => {
  const db = useDatabase();

  await db.sql`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      status TEXT DEFAULT 'pending'
    );
  `;
});
