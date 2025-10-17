import { defineHandler } from "nitro/h3";
import { useDatabase } from "nitro/runtime";

export default defineHandler(async () => {
  const db = useDatabase();

  const { rows } = await db.sql`SELECT * FROM tasks ORDER BY id DESC`;

  return rows;
});
