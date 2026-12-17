import { connection } from "next/server";
import { query } from "@/lib/database";

export async function GET() {
  // Com cacheComponents, o handler só roda por requisição se ficar dinâmico.
  await connection();

  const updatedAt = new Date().toISOString();

  const [version, maxConnections, openedConnections] = await Promise.all([
    query<{ server_version: string }>("SHOW server_version;"),
    query<{ max_connections: string }>("SHOW max_connections;"),
    query<{ count: number }>({
      text: "SELECT count(*)::int AS count FROM pg_stat_activity WHERE datname = $1;",
      values: [process.env.POSTGRES_DB],
    }),
  ]);

  return Response.json({
    updated_at: updatedAt,
    dependencies: {
      database: {
        // ERRO PROPOSITAL: devolve a versão errada para validar que o CI falha.
        version: version.rows[0].server_version.replace(/^19/, "14"),
        max_connections: Number(maxConnections.rows[0].max_connections),
        opened_connections: openedConnections.rows[0].count,
      },
    },
  });
}
