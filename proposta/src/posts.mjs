import { esc } from "./lib.mjs";

/** Peças do feed no padrão da identidade. Cada função devolve o HTML de uma peça 1080×1350 (ou 1080×1920 nos stories). */

const SYM = "../identidade/logos/kunrath-simbolo-negativa.svg";
const SYM_DARK = "../identidade/logos/kunrath-simbolo-mono-preto.svg";
const LOGO_H = "../identidade/logos/kunrath-horizontal-negativa.svg";
const LOGO_H_POS = "../identidade/logos/kunrath-horizontal-positiva.svg";
const R = (name) => `../renders/${name}.png`;

const photo = (name, { zoom = 1, x = 50, y = 50 } = {}) =>
  `<div class="ph"><img src="${R(name)}" alt="" style="transform:scale(${zoom});object-position:${x}% ${y}%"></div>`;

const top = (label, dark = true) =>
  `<div class="ptop"><span class="kicker">${esc(label)}</span><img src="${dark ? SYM : SYM_DARK}" alt=""></div>`;

const handle = (dark = true) => `<span class="handle ${dark ? "" : "ink"}">@moveiskunrath</span>`;

/* ---------- modelos ---------- */

/** 1 · Projeto: render integrado ao fundo, título sobre degradê. */
export const projeto = ({ img, zoom, x, y, label, titulo, tags }) => `
<div class="post projeto">
  ${photo(img, { zoom, x, y })}
  <div class="shade"></div>
  <div class="ruler-y"></div>
  ${top(label)}
  <div class="pbottom">
    <h2>${titulo}</h2>
    <div class="tags">${tags.map((t) => `<span class="pill">${esc(t)}</span>`).join("")}</div>
  </div>
</div>`;

/** 2 · Dica: tipografia sobre grafite, número grande. */
export const dica = ({ numero, titulo, texto }) => `
<div class="post dica">
  <div class="ruler-y"></div>
  <div class="seam" style="right:96px;top:140px;height:1070px;opacity:.55"></div>
  ${top("Dica de marceneiro")}
  <div class="pmid">
    <span class="big">${numero}</span>
    <h2>${titulo}</h2>
    <p>${texto}</p>
  </div>
  <div class="pfoot">${handle()}<span>Salve para consultar depois</span></div>
</div>`;

/** 3 · Processo: do projeto à instalação. */
export const processo = ({ titulo, etapas }) => `
<div class="post processo">
  <div class="ruler-y"></div>
  ${top("Do projeto à instalação")}
  <h2 class="ptitle">${titulo}</h2>
  <ol>${etapas.map(([t, d], i) => `<li><b>${String(i + 1).padStart(2, "0")}</b><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></li>`).join("")}</ol>
  <div class="pfoot">${handle()}<span>Fale com a gente no WhatsApp</span></div>
</div>`;

/** 4 · Depoimento (layout: preencher com texto e nome reais). */
export const depoimento = ({ texto, nome }) => `
<div class="post depoimento">
  <div class="ruler-y"></div>
  ${top("Cliente Kunrath")}
  <div class="pmid">
    <span class="aspas">“</span>
    <p class="quote">${texto}</p>
    <p class="autor">${nome}</p>
  </div>
  <div class="stamp">Modelo de layout · trocar pelo depoimento real</div>
  <div class="pfoot">${handle()}<span>Projeto entregue</span></div>
</div>`;

/** 5 · Bastidor (layout: trocar pela foto real da equipe/oficina). */
export const bastidor = ({ titulo, legenda }) => `
<div class="post bastidor">
  <div class="ph slot"><span>Foto real da oficina<br>ou da equipe</span></div>
  <div class="shade"></div>
  <div class="ruler-y"></div>
  ${top("Por trás do móvel")}
  <div class="pbottom">
    <h2>${titulo}</h2>
    <p class="cap">${legenda}</p>
  </div>
  <div class="stamp">Modelo de layout · trocar pela foto real</div>
</div>`;

/** 6 · Chamada: fundo amarelo, uma ação. */
export const chamada = ({ titulo, texto, acao }) => `
<div class="post chamada">
  <div class="ruler-y dark"></div>
  ${top("Orçamento", false)}
  <div class="pmid">
    <h2>${titulo}</h2>
    <p>${texto}</p>
  </div>
  <div class="cta"><span>${acao}</span><b>→</b></div>
  <div class="pfoot ink">${handle(false)}<img src="${LOGO_H_POS}" alt="" style="height:34px"></div>
</div>`;

/** 6b · Frase de marca (variação da chamada, sem botão). */
export const frase = ({ texto }) => `
<div class="post chamada frase">
  <div class="ruler-y dark"></div>
  ${top("Móveis Kunrath", false)}
  <div class="pmid"><h2 style="font-size:116px">${texto}</h2></div>
  <div class="pfoot ink">${handle(false)}<img src="${LOGO_H_POS}" alt="" style="height:34px"></div>
</div>`;

/* ---------- carrossel ---------- */

export const carrosselCapa = () => `
<div class="post dica capa">
  <div class="ruler-y"></div>
  ${photo("cozinha-nogueira-p", { zoom: 1.7, x: 50, y: 62 })}
  <div class="shade full"></div>
  ${top("Guia rápido · cozinha")}
  <div class="pbottom">
    <h2 style="font-size:116px">5 perguntas antes de fechar a sua cozinha.</h2>
    <p class="cap">Deslize →</p>
  </div>
</div>`;

export const carrosselItem = ({ n, titulo, texto }) => `
<div class="post dica item">
  <div class="ruler-y"></div>
  ${top(`Pergunta ${n} de 5`)}
  <div class="pmid"><span class="big">${n}</span><h2>${titulo}</h2><p>${texto}</p></div>
  <div class="dots">${[1, 2, 3, 4, 5].map((i) => `<i class="${i === n ? "on" : ""}"></i>`).join("")}</div>
  <div class="pfoot">${handle()}<span>${n}/5</span></div>
</div>`;

export const carrosselFim = () => `
<div class="post chamada">
  <div class="ruler-y dark"></div>
  ${top("Próximo passo", false)}
  <div class="pmid"><h2>Quer conversar sobre a sua?</h2><p>Mande as medidas ou monte o seu em 3D. A gente transforma em projeto.</p></div>
  <div class="cta"><span>Chame no WhatsApp</span><b>→</b></div>
  <div class="pfoot ink">${handle(false)}<img src="${LOGO_H_POS}" alt="" style="height:34px"></div>
</div>`;

/* ---------- stories (1080×1920, área segura: 250 px em cima, 340 px embaixo) ---------- */

export const story = ({ img, zoom, x, y, titulo, texto, acao }) => `
<div class="post story">
  ${photo(img, { zoom, x, y })}
  <div class="shade full"></div>
  <div class="ruler-y"></div>
  <div class="stop"><img src="${LOGO_H}" alt="" style="height:44px"></div>
  <div class="smid"><h2>${titulo}</h2><p>${texto}</p>${acao ? `<div class="cta"><span>${acao}</span><b>→</b></div>` : ""}</div>
</div>`;

export const storyEnquete = () => `
<div class="post story enquete">
  <div class="ruler-y"></div>
  <div class="seam" style="left:540px;top:300px;height:1280px;opacity:.35"></div>
  <div class="stop"><img src="${LOGO_H}" alt="" style="height:44px"></div>
  <div class="smid" style="text-align:center;align-items:center"><span class="kicker">Enquete</span><h2>Qual ambiente você quer renovar primeiro?</h2>
    <div class="opts"><span>Cozinha</span><span>Dormitório</span></div></div>
</div>`;

/* ---------- capas de destaque (1080×1920, ícone no círculo central) ---------- */

const ICONS = {
  Dormitório: `<rect x="14" y="42" width="92" height="34" rx="4"/><path d="M14 76v14M106 76v14M14 56h92"/><rect x="22" y="30" width="30" height="16" rx="4"/>`,
  Banheiros: `<circle cx="44" cy="40" r="24"/><path d="M18 84h84M30 84v-14h60v14M80 70c0-18 10-20 18-20"/>`,
  Comercial: `<path d="M10 40l12-22h76l12 22v8H10z"/><path d="M20 48v42h80V48M46 90V62h28v28"/>`,
  Painel: `<rect x="14" y="22" width="92" height="52" rx="4"/><path d="M26 90h68M60 74v16M34 30v36M44 30v36M76 30v36M86 30v36"/>`,
  Cozinhas: `<rect x="10" y="14" width="100" height="26" rx="3"/><path d="M42 14v26M78 14v26M10 62h100v32H10zM44 62v32M76 62v32"/>`,
  Produção: `<circle cx="60" cy="54" r="22"/><circle cx="60" cy="54" r="8"/><path d="M60 14v14M60 80v14M20 54h14M86 54h14M32 26l10 10M78 72l10 10M88 26L78 36M42 72L32 82"/>`,
  Empresa: `<path d="M20 90V30h20l20 34 20-34h20v60h-18V54L66 80H54L38 54v36z"/>`,
};

export const destaquesNomes = Object.keys(ICONS);

export const destaque = (nome) => `
<div class="post destaque">
  <div class="ruler-y"></div>
  <div class="ring"><svg viewBox="0 0 120 108" fill="none" stroke="#f7cd48" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" width="300" height="270">${ICONS[nome]}</svg></div>
</div>`;

/* ---------- avatar e perfil ---------- */

export const avatarHtml = (size = 150) => `<img src="../identidade/logos/kunrath-avatar-instagram.svg" alt="" style="width:${size}px;height:${size}px;border-radius:50%;display:block">`;

export const bio = {
  nome: "Móveis Kunrath",
  linhas: ["Móveis sob medida · Canoas/RS", "12 anos criando cozinhas, dormitórios, banheiros e painéis", "Monte o seu em 3D 👇"],
  link: "[link do site novo]",
};

/* ---------- conteúdo do grid (ordem: mais recente primeiro) ---------- */

export const grid = [
  ["projeto", { img: "cozinha-nogueira-p", zoom: 1.55, x: 50, y: 64, label: "Projeto · Cozinha", titulo: "Ilha em nogueira com LED sob o armário.", tags: ["Nogueira", "Ilha", "LED"] }],
  ["dica", { numero: "01", titulo: "Meça duas vezes. Projete uma.", texto: "Medidas de parede, janela e ponto de água mudam o projeto inteiro. Mande fotos e a gente confere no local." }],
  ["chamada", { titulo: "Monte o seu em 3D.", texto: "Escolha o ambiente, o acabamento e o puxador. O projeto vai direto para o nosso WhatsApp.", acao: "Montar agora" }],
  ["projeto", { img: "guarda-roupa-aberto-p", zoom: 1.45, x: 50, y: 60, label: "Projeto · Dormitório", titulo: "Guarda-roupa com nichos e portas de giro.", tags: ["Carvalho", "Portas de giro", "LED no rodapé"] }],
  ["carrossel", {}],
  ["projeto", { img: "painel-ligado-p", zoom: 1.5, x: 50, y: 56, label: "Projeto · Painel", titulo: "Painel ripado com a luz acesa.", tags: ["Carvalho", "Ripado", "LED"] }],
  ["depoimento", { texto: "Escreva aqui o depoimento real do cliente, com poucas linhas.", nome: "Nome do cliente · bairro" }],
  ["projeto", { img: "banheiro-grafite-p", zoom: 1.15, x: 50, y: 58, label: "Projeto · Banheiro", titulo: "Bancada flutuante e espelhos redondos.", tags: ["Grafite", "Espelho com LED"] }],
  ["processo", { titulo: "Do papel à sua casa, em quatro passos.", etapas: [["Conversa", "Entendemos a rotina e o que você precisa."], ["Projeto 3D", "Você vê o móvel pronto antes de fabricar."], ["Fabricação", "Cortes e acabamentos na nossa produção."], ["Instalação", "Entrega e montagem com o projeto na mão."]] }],
  ["projeto", { img: "cozinha-branco-p", zoom: 1.6, x: 50, y: 62, label: "Projeto · Cozinha", titulo: "Branca, leve e com ilha para a família.", tags: ["Branco", "Ilha", "LED"] }],
  ["bastidor", { titulo: "A peça nasce aqui.", legenda: "Corte, acabamento e conferência de cada porta antes de sair da produção." }],
  ["frase", { texto: "Não é sobre fazer projetos. É sobre realizar sonhos." }],
];

export const carrossel = [
  { n: 1, titulo: "Quem usa a cozinha, e quantos ao mesmo tempo?", texto: "Duas pessoas cozinhando pedem circulação maior e mais de uma bancada de apoio." },
  { n: 2, titulo: "Como é o seu caminho entre geladeira, pia e fogão?", texto: "Quanto mais curto e livre, menos você anda e mais a cozinha rende." },
  { n: 3, titulo: "Onde vão o lixo, a louça e os eletroportáteis?", texto: "Cada coisa com lugar definido libera a bancada e mantém a cozinha organizada." },
  { n: 4, titulo: "Qual luz cada bancada precisa?", texto: "LED sob o armário ilumina onde você corta e prepara, sem sombra da própria mão." },
  { n: 5, titulo: "Qual acabamento aguenta o seu dia a dia?", texto: "Cor, textura e material mudam a limpeza e a durabilidade. A gente mostra amostras." },
];

export const stories = [
  ["story", { img: "cozinha-nogueira-l", zoom: 1.2, x: 55, y: 50, titulo: "Monte a sua cozinha em 3D.", texto: "Escolha o acabamento e veja o LED acender.", acao: "Link no botão" }],
  ["enquete", {}],
];
