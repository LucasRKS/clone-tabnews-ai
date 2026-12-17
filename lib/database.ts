import { Client, type QueryConfig, type QueryResultRow } from "pg";

// Abre uma conexão por consulta e sempre a fecha, mesmo em caso de erro.
export async function query<T extends QueryResultRow = QueryResultRow>(
  config: string | QueryConfig,
) {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  try {
    return await client.query<T>(config);
  } finally {
    await client.end();
  }
}
