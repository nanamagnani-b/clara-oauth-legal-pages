# Clara OC — OAuth Legal Pages

Site estático e independente com as páginas públicas usadas no consentimento OAuth da ferramenta pessoal Clara OC.

## Rotas

- `https://clara.theparkplan.com.br/`
- `https://clara.theparkplan.com.br/politica-de-privacidade`
- `https://clara.theparkplan.com.br/termos-de-servico`

O build mantém os três arquivos HTML solicitados na raiz e também gera `index.html` dentro das duas pastas de rota, evitando 404 nas URLs sem extensão.

## Validação local

Requer Node.js 20 ou superior. Não há dependências para instalar.

```bash
npm test
```

O comando valida a estrutura HTML, metadados, canonicals, conteúdo obrigatório e links internos, e então gera o site publicável em `dist/`.

Para conferir as rotas localmente:

```bash
npx --yes serve dist
```

## Publicação no GitHub Pages

1. Revise a pull request da branch `codex/feature/oauth-legal-pages` antes de qualquer merge em `main`.
2. Em **Settings → Pages → Build and deployment**, selecione **GitHub Actions** como origem.
3. O workflow `.github/workflows/deploy-pages.yml` valida, constrói e publica o artefato estático. Ele também aceita execução manual.
4. Em **Settings → Pages → Custom domain**, informe `clara.theparkplan.com.br` e salve.
5. Depois que o DNS propagar e o GitHub emitir o certificado, ative **Enforce HTTPS**.

O arquivo `CNAME` já está incluído no artefato publicado.

## DNS exato

Crie no provedor DNS autoritativo de `theparkplan.com.br` somente este registro para o subdomínio:

| Tipo | Nome/host | Destino/valor |
| --- | --- | --- |
| CNAME | `clara` | `nanamagnani-b.github.io.` |

Não crie registros `A` ou `AAAA` para `clara`. Se já existir outro registro com esse nome, remova-o antes de criar o CNAME, porque um CNAME não pode coexistir com outros registros no mesmo host. O TTL pode permanecer no padrão do provedor.

Confirme o valor antes da configuração no Search Console:

```bash
dig CNAME clara.theparkplan.com.br +short
```

A resposta esperada é `nanamagnani-b.github.io.`. Em seguida, valide também `https://clara.theparkplan.com.br/robots.txt` e `https://clara.theparkplan.com.br/sitemap.xml`.

## Google Search Console

Depois que o HTTPS estiver ativo:

1. adicione a propriedade de prefixo de URL `https://clara.theparkplan.com.br/` ou use a propriedade de domínio já verificada de `theparkplan.com.br`;
2. envie `https://clara.theparkplan.com.br/sitemap.xml`;
3. use a inspeção de URL nas três rotas;
4. confirme que nenhuma delas exige login e que o canonical exibido corresponde à URL inspecionada.

## Escopo e privacidade

Este repositório não contém backend, banco de dados, login, analytics, cookies obrigatórios, integração OAuth ou chamadas às APIs do Google. Clara OC é uma ferramenta pessoal independente e não é apresentada como uma funcionalidade pública do Park Plan.
