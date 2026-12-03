/**
 * Gera os renders 3D usados na proposta (posts, capas) a partir do próprio site.
 * Uso:
 *   VITE_CAPTURE=1 pnpm exec vite build --outDir /tmp/kunrath-capture
 *   pnpm exec vite preview --outDir /tmp/kunrath-capture --port 4180 &
 *   node proposta/tools/capture-renders.mjs
 */
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "renders");
const BASE = process.env.BASE_URL ?? "http://localhost:4180";
await mkdir(OUT, { recursive: true });

const P = { w: 1080, h: 1350 };
const L = { w: 1920, h: 1080 };

// nome, query (cam=azimute,elevação,distância[,alvo]), viewport, abrir tudo
const shots = [
  ["cozinha-nogueira-p", "m=cozinha&f=nogueira&h=embutido&w=380&cam=-22,10,9.4", P, false],
  ["cozinha-carvalho-aberta-p", "m=cozinha&f=carvalho&h=barra&w=380&cam=14,8,9.6", P, true],
  ["cozinha-branco-p", "m=cozinha&f=branco&h=embutido&w=340&cam=-30,12,9.2", P, false],
  ["cozinha-nogueira-l", "m=cozinha&f=nogueira&h=embutido&w=420&cam=-20,9,5.6,0.2,1.15,0.9", L, false],
  ["guarda-roupa-carvalho-p", "m=guarda-roupa&f=carvalho&h=embutido&w=280&cam=-16,6,6.8", P, false],
  ["guarda-roupa-aberto-p", "m=guarda-roupa&f=carvalho&h=barra&w=320&cam=10,6,7.4", P, true],
  ["guarda-roupa-grafite-l", "m=guarda-roupa&f=grafite&h=embutido&w=320&cam=-18,6,4.5", L, false],
  ["painel-ligado-p", "m=painel-tv&f=carvalho&h=embutido&w=320&cam=-12,5,6.4", P, true],
  ["painel-nogueira-p", "m=painel-tv&f=nogueira&h=nenhum&w=360&cam=18,6,6.8", P, false],
  ["painel-carvalho-l", "m=painel-tv&f=carvalho&h=embutido&w=360&cam=-14,5,4.6", L, false],
  ["banheiro-branco-p", "m=banheiro&f=branco&h=embutido&w=100&cam=-14,5,3.9,0.1,1.2,0", P, false],
  ["banheiro-grafite-p", "m=banheiro&f=grafite&h=barra&w=120&cam=16,6,4.2,0.1,1.2,0", P, false],
  ["banheiro-salvia-l", "m=banheiro&f=salvia&h=embutido&w=120&cam=-12,5,2.9,0.1,1.2,0", L, false],
];

const arg = process.argv[2] ?? "";
const shard = /^(\d+)\/(\d+)$/.exec(arg);
const only = shard ? "" : arg;
const browser = await chromium.launch({
  args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--enable-webgl"],
});

for (const [index, [name, query, vp, openAll]] of shots.entries()) {
  if (only && !name.includes(only)) continue;
  if (shard && index % Number(shard[2]) !== Number(shard[1])) continue;
  const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, deviceScaleFactor: 1, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/montar?${query}`, { waitUntil: "load" });
  await page.waitForTimeout(9000);
  if (openAll) {
    await page.getByRole("button", { name: "Abrir portas e gavetas" }).click();
    await page.waitForTimeout(3500);
  }
  await page.addStyleTag({
    content: `header,footer,#boot,[aria-label="Falar no WhatsApp"],.hud{display:none!important}
      [class*="640px"]{display:none!important} body{overflow:hidden!important}
      [role="img"][aria-label*="3D"]{position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;z-index:99999!important}`,
  });
  await page.evaluate(() => document.querySelectorAll(".hint-dot").forEach((dot) => dot.closest("div")?.parentElement?.querySelectorAll(".hint-dot").forEach((d) => d.closest("div")?.remove())));
  await page.mouse.move(2, 2);
  await page.waitForTimeout(6500);
  await page.screenshot({ path: join(OUT, `${name}.png`) });
  console.log("ok", name);
  await ctx.close();
}
await browser.close();
