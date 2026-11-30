// PostToolUse (Edit|Write): formata o arquivo editado com Prettier.
import { execFileSync } from "node:child_process";

let raw = "";
for await (const chunk of process.stdin) raw += chunk;
const file = JSON.parse(raw || "{}").tool_input?.file_path;

if (file && !/(^|\/)(node_modules|\.next|\.git)\//.test(file)) {
  try {
    execFileSync("npx", ["prettier", "--write", "--ignore-unknown", file], {
      stdio: "ignore",
    });
  } catch {
    // arquivo ignorado/sem parser: não bloqueia
  }
}
