import {
  Client,
  type ClientConfig,
  type QueryConfig,
  type QueryResultRow,
} from "pg";

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "::1"]);

// Se DATABASE_URL existir, ela tem prioridade sobre as credenciais separadas
// (POSTGRES_HOST, POSTGRES_PORT, POSTGRES_USER, POSTGRES_PASSWORD, POSTGRES_DB).
function resolveConfig(): ClientConfig {
  const url = process.env.DATABASE_URL;
  const config: ClientConfig = url
    ? { connectionString: url }
    : {
        host: process.env.POSTGRES_HOST,
        port: Number(process.env.POSTGRES_PORT),
        user: process.env.POSTGRES_USER,
        password: process.env.POSTGRES_PASSWORD,
        database: process.env.POSTGRES_DB,
      };

  const host = url ? new URL(url).hostname : config.host;
  const ssl = resolveSsl(host);
  return ssl ? { ...config, ssl } : config;
}

// SSL: DATABASE_SSL=true|false força o comportamento. Sem ela, liga SSL para
// qualquer host que não seja local (ex.: Neon), e desliga no Postgres local.
function resolveSsl(host: string | undefined) {
  const forced = process.env.DATABASE_SSL;
  if (forced === "false") return false;
  if (forced === "true") return { rejectUnauthorized: true };
  return host && !LOCAL_HOSTS.has(host) ? { rejectUnauthorized: true } : false;
}

// Abre uma conexão por consulta e sempre a fecha, mesmo em caso de erro.
export async function query<T extends QueryResultRow = QueryResultRow>(
  config: string | QueryConfig,
) {
  const client = new Client(resolveConfig());
  await client.connect();
  try {
    return await client.query<T>(config);
  } finally {
    await client.end();
  }
}
