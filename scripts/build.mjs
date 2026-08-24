import { cp, mkdir, rm } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = new URL("../", import.meta.url);
const dist = new URL("../dist/", import.meta.url);

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });

const staticFiles = [
  "index.html",
  "politica-de-privacidade.html",
  "termos-de-servico.html",
  "styles.css",
  "robots.txt",
  "sitemap.xml",
  "CNAME",
  ".nojekyll",
];

for (const file of staticFiles) {
  await cp(new URL(file, root), new URL(file, dist));
}

const cleanRoutes = new Map([
  ["politica-de-privacidade", "politica-de-privacidade.html"],
  ["termos-de-servico", "termos-de-servico.html"],
]);

for (const [route, source] of cleanRoutes) {
  const routeDirectory = join(fileURLToPath(dist), route);
  await mkdir(routeDirectory, { recursive: true });
  await cp(new URL(source, root), join(routeDirectory, "index.html"));
}

console.log("Build estático concluído em dist/.");
