import { defineHandler, getRouterParam, readBody } from "nitro/h3";
import { useDatabase } from "nitro/runtime";

export default defineHandler(async (event) => {
  const id = getRouterParam(event, "id");

  const body = await readBody(event);

  const { status } = body as { status: string };

  const db = useDatabase();

  const { rows } =
    await db.sql`UPDATE tasks SET status = ${status} WHERE id = ${id} RETURNING *`;

  return rows![0];
});
