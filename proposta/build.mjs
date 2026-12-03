/**
 * Gera todos os documentos e peças da proposta.
 *   node proposta/build.mjs            tudo
 *   node proposta/build.mjs posts      só as peças do feed
 *   node proposta/build.mjs deck       só a apresentação
 * Requer o Playwright (já instalado no ambiente) e os renders em proposta/renders.
 */
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_PATH ?? "/opt/node22/lib/node_modules/playwright");

const root = dirname(fileURLToPath(import.meta.url));
const at = (...p) => join(root, ...p);
const want = new Set(process.argv.slice(2));
const only = (name) => want.size === 0 || want.has(name);

const { page } = await import("./src/lib.mjs");
const P = await import("./src/posts.mjs");

const feedCss = readFileSync(at("src", "feed.css"), "utf8");
const postsPage = (title, items) =>
  page(title, [`<div style="display:flex;flex-direction:column;gap:40px;padding:40px;align-items:flex-start">${items.join("\n")}</div>`], feedCss);

const write = (rel, html) => {
  mkdirSync(dirname(at(rel)), { recursive: true });
  writeFileSync(at(rel), html);
  return pathToFileURL(at(rel)).href;
};

const browser = await chromium.launch();
const open = async (url, w = 1920, h = 1080, scale = 1) => {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  const pg = await ctx.newPage();
  await pg.goto(url, { waitUntil: "load" });
  await pg.evaluate(() => document.fonts.ready);
  return pg;
};
const shootEach = async (url, selector, outPattern, scale = 1) => {
  const pg = await open(url, 1400, 1400, scale);
  const els = await pg.locator(selector).all();
  let i = 0;
  for (const el of els) {
    i += 1;
    mkdirSync(dirname(at(outPattern(i))), { recursive: true });
    await el.screenshot({ path: at(outPattern(i)) });
  }
  await pg.context().close();
  return els.length;
};
const pdf = async (url, out) => {
  const pg = await open(url);
  mkdirSync(dirname(at(out)), { recursive: true });
  await pg.pdf({ path: at(out), width: "1920px", height: "1080px", printBackground: true });
  await pg.context().close();
};
const two = (n) => String(n).padStart(2, "0");
const model = (kind, props) => P[kind](props);

/* ---------- peças do feed ---------- */
if (only("posts")) {
  const items = P.grid.map(([kind, props]) => {
    if (kind === "carrossel") return P.carrosselCapa();
    if (kind === "enquete") return P.storyEnquete();
    return model(kind, props);
  });
  const url = write("html/posts.html", postsPage("Posts do feed", items));
  console.log("posts", await shootEach(url, ".post", (i) => `feed/posts/post-${two(i)}.png`, 1));

  const car = [P.carrosselCapa(), ...P.carrossel.map((c) => P.carrosselItem(c)), P.carrosselFim()];
  const curl = write("html/carrossel.html", postsPage("Carrossel", car));
  console.log("carrossel", await shootEach(curl, ".post", (i) => `feed/carrossel/carrossel-${two(i)}.png`, 1));

  const st = P.stories.map(([kind, props]) => (kind === "enquete" ? P.storyEnquete() : P.story(props)));
  const surl = write("html/stories.html", postsPage("Stories", st));
  console.log("stories", await shootEach(surl, ".post", (i) => `feed/stories/story-${two(i)}.png`, 1));

  const dest = P.destaquesNomes.map((n) => P.destaque(n));
  const durl = write("html/destaques.html", postsPage("Destaques", dest));
  console.log("destaques", await shootEach(durl, ".post", (i) => `feed/destaques/destaque-${two(i)}-${P.destaquesNomes[i - 1].toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")}.png`, 1));
}

/* ---------- apresentação ---------- */
if (only("deck")) {
  const { deck } = await import("./src/deck.mjs");
  const url = write("html/apresentacao.html", deck());
  await pdf(url, "Proposta-Kunrath-Apresentacao.pdf");
  const n = await shootEach(url, ".slide", (i) => `previews/deck-${two(i)}.png`, 0.5);
  console.log("deck", n);
}

/* ---------- guia do feed ---------- */
if (only("feed")) {
  const { feedGuide } = await import("./src/feed.mjs");
  const url = write("html/guia-do-feed.html", feedGuide());
  await pdf(url, "Proposta-Kunrath-Guia-do-Feed.pdf");
  console.log("feed", await shootEach(url, ".slide", (i) => `previews/feed-${two(i)}.png`, 0.5));
}

/* ---------- brand book ---------- */
if (only("brandbook")) {
  const { brandbook } = await import("./src/brandbook.mjs");
  const url = write("html/brand-book.html", brandbook());
  await pdf(url, "Proposta-Kunrath-Brand-Book.pdf");
  console.log("brandbook", await shootEach(url, ".slide", (i) => `previews/brand-${two(i)}.png`, 0.5));
}

/* ---------- planilha de auditoria (campos manuais em branco) ---------- */
if (only("dados")) {
  const { concorrentes, kunrath, COLETA } = await import("./src/data.mjs");
  const cols = ["empresa", "cidade", "instagram", "seguidores", "seguindo", "posts", "site", "plataforma_do_site", "whatsapp_no_site", "google_analytics", "pixel_meta", "dados_estruturados", "depoimentos_no_site", "coleta_automatica_em",
    "CONFERIR_engajamento_medio_ultimos_12_posts", "CONFERIR_posts_por_semana", "CONFERIR_anuncios_ativos_biblioteca_meta", "CONFERIR_nota_google", "CONFERIR_avaliacoes_google", "CONFERIR_posicao_busca_movel_planejado_canoas", "CONFERIR_observacoes"];
  const yn = (v) => (v === null ? "nao_conferido" : v ? "sim" : "nao");
  const rows = [
    [kunrath.nome, "Canoas", kunrath.instagram.handle, kunrath.instagram.seguidores, kunrath.instagram.seguindo, kunrath.instagram.posts, kunrath.site.url, kunrath.site.plataforma, yn(kunrath.site.whatsapp), "nao", "nao", "nao", "nao", COLETA],
    ...concorrentes.map((c) => [c.nome, c.cidade, c.ig.handle, c.ig.seguidores, c.ig.seguindo, c.ig.posts, c.site.url, c.site.stack, yn(c.site.whatsapp), yn(c.site.analytics), yn(c.site.pixel), yn(c.site.schema), yn(c.site.depoimentos), COLETA]),
  ];
  const q = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const csv = [cols, ...rows.map((r) => [...r, ...Array(cols.length - r.length).fill("")])].map((r) => r.map(q).join(";")).join("\n");
  mkdirSync(at("dados"), { recursive: true });
  writeFileSync(at("dados", "auditoria-instagram.csv"), "\uFEFF" + csv + "\n");
  console.log("csv ok");
}

/* ---------- logos em PNG (fundo transparente) ---------- */
if (only("logos")) {
  const { readdirSync } = await import("node:fs");
  const dir = at("identidade", "logos");
  const sizes = [256, 512, 1024, 2048];
  for (const f of readdirSync(dir).filter((x) => x.endsWith(".svg"))) {
    const svg = readFileSync(join(dir, f), "utf8");
    const m = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
    if (!m) continue;
    const ratio = Number(m[2]) / Number(m[1]);
    for (const w of sizes) {
      const h = Math.round(w * ratio);
      const pg = await open("about:blank", w, h, 1);
      await pg.setContent(`<html><body style="margin:0;background:transparent"><img src="data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}" style="width:${w}px;height:${h}px;display:block"></body></html>`);
      mkdirSync(at("identidade", "png"), { recursive: true });
      await pg.screenshot({ path: at("identidade", "png", `${f.replace(".svg", "")}-${w}.png`), omitBackground: true });
      await pg.context().close();
    }
  }
  console.log("logos png ok");
}

await browser.close();
