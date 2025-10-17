import { defineHandler, HTTPError, readBody } from "nitro/h3";
import { useDatabase } from "nitro/runtime";

export default defineHandler(async (event) => {
  const body = await readBody(event);

  const { title } = body as { title: string };

  if (!title) {
    throw new HTTPError("Título é obrigatório", { status: 400 });
  }

  const db = useDatabase();

  const { rows } =
    await db.sql`INSERT INTO tasks (title, status) VALUES (${title}, 'pending') RETURNING *`;

  event.res.status = 201;

  return rows![0];
});
