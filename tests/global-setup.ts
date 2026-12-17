import { execFileSync, spawn, type ChildProcess } from "node:child_process";
import { createRequire } from "node:module";

const PORT = 3100;
export const BASE_URL = `http://localhost:${PORT}`;

const require = createRequire(import.meta.url);
// Executa o Next direto com o node (sem shell do npm), para que o kill
// atinja o processo do servidor e não um wrapper.
const nextBin = require.resolve("next/dist/bin/next");

let server: ChildProcess | undefined;

async function waitForServer(timeoutMs = 60_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (server?.exitCode !== null) {
      throw new Error("O servidor encerrou antes de ficar pronto.");
    }
    try {
      await fetch(BASE_URL);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }
  throw new Error(`Servidor não respondeu em ${timeoutMs}ms.`);
}

export async function setup() {
  process.env.TEST_BASE_URL = BASE_URL;
  // `next start` não lê .env.development; carregamos aqui para o servidor
  // (processo filho) e os testes usarem o banco real.
  process.loadEnvFile(".env.development");

  execFileSync(process.execPath, [nextBin, "build"], { stdio: "inherit" });

  server = spawn(process.execPath, [nextBin, "start", "-p", String(PORT)], {
    stdio: "inherit",
  });

  try {
    await waitForServer();
  } catch (error) {
    await teardown();
    throw error;
  }
}

export async function teardown() {
  if (!server || server.exitCode !== null) return;
  const exited = new Promise<void>((resolve) => server!.once("exit", resolve));
  server.kill("SIGTERM");
  await exited;
}
