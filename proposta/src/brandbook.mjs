import { agencia } from "./data.mjs";
import { esc, foot, number, page } from "./lib.mjs";

const LABEL = "Brand book · Móveis Kunrath";
const L = (n) => `../identidade/logos/kunrath-${n}.svg`;

const slide = (inner, { light = false, bg = "" } = {}) => `<section class="slide${light ? " light" : ""}" ${bg ? `style="background:${bg}"` : ""}><div class="ruler-y"></div><div class="pad" style="padding-left:150px">${inner}</div></section>`;
const head = (kicker, titulo, w = 1500) => `<span class="kicker">${kicker}</span><h2 class="t-lg" style="margin:30px 0 0;max-width:${w}px;font-size:84px">${titulo}</h2>`;

/* cores com conversões aproximadas (CMYK ingênuo: validar com prova na gráfica) */
const hexToRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cmyk = ([r, g, b]) => {
  const [R, G, B] = [r, g, b].map((v) => v / 255);
  const k = 1 - Math.max(R, G, B);
  if (k >= 1) return [0, 0, 0, 100];
  return [(1 - R - k) / (1 - k), (1 - G - k) / (1 - k), (1 - B - k) / (1 - k), k].map((v) => Math.round(v * 100));
};
const cores = [
  ["Grafite", "#15171a", "Fundo principal, texto sobre claro. 60%.", "dark"],
  ["Amarelo luz", "#f7cd48", "Marca e ação: logo, CTA, destaque. 10%.", "light"],
  ["Papel", "#f5f2eb", "Fundo claro e respiro. 30% (com o grafite).", "light"],
  ["Branco", "#ffffff", "Fresta do logo no fundo escuro e textos.", "light"],
  ["Carvalho", "#b88a56", "Apoio: remete a madeira clara.", "light"],
  ["Nogueira", "#5a3e2b", "Apoio: remete a madeira escura.", "dark"],
];

/* 1 · capa */
const capa = (i, n) => `
<section class="slide">
  <div class="bg-img fade-l" style="right:0;top:0;bottom:0;width:1200px;background-image:url(../renders/painel-carvalho-l.png)"></div>
  <div class="ruler-y"></div>
  <div class="pad" style="padding-left:150px">
    <span class="kicker">Brand book · v1.0</span>
    <div class="fill col" style="justify-content:center;gap:50px">
      <img src="${L("principal-negativa")}" alt="Móveis Kunrath" style="width:720px">
      <p class="lead" style="max-width:760px">Identidade visual proposta para a Móveis Kunrath. A luz na fresta.</p>
    </div>
    <span class="small">Preparado por ${esc(agencia.nome)} · Dezembro de 2026</span>
  </div>
</section>`;

/* 2 · conceito */
const conceito = (i, n) => slide(`
  ${head("Conceito", "A luz na fresta.")}
  <div class="row fill" style="gap:80px;margin-top:50px;align-items:center">
    <div class="col" style="flex:1;gap:28px">
      <p class="lead">Todo móvel sob medida começa fechado e vira sonho quando a porta se abre. A fresta de luz entre duas portas é esse instante, e é o que o novo símbolo guarda.</p>
      <p class="body">O “M” da Kunrath agora é feito de duas portas. A fresta amarela no meio é a assinatura que se repete na régua de medidas, no LED dos projetos e nas linhas de luz dos posts.</p>
      <div class="row" style="gap:12px;margin-top:10px"><span class="pill">Sob medida</span><span class="pill">Calor</span><span class="pill">Precisão</span></div>
    </div>
    <div class="card" style="flex:none;width:640px;height:640px;display:grid;place-items:center;background:radial-gradient(circle at 50% 40%,#25292f,#15171a)"><img src="${L("simbolo-negativa")}" style="height:420px" alt=""></div>
  </div>
  ${foot(i, n, LABEL)}`);

/* 3 · direções exploradas */
const direcoes = (i, n) => slide(`
  ${head("Direções exploradas", "Três caminhos. Seguimos com o A.")}
  <div class="grid fill" style="grid-template-columns:repeat(3,1fr);gap:26px;margin-top:46px">
    <div class="card col" style="gap:18px;border-color:var(--amarelo)">
      <p class="kicker" style="font-size:16px">A · A luz na fresta (escolhida)</p>
      <div style="flex:1;display:grid;place-items:center;background:#15171a;border-radius:16px"><img src="${L("principal-negativa")}" style="width:400px" alt=""></div>
      <p class="small">Continua o amarelo e o “M” que o cliente conhece, agora com sistema. Funciona em avatar e em fachada.</p>
    </div>
    <div class="card col" style="gap:18px">
      <p class="kicker" style="font-size:16px">B · Régua</p>
      <div style="flex:1;display:grid;place-items:center;background:var(--papel);border-radius:16px;position:relative;overflow:hidden">
        <div style="font:900 64px var(--font-logo);letter-spacing:.14em;color:#15171a">KUNRATH</div>
        <div style="position:absolute;bottom:34px;left:60px;right:60px;height:18px;background:repeating-linear-gradient(to right,#15171a 0 2px,transparent 2px 14px)"></div>
      </div>
      <p class="small">Só o nome, com a régua de medidas como assinatura. Elegante, mas perde o símbolo e some no avatar.</p>
    </div>
    <div class="card col" style="gap:18px">
      <p class="kicker" style="font-size:16px">C · Veio</p>
      <div style="flex:1;display:grid;place-items:center;background:#5a3e2b;border-radius:16px"><div style="width:190px;height:190px;border-radius:30px;background:#f5f2eb;display:grid;place-items:center;font:900 120px var(--font-logo);color:#5a3e2b">K</div></div>
      <p class="small">Monograma “K” em tons de madeira. Acolhedor, porém mais genérico e distante do que o cliente já reconhece.</p>
    </div>
  </div>
  ${foot(i, n, LABEL)}`);

/* 4 · logo principal */
const logo = (i, n) => slide(`
  ${head("Logo", "Versão principal.")}
  <div class="row fill" style="gap:28px;margin-top:46px">
    <div class="card" style="flex:1.4;display:grid;place-items:center;background:radial-gradient(circle at 50% 40%,#25292f,#15171a)"><img src="${L("principal-negativa")}" style="width:640px" alt=""></div>
    <div class="col" style="flex:1;gap:22px">
      <div class="card" style="flex:1;display:grid;place-items:center;background:var(--amarelo)"><img src="${L("principal-positiva")}" style="width:400px" alt=""></div>
      <div class="card" style="flex:1;display:grid;place-items:center;background:var(--papel)"><img src="${L("principal-positiva")}" style="width:400px" alt=""></div>
    </div>
  </div>
  <p class="small" style="margin-top:22px">Negativa (sobre grafite e fotos escuras) e positiva (sobre amarelo e papel). O “Ó” de Móveis leva o acento original.</p>
  ${foot(i, n, LABEL)}`);

/* 5 · versões */
const versoes = (i, n) => slide(`
  ${head("Logo", "Versões e usos.")}
  <div class="grid fill" style="grid-template-columns:repeat(4,1fr);gap:22px;margin-top:46px">
    ${[
      ["Horizontal", "horizontal-negativa", "#15171a", 360],
      ["Vertical", "vertical-negativa", "#15171a", 220],
      ["Símbolo", "simbolo-negativa", "#15171a", 170],
      ["Avatar do Instagram", "avatar-instagram", "#15171a", 220],
      ["Mono branco", "principal-mono-branco", "#2a2e34", 360],
      ["Mono preto", "principal-mono-preto", "#f5f2eb", 360],
      ["Símbolo mono preto", "simbolo-mono-preto", "#f5f2eb", 160],
      ["Símbolo positivo", "simbolo-positiva", "#f7cd48", 160],
    ]
      .map(([t, f, bg, w]) => `<div class="col" style="gap:10px"><div style="flex:1;min-height:250px;border-radius:16px;background:${bg};display:grid;place-items:center;border:1px solid var(--grafite-3)"><img src="${L(f)}" style="width:${w}px;max-width:86%;max-height:170px;object-fit:contain" alt=""></div><p class="small">${t}</p></div>`)
      .join("")}
  </div>
  ${foot(i, n, LABEL)}`);

/* 6 · área de proteção e tamanho mínimo */
const protecao = (i, n) => slide(`
  ${head("Logo", "Área de proteção e tamanho mínimo.")}
  <div class="row fill" style="gap:60px;margin-top:46px;align-items:center">
    <div class="card" style="flex:1.2;display:grid;place-items:center;padding:0;height:560px;background:var(--grafite)">
      <div style="position:relative;padding:80px;border:2px dashed var(--amarelo)"><img src="${L("principal-negativa")}" style="width:480px;display:block" alt=""><span class="dim" style="position:absolute;top:18px;left:50%;transform:translateX(-50%)">x</span><span class="dim" style="position:absolute;left:18px;top:50%;transform:translateY(-50%)">x</span></div>
    </div>
    <div class="col" style="flex:1;gap:26px">
      <p class="lead">Mantenha ao redor do logo um espaço livre igual à largura da fresta do “M” multiplicada por 10 (x), ou ao menos a altura da letra “K”.</p>
      <div class="row" style="gap:40px;align-items:flex-end">
        <div class="col" style="gap:8px;align-items:flex-start"><img src="${L("principal-negativa")}" style="width:140px" alt=""><span class="small">Mín. 25 mm / 140 px</span></div>
        <div class="col" style="gap:8px;align-items:flex-start"><img src="${L("simbolo-negativa")}" style="width:32px" alt=""><span class="small">Símbolo: 8 mm / 32 px</span></div>
        <div class="col" style="gap:8px;align-items:flex-start"><img src="${L("avatar-instagram")}" style="width:16px" alt=""><span class="small">Favicon: 16 px</span></div>
      </div>
      <p class="small">Abaixo desses tamanhos use somente o símbolo.</p>
    </div>
  </div>
  ${foot(i, n, LABEL)}`);

/* 7 · usos proibidos */
const proibidos = (i, n) => {
  const itens = [
    ["Não distorcer", `style="transform:scaleX(1.5)"`, "#15171a"],
    ["Não girar", `style="transform:rotate(-12deg)"`, "#15171a"],
    ["Não trocar as cores", `style="filter:hue-rotate(170deg)"`, "#15171a"],
    ["Não aplicar sombra", `style="filter:drop-shadow(10px 12px 6px #f7cd48)"`, "#15171a"],
    ["Não usar sobre fundo sem contraste", ``, "#f7cd48"],
    ["Não aplicar em baixa opacidade", `style="opacity:.3"`, "#15171a"],
  ];
  return slide(`
    ${head("Logo", "Usos proibidos.")}
    <div class="grid fill" style="grid-template-columns:repeat(3,1fr);gap:22px;margin-top:46px">
      ${itens.map(([t, st, bg], k) => `<div class="col" style="gap:10px"><div style="flex:1;border-radius:16px;background:${bg};display:grid;place-items:center;overflow:hidden;position:relative"><img src="${L(k === 4 ? "principal-negativa" : "principal-negativa")}" ${st} style="width:230px" alt=""><span style="position:absolute;top:14px;right:18px;font:700 40px var(--font-display);color:#f08a7a">×</span></div><p class="small">${t}</p></div>`).join("")}
    </div>
    ${foot(i, n, LABEL)}`);
};

/* 8 · cores */
const paleta = (i, n) => slide(`
  ${head("Cores", "Paleta.")}
  <div class="grid fill" style="grid-template-columns:repeat(6,1fr);gap:18px;margin-top:46px">
    ${cores
      .map(([nome, hex, uso, tom]) => {
        const rgb = hexToRgb(hex);
        const c = cmyk(rgb);
        return `<div class="col" style="gap:0;border-radius:18px;overflow:hidden;border:1px solid var(--grafite-3)"><div style="flex:1;background:${hex};padding:24px;color:${tom === "dark" ? "#f1ede4" : "#15171a"};font:600 28px var(--font-display);display:flex;align-items:flex-end">${nome}</div><div style="padding:20px 22px;background:var(--grafite-2)"><p class="mono" style="font:600 22px var(--font-text);color:var(--texto)">${hex.toUpperCase()}</p><p class="tiny" style="margin-top:6px">RGB ${rgb.join(" ")}<br>CMYK ${c.join(" ")}</p><p class="tiny" style="margin-top:10px;color:var(--muted)">${uso}</p></div></div>`;
      })
      .join("")}
  </div>
  <p class="small" style="margin-top:20px">Regra 60-30-10: grafite domina, papel e branco respiram, amarelo só onde há ação. CMYK é aproximação para impressão: validar com prova na gráfica.</p>
  ${foot(i, n, LABEL)}`);

/* 9 · tipografia */
const tipografia = (i, n) => slide(`
  ${head("Tipografia", "Duas famílias, ambas livres.")}
  <div class="row fill" style="gap:44px;margin-top:46px">
    <div class="card col" style="flex:1;gap:12px"><p class="kicker" style="font-size:15px">Títulos · Space Grotesk 600</p><p style="font:600 130px/1 var(--font-display);letter-spacing:-.04em;margin-top:10px">Aa Gg 123</p><p style="font:600 52px/1.1 var(--font-display);letter-spacing:-.03em">Cozinhas que cabem na sua rotina.</p><p class="small" style="margin-top:auto">Google Fonts · SIL Open Font License 1.1 · uso comercial livre.</p></div>
    <div class="card col" style="flex:1;gap:12px"><p class="kicker" style="font-size:15px">Textos · Inter 300 / 400 / 600</p><p style="font:300 130px/1 var(--font-text);letter-spacing:-.03em;margin-top:10px">Aa Gg 123</p><p style="font:300 36px/1.5 var(--font-text);color:var(--muted)">Móveis sob medida em Canoas, feitos para a sua casa e para o seu jeito de viver.</p><p class="small" style="margin-top:auto">Google Fonts · SIL Open Font License 1.1 · uso comercial livre.</p></div>
  </div>
  <p class="small" style="margin-top:20px">Hierarquia: título 2 a 3 vezes o texto de apoio, no máximo 3 linhas, sem justificar. O logotipo usa Montserrat Black convertida em curvas e não deve ser redigitada.</p>
  ${foot(i, n, LABEL)}`);

/* 10 · elementos gráficos */
const elementos = (i, n) => slide(`
  ${head("Elementos gráficos", "Régua, fresta, medida e degradê.")}
  <div class="grid fill" style="grid-template-columns:repeat(4,1fr);gap:22px;margin-top:46px">
    <div class="card col" style="gap:14px"><div style="flex:1;position:relative;background:#15171a;border-radius:14px;min-height:300px"><div class="ruler-y" style="width:60px"></div></div><p class="t-sm" style="font-size:30px">Régua</p><p class="small">Marcas de medida na lateral esquerda, em amarelo. Lembra que tudo é sob medida.</p></div>
    <div class="card col" style="gap:14px"><div style="flex:1;position:relative;background:#15171a;border-radius:14px;min-height:300px"><div class="seam" style="left:50%;top:30px;bottom:30px"></div></div><p class="t-sm" style="font-size:30px">Fresta de luz</p><p class="small">Linha luminosa vertical. Assina separações de seção e capas.</p></div>
    <div class="card col" style="gap:14px"><div style="flex:1;display:grid;place-items:center;background:#15171a;border-radius:14px;min-height:300px"><div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;padding:20px"><span class="dim">2,40 m</span><span class="pill">Nogueira</span><span class="pill">LED</span></div></div><p class="t-sm" style="font-size:30px">Etiquetas de medida</p><p class="small">Pílulas com material, medida ou acabamento. Informação útil, no formato da marca.</p></div>
    <div class="card col" style="gap:14px"><div style="flex:1;position:relative;border-radius:14px;overflow:hidden;min-height:300px;background:url(../renders/cozinha-nogueira-l.png) center/cover"><div style="position:absolute;inset:0;background:linear-gradient(to top,#15171a 5%,transparent 70%)"></div></div><p class="t-sm" style="font-size:30px">Foto com degradê</p><p class="small">A imagem se integra ao fundo, sem caixa. O texto fica sobre o degradê.</p></div>
  </div>
  ${foot(i, n, LABEL)}`);

/* 11 · fotografia */
const fotos = (i, n) => slide(`
  ${head("Estilo de foto", "Luz quente, móvel inteiro, fundo calmo.")}
  <div class="row fill" style="gap:24px;margin-top:46px">
    <div style="flex:1.6;border-radius:18px;background:url(../renders/cozinha-nogueira-l.png) center/cover;border:1px solid var(--grafite-3)"></div>
    <div style="flex:1;border-radius:18px;background:url(../renders/painel-carvalho-l.png) center/cover;border:1px solid var(--grafite-3)"></div>
    <div class="col" style="flex:1.1;gap:14px;justify-content:center"><p class="body">• Luz quente do LED como protagonista.</p><p class="body">• Móvel inteiro e centrado, com o ambiente simples ao fundo.</p><p class="body">• Mostre também o detalhe: puxador, junta, material.</p><p class="body">• Mesmo tratamento em todas as fotos (temperatura, contraste, saturação).</p><p class="small" style="margin-top:10px">Os exemplos são renders 3D do protótipo. O padrão se repete com fotos reais.</p></div>
  </div>
  ${foot(i, n, LABEL)}`);

/* 12 · voz */
const voz = (i, n) => slide(`
  ${head("Tom de voz", "Direto, caloroso e específico.")}
  <div class="grid fill" style="grid-template-columns:repeat(3,1fr);gap:24px;margin-top:46px">
    <div class="card col" style="gap:14px"><p class="kicker" style="font-size:16px">Somos</p><p class="body" style="font-size:34px;line-height:1.45">Próximos, claros e práticos. Falamos como quem conversa na sala de casa.</p></div>
    <div class="card col" style="gap:14px"><p class="kicker" style="font-size:16px">Evitamos</p><p class="body" style="font-size:34px;line-height:1.45">Jargão de arquitetura, promessas vagas (“o melhor do mercado”) e pressão de venda.</p></div>
    <div class="card col" style="gap:14px"><p class="kicker" style="font-size:16px">Frase-guia</p><p class="t-sm" style="font-size:50px;line-height:1.15">“Não é sobre fazer projetos. É sobre realizar sonhos.”</p></div>
  </div>
  <div class="row" style="margin-top:24px;gap:24px">
    <div class="card" style="flex:1"><p class="small"><b style="color:var(--texto)">Assim:</b> “Ilha em nogueira com LED sob o armário. Veja como fica na sua cozinha.”</p></div>
    <div class="card" style="flex:1"><p class="small"><b style="color:var(--texto)">Não assim:</b> “Qualidade premium incomparável para o seu lar dos sonhos!!!”</p></div>
  </div>
  ${foot(i, n, LABEL)}`);

/* 13 · aplicações: instagram */
const appInsta = (i, n) => slide(`
  ${head("Aplicações", "Instagram.", 1200)}
  <div class="row fill" style="gap:60px;margin-top:30px;align-items:center;justify-content:center">
    <div style="flex:none;width:300px;height:300px;border-radius:50%;overflow:hidden;box-shadow:0 30px 60px -20px #000"><img src="${L("avatar-instagram")}" style="width:100%;height:100%" alt=""></div>
    <div class="row" style="gap:22px">
      ${[1, 5, 9].map((k) => `<div style="width:330px;aspect-ratio:4/5;border-radius:14px;background:url(../feed/posts/post-${String(k).padStart(2, "0")}.png) center/cover;border:1px solid var(--grafite-3)"></div>`).join("")}
    </div>
    <div class="col" style="gap:14px"><p class="small">Avatar com o símbolo<br>em círculo amarelo</p><p class="small">Posts nos seis modelos</p><p class="small">Capas de destaque<br>com ícones</p></div>
  </div>
  ${foot(i, n, LABEL)}`);

/* 14 · aplicações: papelaria, fachada, veículo */
const appOutras = (i, n) => slide(`
  ${head("Aplicações", "Cartão, fachada e veículo.", 1500)}
  <div class="grid fill" style="grid-template-columns:1fr 1.2fr 1.2fr;gap:24px;margin-top:40px">
    <div class="card col" style="gap:16px;background:#2a2e34;align-items:center;justify-content:center">
      <div style="width:360px;height:200px;border-radius:12px;background:#15171a;display:grid;place-items:center;box-shadow:0 20px 40px -10px #000"><img src="${L("principal-negativa")}" style="width:220px" alt=""></div>
      <div style="width:360px;height:200px;border-radius:12px;background:#f7cd48;padding:24px;color:#15171a;font:600 18px/1.5 var(--font-text);box-shadow:0 20px 40px -10px #000"><b style="font:700 22px var(--font-display)">[Nome]</b><br>Móveis sob medida<br>(51) 3077-8191<br>@moveiskunrath</div>
      <span class="small">Cartão 9 × 5 cm</span>
    </div>
    <div class="card col" style="gap:16px;background:linear-gradient(#3a3f47,#23272d);justify-content:flex-end;align-items:center;position:relative;overflow:hidden">
      <div style="position:absolute;left:0;right:0;bottom:0;height:60%;background:#8e8a83"></div>
      <div style="position:relative;width:76%;height:190px;border-radius:8px;background:#15171a;display:grid;place-items:center;margin-bottom:96px;box-shadow:0 0 70px 14px rgb(247 205 72 / .25)"><img src="${L("horizontal-negativa")}" style="width:78%" alt=""></div>
      <span class="small" style="position:relative;margin-bottom:12px;color:#15171a">Placa de fachada com luz de LED</span>
    </div>
    <div class="card col" style="gap:16px;justify-content:flex-end;align-items:center;background:linear-gradient(#d6d0c4,#bdb6a6)">
      <div style="position:relative;width:420px;height:210px;background:#f5f2eb;border-radius:26px 60px 10px 10px;margin-bottom:56px;box-shadow:0 20px 30px -10px #0006"><div style="position:absolute;left:20px;right:20px;bottom:50px;height:70px;border-radius:10px;background:#15171a;display:grid;place-items:center"><img src="${L("horizontal-negativa")}" style="height:36px" alt=""></div><div style="position:absolute;left:46px;bottom:-26px;width:56px;height:56px;border-radius:50%;background:#15171a;border:8px solid #8e8a83"></div><div style="position:absolute;right:50px;bottom:-26px;width:56px;height:56px;border-radius:50%;background:#15171a;border:8px solid #8e8a83"></div></div>
      <span class="small" style="margin-bottom:12px;color:#15171a">Adesivo de veículo</span>
    </div>
  </div>
  <p class="small" style="margin-top:18px">Mockups ilustrativos. Medidas e materiais são definidos com a gráfica (CMYK, sangria de 3 mm).</p>
  ${foot(i, n, LABEL)}`);

/* 15 · site */
const site = (i, n) => slide(`
  ${head("Aplicações", "Site.", 1200)}
  <div class="row fill" style="gap:50px;margin-top:30px;align-items:center">
    <img src="../dados/prints/novo-home.png" style="flex:1.5;width:0;border-radius:14px;border:1px solid var(--grafite-3);box-shadow:0 30px 80px -30px #000" alt="">
    <div class="col" style="flex:1;gap:18px"><p class="lead">O protótipo do site aplica a identidade: grafite, amarelo e madeira, com a régua e a luz de LED como assinatura.</p><p class="small">Domínio próprio, WhatsApp em todas as telas e o “Monte o seu em 3D”.</p></div>
  </div>
  ${foot(i, n, LABEL)}`);

/* 16 · arquivos */
const arquivos = (i, n) => slide(`
  ${head("Entrega", "Arquivos que acompanham este guia.")}
  <div class="grid fill" style="grid-template-columns:repeat(2,1fr);gap:24px;margin-top:46px">
    ${[
      ["Logos", "13 versões em SVG vetorial + PNG com fundo transparente em vários tamanhos."],
      ["Posts do feed", "12 posts, 7 slides de carrossel, 2 stories e 7 capas de destaque em PNG."],
      ["Fontes", "Space Grotesk e Inter (licença OFL), incluídas nesta pasta."],
      ["Próxima etapa", "Montagem do Brand Kit e dos modelos editáveis no Canva da Kunrath, após aprovação da direção."],
    ]
      .map(([t, d]) => `<div class="card col" style="gap:10px"><p class="t-md" style="font-size:44px">${t}</p><p class="body" style="font-size:25px">${d}</p></div>`)
      .join("")}
  </div>
  ${foot(i, n, LABEL)}`);

export const brandbook = () => page("Brand book · Móveis Kunrath", number([capa, conceito, direcoes, logo, versoes, protecao, proibidos, paleta, tipografia, elementos, fotos, voz, appInsta, appOutras, site, arquivos]));
