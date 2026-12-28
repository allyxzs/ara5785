// ARA 5785 — Collection Metadata
// Lightweight static checks for the published site and docs.
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const required = ["index.html", "README.md", "README.pt-BR.md", "README.es.md", "LICENSE", "shard.yml"];
let failures = 0;

for (const file of required) {
  if (!existsSync(join(root, file))) {
    console.error(`missing: ${file}`);
    failures++;
  }
}

const html = readFileSync(join(root, "index.html"), "utf8");
for (const token of ["ARA 5785", "local-first", "English", "Português", "Español"]) {
  if (!html.includes(token)) {
    console.error(`index.html missing token: ${token}`);
    failures++;
  }
}

if (failures) process.exit(1);
console.log("ARA 5785 static checks passed.");
