import { access, readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const pages = [
  ["index.html", "https://clara.theparkplan.com.br/", "/"],
  ["politica-de-privacidade.html", "https://clara.theparkplan.com.br/politica-de-privacidade", "/politica-de-privacidade/"],
  ["termos-de-servico.html", "https://clara.theparkplan.com.br/termos-de-servico", "/termos-de-servico/"],
];

const errors = [];

for (const [file, canonical, deployedPath] of pages) {
  const html = await readFile(new URL(file, root), "utf8");
  const checks = [
    [/^<!doctype html>/i, "doctype HTML5"],
    [/<html\s+lang="pt-BR"/i, "idioma pt-BR"],
    [/<title>[^<]+<\/title>/i, "title"],
    [/<meta\s+name="description"\s+content="[^"]+"/i, "meta description"],
    [new RegExp(`<link\\s+rel="canonical"\\s+href="${canonical.replaceAll("/", "\\/")}"`), "canonical correto"],
    [/<main\s+id="conteudo-principal"/i, "região principal"],
    [/<h1[\s>]/i, "um h1"],
    [/<nav\s+[^>]*aria-label=/i, "navegação nomeada"],
    [/href="mailto:anacmagnani@gmail\.com"/i, "contato por e-mail"],
    [/Clara OC é uma ferramenta pessoal independente/i, "declaração de independência"],
  ];

  for (const [pattern, label] of checks) {
    if (!pattern.test(html)) errors.push(`${file}: ausente ou inválido — ${label}`);
  }

  if (/<script[\s>]/i.test(html)) errors.push(`${file}: JavaScript não é permitido`);
  if (/googleapis\.com|accounts\.google\.com/i.test(html)) errors.push(`${file}: chamada/referência de API Google detectada`);
  if ((html.match(/<h1[\s>]/gi) ?? []).length !== 1) errors.push(`${file}: deve haver exatamente um h1`);

  for (const href of html.matchAll(/href="([^"]+)"/gi)) {
    const target = href[1];
    if (!target.startsWith("#") && !target.startsWith("mailto:")) {
      const resolved = new URL(target, `https://clara.theparkplan.com.br${deployedPath}`);
      if (resolved.origin !== "https://clara.theparkplan.com.br") continue;
      const path = resolved.pathname.replace(/^\//, "").replace(/\/$/, "");
      const local = !path ? "index.html" : path.includes(".") ? path : `${path}.html`;
      try {
        await access(new URL(local, root));
      } catch {
        errors.push(`${file}: link interno sem destino — ${target}`);
      }
    }
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log("HTML, metadados, conteúdo obrigatório e links internos validados.");
