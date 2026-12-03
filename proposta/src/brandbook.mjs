import { agencia } from "./data.mjs";
import { esc, foot, number, page } from "./lib.mjs";

const LABEL = "Brand book · Móveis Kunrath";
const L = (n) => `../identidade/logos/kunrath-${n}.svg`;

const slide = (inner, { light = false } = {}) => `<section class="slide${light ? " light" : ""}"><div class="ruler-y"></div><div class="pad" style="padding-left:150px">${inner}</div></section>`;
const head = (kicker, titulo, w = 1500) => `<span class="kicker">${kicker}</span><h2 class="t-lg" style="margin:26px 0 0;max-width:${w}px;font-size:72px">${titulo}</h2>`;

/* cores com conversões aproximadas (CMYK ingênuo: validar com prova na gráfica) */
const hexToRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cmyk = ([r, g, b]) => {
  const [R, G, B] = [r, g, b].map((v) => v / 255);
  const k = 1 - Math.max(R, G, B);
  if (k >= 1) return [0, 0, 0, 100];
  return [(1 - R - k) / (1 - k), (1 - G - k) / (1 - k), (1 - B - k) / (1 - k), k].map((v) => Math.round(v * 100));
};
const cores = [
  ["Grafite", "#15171a", "Fundo e texto. 60%", "dark"],
  ["Amarelo luz", "#f7cd48", "Marca e ação. 10%", "light"],
  ["Papel", "#f5f2eb", "Fundo claro. 30%", "light"],
  ["Branco", "#ffffff", "Textos no escuro", "light"],
  ["Carvalho", "#b88a56", "Apoio: madeira clara", "light"],
  ["Nogueira", "#5a3e2b", "Apoio: madeira escura", "dark"],
];

/* 1 · capa */
const capa = () => `
<section class="slide">
  <div class="bg-img fade-l" style="right:0;top:0;bottom:0;width:820px;background-image:url(../renders/painel-carvalho-l.png);background-position:60% 50%"></div>
  <div class="ruler-y"></div>
  <div class="pad" style="padding-left:150px">
    <span class="kicker">Brand book · v1.0</span>
    <div class="fill col" style="justify-content:center;gap:50px">
      <img src="${L("principal-negativa")}" alt="Móveis Kunrath" style="width:680px">
      <p class="lead" style="max-width:700px">Identidade visual proposta para a Móveis Kunrath.</p>
    </div>
    <span class="small">Preparado por ${esc(agencia.nome)} · Dezembro de 2026</span>
  </div>
</section>`;

/* 2 · conceito e direções */
const conceito = (i, n) => slide(`
  ${head("Conceito", "Sob medida, com luz quente.")}
  <div class="row fill" style="gap:60px;margin-top:40px">
    <div class="col" style="flex:1;gap:24px;justify-content:center">
      <p class="lead">A Kunrath projeta cada móvel na medida da casa e entrega com a luz quente do LED acesa. A identidade guarda essas duas ideias: a <b>régua de medidas</b> e o <b>amarelo</b> da luz.</p>
      <p class="body">Mantivemos o “M”, o amarelo e o grafite que o cliente já reconhece, e demos a eles um sistema: logo em todas as versões, cores, tipografia e elementos que se repetem em tudo.</p>
      <div class="row" style="gap:12px"><span class="pill">Sob medida</span><span class="pill">Calor</span><span class="pill">Precisão</span></div>
    </div>
    <div class="grid" style="flex:1.25;grid-template-columns:repeat(3,1fr);gap:18px">
      <div class="card col" style="gap:12px;padding:20px;border-color:var(--amarelo)">
        <p class="kicker" style="font-size:14px;letter-spacing:.2em">A · Escolhida</p>
        <div style="flex:1;display:grid;place-items:center;background:#15171a;border-radius:14px"><img src="${L("principal-negativa")}" style="width:230px" alt=""></div>
        <p class="small" style="font-size:19px">Mantém o “M” e o amarelo que o cliente conhece. Funciona em avatar e fachada.</p>
      </div>
      <div class="card col" style="gap:12px;padding:20px">
        <p class="kicker" style="font-size:14px;letter-spacing:.2em">B · Régua</p>
        <div style="flex:1;display:grid;place-items:center;background:var(--papel);border-radius:14px;position:relative;overflow:hidden"><div style="font:900 34px var(--font-logo);letter-spacing:.12em;color:#15171a">KUNRATH</div><div style="position:absolute;bottom:22px;left:30px;right:30px;height:12px;background:repeating-linear-gradient(to right,#15171a 0 2px,transparent 2px 10px)"></div></div>
        <p class="small" style="font-size:19px">Só o nome, com régua. Elegante, mas some no avatar.</p>
      </div>
      <div class="card col" style="gap:12px;padding:20px">
        <p class="kicker" style="font-size:14px;letter-spacing:.2em">C · Veio</p>
        <div style="flex:1;display:grid;place-items:center;background:#5a3e2b;border-radius:14px"><div style="width:110px;height:110px;border-radius:20px;background:#f5f2eb;display:grid;place-items:center;font:900 70px var(--font-logo);color:#5a3e2b">K</div></div>
        <p class="small" style="font-size:19px">Monograma em tons de madeira. Acolhedor, mas genérico.</p>
      </div>
    </div>
  </div>
  ${foot(i, n, LABEL)}`);

/* 3 · logo e versões */
const logo = (i, n) => slide(`
  ${head("Logo", "Versões.")}
  <div class="grid fill" style="grid-template-columns:repeat(4,1fr);gap:20px;margin-top:34px">
    ${[
      ["Principal · negativa", "principal-negativa", "#15171a", 330],
      ["Principal · positiva", "principal-positiva", "#f7cd48", 330],
      ["Horizontal", "horizontal-negativa", "#15171a", 330],
      ["Vertical", "vertical-negativa", "#15171a", 200],
      ["Símbolo", "simbolo-negativa", "#15171a", 130],
      ["Avatar do Instagram", "avatar-instagram", "#15171a", 170],
      ["Mono branco", "principal-mono-branco", "#2a2e34", 330],
      ["Mono preto", "principal-mono-preto", "#f5f2eb", 330],
    ]
      .map(([t, f, bg, w]) => `<div class="col" style="gap:8px"><div style="flex:1;min-height:200px;border-radius:16px;background:${bg};display:grid;place-items:center;border:1px solid var(--grafite-3)"><img src="${L(f)}" style="width:${w}px;max-width:84%;max-height:140px;object-fit:contain" alt=""></div><p class="small" style="font-size:19px">${t}</p></div>`)
      .join("")}
  </div>
  ${foot(i, n, LABEL)}`);

/* 4 · uso correto do logo */
const usos = (i, n) => {
  const proibidos = [
    ["Não distorcer", `style="transform:scaleX(1.5)"`, "#15171a"],
    ["Não girar", `style="transform:rotate(-12deg)"`, "#15171a"],
    ["Não trocar as cores", `style="filter:hue-rotate(170deg)"`, "#15171a"],
    ["Não aplicar sombra", `style="filter:drop-shadow(8px 10px 4px #f7cd48)"`, "#15171a"],
    ["Não usar sem contraste", `style="filter:brightness(1.8)"`, "#f7cd48"],
    ["Não usar com opacidade baixa", `style="opacity:.3"`, "#15171a"],
  ];
  return slide(`
    ${head("Logo", "Como usar e como não usar.")}
    <div class="row fill" style="gap:50px;margin-top:34px">
      <div class="col" style="flex:.9;gap:24px">
        <div class="card" style="flex:1;display:grid;place-items:center;background:var(--grafite)">
          <div style="position:relative;padding:60px;border:2px dashed var(--amarelo)"><img src="${L("principal-negativa")}" style="width:330px;display:block" alt=""><span class="dim" style="position:absolute;top:14px;left:50%;transform:translateX(-50%)">x</span><span class="dim" style="position:absolute;left:14px;top:50%;transform:translateY(-50%)">x</span></div>
        </div>
        <p class="body" style="font-size:23px;line-height:1.45"><b>Área de proteção (x):</b> espaço livre igual à metade da altura do símbolo, em todos os lados.</p>
        <div class="row" style="gap:36px;align-items:flex-end">
          <div class="col" style="gap:6px"><img src="${L("principal-negativa")}" style="width:140px" alt=""><span class="small" style="font-size:18px">Mín. 25 mm / 140 px</span></div>
          <div class="col" style="gap:6px"><img src="${L("simbolo-negativa")}" style="width:32px" alt=""><span class="small" style="font-size:18px">Símbolo: 8 mm / 32 px</span></div>
          <div class="col" style="gap:6px"><img src="${L("avatar-instagram")}" style="width:16px" alt=""><span class="small" style="font-size:18px">Favicon: 16 px</span></div>
        </div>
      </div>
      <div class="grid" style="flex:1.1;grid-template-columns:repeat(2,1fr);gap:16px">
        ${proibidos.map(([t, st, bg]) => `<div class="col" style="gap:6px"><div style="flex:1;border-radius:14px;background:${bg};display:grid;place-items:center;overflow:hidden;position:relative"><img src="${L("principal-negativa")}" ${st} style="width:190px" alt=""><span style="position:absolute;top:8px;right:14px;font:700 32px var(--font-display);color:#f08a7a">×</span></div><p class="small" style="font-size:18px">${t}</p></div>`).join("")}
      </div>
    </div>
    ${foot(i, n, LABEL)}`);
};

/* 5 · cores e tipografia */
const coresTipo = (i, n) => slide(`
  ${head("Cores e tipografia", "Paleta e duas famílias livres.")}
  <div class="grid" style="grid-template-columns:repeat(6,1fr);gap:14px;margin-top:34px;height:330px">
    ${cores
      .map(([nome, hex, uso, tom]) => {
        const rgb = hexToRgb(hex);
        const c = cmyk(rgb);
        return `<div class="col" style="border-radius:16px;overflow:hidden;border:1px solid var(--grafite-3)"><div style="flex:1;background:${hex};padding:18px;color:${tom === "dark" ? "#f1ede4" : "#15171a"};font:600 24px var(--font-display);display:flex;align-items:flex-end">${nome}</div><div style="padding:14px 16px;background:var(--grafite-2)"><p style="font:600 19px var(--font-text);color:var(--texto)">${hex.toUpperCase()}</p><p class="tiny" style="margin-top:4px">RGB ${rgb.join(" ")} · CMYK ${c.join(" ")}</p><p class="tiny" style="margin-top:4px">${uso}</p></div></div>`;
      })
      .join("")}
  </div>
  <div class="row fill" style="gap:24px;margin-top:24px">
    <div class="card col" style="flex:1;gap:8px;padding:24px 30px"><p class="kicker" style="font-size:14px">Títulos · Space Grotesk 600</p><p style="font:600 76px/1 var(--font-display);letter-spacing:-.04em">Aa Gg 123</p><p class="small" style="margin-top:auto;font-size:18px">Google Fonts · OFL 1.1 · uso comercial livre</p></div>
    <div class="card col" style="flex:1;gap:8px;padding:24px 30px"><p class="kicker" style="font-size:14px">Textos · Inter 300 / 400 / 600</p><p style="font:300 76px/1 var(--font-text);letter-spacing:-.03em">Aa Gg 123</p><p class="small" style="margin-top:auto;font-size:18px">Google Fonts · OFL 1.1 · uso comercial livre</p></div>
  </div>
  <p class="tiny" style="margin-top:10px">CMYK é aproximação: validar com prova na gráfica. O logotipo usa Montserrat Black em curvas e não deve ser redigitado.</p>
  ${foot(i, n, LABEL)}`);

/* 6 · elementos, foto e voz */
const elementos = (i, n) => slide(`
  ${head("Elementos, foto e voz", "O que se repete em tudo.")}
  <div class="grid" style="grid-template-columns:repeat(4,1fr);gap:18px;margin-top:30px;height:290px">
    <div class="card col" style="gap:8px;padding:16px"><div style="flex:1;position:relative;background:#15171a;border-radius:12px"><div class="ruler-y" style="width:50px"></div></div><p class="small" style="font-size:19px"><b style="color:var(--texto)">Régua.</b> Marcas de medida em amarelo na lateral.</p></div>
    <div class="card col" style="gap:8px;padding:16px"><div style="flex:1;position:relative;background:#15171a;border-radius:12px"><div class="seam" style="left:50%;top:24px;bottom:24px"></div></div><p class="small" style="font-size:19px"><b style="color:var(--texto)">Linha de luz.</b> O LED dos projetos, como divisor.</p></div>
    <div class="card col" style="gap:8px;padding:16px"><div style="flex:1;display:grid;place-items:center;background:#15171a;border-radius:12px"><div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;padding:12px"><span class="dim">2,40 m</span><span class="pill" style="font-size:14px;padding:8px 14px">Nogueira</span><span class="pill" style="font-size:14px;padding:8px 14px">LED</span></div></div><p class="small" style="font-size:19px"><b style="color:var(--texto)">Etiquetas.</b> Material, medida e acabamento.</p></div>
    <div class="card col" style="gap:8px;padding:16px"><div style="flex:1;position:relative;border-radius:12px;overflow:hidden;background:url(../renders/cozinha-nogueira-l.png) center/cover"><div style="position:absolute;inset:0;background:linear-gradient(to top,#15171a 5%,transparent 70%)"></div></div><p class="small" style="font-size:19px"><b style="color:var(--texto)">Foto com degradê.</b> Sem caixa; texto sobre o degradê.</p></div>
  </div>
  <div class="row fill" style="gap:24px;margin-top:22px">
    <div class="card col" style="flex:1.1;gap:10px;padding:26px 32px"><p class="kicker" style="font-size:14px">Estilo de foto</p><p class="body" style="font-size:27px;line-height:1.45">Luz quente do LED como protagonista. Móvel inteiro e centrado, ambiente simples ao fundo. Detalhes de puxador, junta e material. Mesmo tratamento em todas as fotos.</p></div>
    <div class="card col" style="flex:1.1;gap:10px;padding:26px 32px"><p class="kicker" style="font-size:14px">Tom de voz</p><p class="body" style="font-size:27px;line-height:1.45">Direto, caloroso e específico, como quem conversa na sala de casa. Sem jargão e sem “o melhor do mercado”.</p><p class="small" style="font-size:23px"><b style="color:var(--texto)">Assim:</b> “Ilha em nogueira com LED sob o armário.”</p></div>
    <div class="card col" style="flex:.8;justify-content:center;padding:26px 32px"><p class="kicker" style="font-size:14px">Frase-guia</p><p class="t-sm" style="font-size:42px;line-height:1.15;margin-top:10px">“Não é sobre fazer projetos. É sobre realizar sonhos.”</p></div>
  </div>
  ${foot(i, n, LABEL)}`);

/* 7 · aplicações */
const aplicacoes = (i, n) => slide(`
  ${head("Aplicações", "A identidade na prática.", 1500)}
  <div class="grid fill" style="grid-template-columns:1.25fr 1fr 1fr;grid-template-rows:1fr 1fr;gap:18px;margin-top:30px">
    <div class="card" style="grid-row:span 2;display:flex;flex-direction:column;gap:16px;align-items:center;justify-content:center;padding:20px">
      <div style="display:flex;gap:16px;align-items:center"><img src="${L("avatar-instagram")}" style="width:120px;height:120px;border-radius:50%" alt=""><p style="font:600 24px var(--font-text)">moveiskunrath<br><span class="tiny" style="font-weight:400">Móveis sob medida · Canoas/RS</span></p></div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;width:100%">${["01", "02", "03", "04", "05", "06"].map((k) => `<div style="aspect-ratio:4/5;border-radius:6px;background:url(../feed/posts/post-${k}.png) center/cover"></div>`).join("")}</div>
      <span class="small" style="font-size:18px">Instagram: avatar, posts e capas</span>
    </div>
    <div class="card col" style="gap:8px;align-items:center;justify-content:center;background:#2a2e34;padding:16px">
      <div style="width:250px;height:140px;border-radius:10px;background:#15171a;display:grid;place-items:center;box-shadow:0 14px 28px -10px #000"><img src="${L("principal-negativa")}" style="width:150px" alt=""></div>
      <div style="width:250px;height:140px;border-radius:10px;background:#f7cd48;padding:16px;color:#15171a;font:600 14px/1.5 var(--font-text);box-shadow:0 14px 28px -10px #000"><b style="font:700 17px var(--font-display)">[Nome]</b><br>Móveis sob medida<br>(51) 3077-8191 · @moveiskunrath</div>
      <span class="small" style="font-size:18px">Cartão 9 × 5 cm</span>
    </div>
    <div class="card col" style="gap:8px;justify-content:flex-end;align-items:center;background:linear-gradient(#3a3f47,#23272d);position:relative;overflow:hidden;padding:16px">
      <div style="position:absolute;left:0;right:0;bottom:0;height:55%;background:#8e8a83"></div>
      <div style="position:relative;width:82%;height:120px;border-radius:8px;background:#15171a;display:grid;place-items:center;margin-bottom:46px;box-shadow:0 0 50px 10px rgb(247 205 72 / .25)"><img src="${L("horizontal-negativa")}" style="width:78%" alt=""></div>
      <span class="small" style="position:relative;color:#15171a;font-size:18px">Placa de fachada</span>
    </div>
    <div class="card col" style="gap:8px;justify-content:flex-end;align-items:center;background:linear-gradient(#d6d0c4,#bdb6a6);padding:16px">
      <div style="position:relative;width:290px;height:140px;background:#f5f2eb;border-radius:20px 44px 8px 8px;margin-bottom:40px;box-shadow:0 14px 22px -8px #0006"><div style="position:absolute;left:14px;right:14px;bottom:34px;height:50px;border-radius:8px;background:#15171a;display:grid;place-items:center"><img src="${L("horizontal-negativa")}" style="height:26px" alt=""></div><div style="position:absolute;left:32px;bottom:-18px;width:40px;height:40px;border-radius:50%;background:#15171a;border:6px solid #8e8a83"></div><div style="position:absolute;right:34px;bottom:-18px;width:40px;height:40px;border-radius:50%;background:#15171a;border:6px solid #8e8a83"></div></div>
      <span class="small" style="color:#15171a;font-size:18px">Adesivo de veículo</span>
    </div>
    <div class="card col" style="gap:8px;padding:0;overflow:hidden;position:relative"><div style="flex:1;background:url(../dados/prints/novo-home.png) top left/cover"></div><span class="small" style="position:absolute;left:14px;bottom:10px;font-size:18px;background:#15171acc;padding:4px 10px;border-radius:8px">Site</span></div>
  </div>
  <p class="tiny" style="margin-top:8px">Mockups ilustrativos. Medidas e materiais definidos com a gráfica (CMYK, sangria de 3 mm). Arquivos: logos em SVG e PNG, posts em PNG, fontes OFL.</p>
  ${foot(i, n, LABEL)}`);

export const brandbook = () => page("Brand book · Móveis Kunrath", number([capa, conceito, logo, usos, coresTipo, elementos, aplicacoes]));
