// Stop: bloqueia o fim do turno se lint, formatação ou tipos falharem.
import { spawnSync } from "node:child_process";

let raw = "";
for await (const chunk of process.stdin) raw += chunk;
// Evita loop infinito: se já estamos continuando por causa deste hook, deixa passar.
if (JSON.parse(raw || "{}").stop_hook_active) process.exit(0);

const gates = [
  ["lint", ["npm", "run", "--silent", "lint"]],
  ["format:check", ["npm", "run", "--silent", "format:check"]],
  ["typecheck", ["npm", "run", "--silent", "typecheck"]],
];

const failures = [];
for (const [name, [cmd, ...args]] of gates) {
  const r = spawnSync(cmd, args, { encoding: "utf8" });
  if (r.status !== 0) {
    failures.push(`## ${name}\n${(r.stdout + r.stderr).trim().slice(-2000)}`);
  }
}

if (failures.length) {
  console.error(
    `Quality gates falharam. Corrija antes de concluir:\n\n${failures.join("\n\n")}`,
  );
  process.exit(2);
}
