/** Prints públicos dos sites analisados (diagnóstico) e do protótipo novo. Data da coleta no nome do README. */
import { chromium } from "playwright";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "dados", "prints");
const PROTO = process.env.BASE_URL ?? "http://localhost:4180";
const targets = [
  ["tradicao-novo", "https://www.planejadostradicaocanoas.com.br/", 1440, 900],
  ["tradicao-antigo", "https://moveiseplanejadostradicao.com.br/", 1440, 900],
  ["innovazione", "https://moveisinnovazione.com.br/", 1440, 900],
  ["mackias", "https://www.marcenariamackias.com.br/", 1440, 900],
  ["bartzen-canoas", "https://www.bartzencanoascentro.com.br/", 1440, 900],
  ["kunrath-atual", "https://moveiskunrath.wixsite.com/moveiskunrath", 1440, 900],
  ["kunrath-atual-mobile", "https://moveiskunrath.wixsite.com/moveiskunrath", 390, 844],
  ["kunrath-dois-irmaos", "http://www.kunrathmoveis.com.br/", 1440, 900],
  ["novo-home", `${PROTO}/`, 1440, 900],
  ["novo-montar", `${PROTO}/montar?m=cozinha&f=carvalho&h=barra`, 1440, 900],
  ["novo-home-mobile", `${PROTO}/`, 390, 844],
];
const only = process.argv[2];
const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
for (const [name, url, w, h] of targets) {
  if (only && !name.includes(only)) continue;
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: "reduce", userAgent: "Mozilla/5.0 (compatible; research-bot)" });
  const page = await ctx.newPage();
  try {
    await page.goto(url, { waitUntil: "load", timeout: 30000 });
    await page.waitForTimeout(url.startsWith(PROTO) ? 9000 : 3500);
    await page.screenshot({ path: join(OUT, `${name}.png`) });
    console.log("ok", name);
  } catch (error) {
    console.log("falhou", name, String(error).slice(0, 80));
  }
  await ctx.close();
}
await browser.close();
