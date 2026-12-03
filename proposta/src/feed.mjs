import { agencia } from "./data.mjs";
import { esc, foot, LOGO, number, page } from "./lib.mjs";
import { bio, destaquesNomes } from "./posts.mjs";

const LABEL = "Guia do feed · Móveis Kunrath";
const POST = (i) => `../feed/posts/post-${String(i).padStart(2, "0")}.png`;
const CAR = (i) => `../feed/carrossel/carrossel-${String(i).padStart(2, "0")}.png`;
const DEST = (i, n) => `../feed/destaques/destaque-${String(i).padStart(2, "0")}-${n.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")}.png`;
const AVATAR = "../identidade/logos/kunrath-avatar-instagram.svg";

const slide = (inner) => `<section class="slide"><div class="ruler-y"></div><div class="pad" style="padding-left:150px">${inner}</div></section>`;
const head = (kicker, titulo, w = 1500) => `<span class="kicker">${kicker}</span><h2 class="t-lg" style="margin:26px 0 0;max-width:${w}px;font-size:72px">${titulo}</h2>`;

const profile = (count = 12) => `
<div class="row" style="align-items:center;gap:20px;margin-bottom:12px"><img src="${AVATAR}" style="width:96px;height:96px;border-radius:50%" alt=""><div><p style="font:600 23px var(--font-text)">moveiskunrath</p><p class="tiny">Móveis sob medida · Canoas/RS</p></div></div>
<p class="tiny" style="color:var(--texto);line-height:1.45;margin-bottom:12px">${bio.linhas.map(esc).join("<br>")}<br><span style="color:#6ab0ff">${esc(bio.link)}</span></p>
<div class="row" style="gap:12px;margin-bottom:14px">${destaquesNomes.slice(0, 5).map((n, i) => `<div style="text-align:center;width:62px"><img src="${DEST(i + 1, n)}" style="width:62px;height:62px;border-radius:50%;object-fit:cover;border:2px solid var(--grafite-3)" alt=""><p class="tiny" style="font-size:10px;margin-top:2px">${n}</p></div>`).join("")}</div>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:3px">${Array.from({ length: count }, (_, i) => `<div style="aspect-ratio:4/5;background:url(${POST(i + 1)}) center/cover"></div>`).join("")}</div>`;

/* 1 · capa */
const capa = () => `
<section class="slide">
  <div class="bg-img fade-l" style="right:0;top:0;bottom:0;width:820px;background-image:url(../renders/cozinha-nogueira-l.png);background-position:70% 50%"></div>
  <div class="ruler-y"></div>
  <div class="pad" style="padding-left:150px">
    <img src="${LOGO}" alt="" style="height:70px;align-self:flex-start">
    <div class="fill col" style="justify-content:center;gap:40px">
      <span class="kicker">Guia do feed · Instagram</span>
      <h1 class="t-xl" style="font-size:96px;max-width:820px">Um feed que mostra o que a Kunrath faz de melhor.</h1>
      <p class="lead" style="max-width:700px">Cinco pilares, seis modelos de post e um calendário de 30 dias, na mesma identidade.</p>
    </div>
    <span class="small">Proposta de ${esc(agencia.nome)}</span>
  </div>
</section>`;

/* 2 · pilares e modelos */
const sistema = (i, n) => {
  const pilares = [
    ["35%", "Projetos entregues", "A vitrine."],
    ["20%", "Do projeto à instalação", "Mostra o processo."],
    ["20%", "Dicas de marceneiro", "Gera autoridade."],
    ["15%", "Pessoas e bastidores", "O que o grande não copia."],
    ["10%", "Orçamento", "Chamada para o WhatsApp."],
  ];
  const modelos = [
    [1, "Projeto"],
    [2, "Dica"],
    [9, "Processo"],
    [7, "Depoimento"],
    [11, "Bastidor"],
    [3, "Chamada"],
  ];
  return slide(`
    ${head("O sistema", "Cinco pilares dão função a cada post. Seis modelos dão o visual.", 1700)}
    <div class="grid" style="grid-template-columns:repeat(5,1fr);gap:16px;margin-top:30px">
      ${pilares.map(([p, t, d]) => `<div class="card col" style="gap:4px;padding:18px 22px"><p class="amarelo-txt mono" style="font:600 44px var(--font-display)">${p}</p><p style="font:600 22px/1.2 var(--font-display)">${t}</p><p class="tiny">${d}</p></div>`).join("")}
    </div>
    <div class="grid" style="grid-template-columns:repeat(6,1fr);gap:16px;margin-top:22px">
      ${modelos.map(([k, t]) => `<div class="col" style="gap:8px;min-height:0"><div style="aspect-ratio:4/5;border-radius:12px;background:url(${POST(k)}) center/100% 100% no-repeat;border:1px solid var(--grafite-3)"></div><p class="small" style="font-size:19px;color:var(--texto)">${t}</p></div>`).join("")}
    </div>
    <p class="tiny" style="margin-top:8px">Porcentagens: proposta de partida, ajustada com os resultados. Imagens: renders 3D no lugar de fotos reais; depoimento e bastidor são layouts para trocar.</p>
    ${foot(i, n, LABEL)}`);
};

/* 3 · o perfil */
const perfil = (i, n) => slide(`
  <div class="row fill" style="gap:60px;align-items:center">
    <div class="col" style="flex:1;gap:20px;min-width:0">
      <span class="kicker">O perfil organizado</span>
      <h2 class="t-lg" style="font-size:66px">Doze posts, uma leitura só.</h2>
      <p class="body" style="font-size:24px;line-height:1.45">Fotos, tipografia e amarelo se alternam; a régua e o “M” assinam tudo. Dá para entender o que a Kunrath faz em dois segundos.</p>
      <p class="kicker" style="font-size:14px;margin-top:6px">Carrossel · 5 perguntas antes de fechar a cozinha</p>
      <div class="row" style="gap:8px">${[1, 2, 3, 4, 5, 6, 7].map((k) => `<div style="flex:1;aspect-ratio:4/5;border-radius:8px;background:url(${CAR(k)}) center/cover;border:1px solid var(--grafite-3)"></div>`).join("")}</div>
      <p class="kicker" style="font-size:14px;margin-top:6px">Stories e destaques</p>
      <div class="row" style="gap:12px;align-items:center">
        <img src="../feed/stories/story-01.png" style="height:200px;border-radius:12px;border:1px solid var(--grafite-3)" alt=""><img src="../feed/stories/story-02.png" style="height:200px;border-radius:12px;border:1px solid var(--grafite-3)" alt="">
        <div class="row" style="gap:10px;flex-wrap:wrap;flex:1">${destaquesNomes.map((nm, k) => `<img src="${DEST(k + 1, nm)}" style="width:62px;height:62px;border-radius:50%;object-fit:cover;border:2px solid var(--grafite-3)" alt="">`).join("")}</div>
      </div>
    </div>
    <div style="flex:none;width:560px;height:900px;border-radius:60px;background:#0b0c0e;border:8px solid #2a2e34;padding:26px 18px;overflow:hidden;box-shadow:0 50px 90px -30px #000">${profile(12)}</div>
  </div>
  ${foot(i, n, LABEL)}`);

/* 4 · calendário e métricas */
const calendario = (i, n) => {
  const semanas = [
    ["Semana 1", ["Projeto (cozinha)", "Dica 01", "Chamada: Monte em 3D", "Story: bastidor"]],
    ["Semana 2", ["Projeto (dormitório)", "Carrossel 5 perguntas", "Projeto (painel)", "Story: enquete"]],
    ["Semana 3", ["Depoimento real", "Projeto (banheiro)", "Processo em 4 passos", "Story: antes e depois"]],
    ["Semana 4", ["Projeto (cozinha)", "Bastidor da oficina", "Frase da marca", "Story: pergunta aberta"]],
  ];
  const dias = ["Seg", "Qua", "Sex", "Dom"];
  const metricas = ["Alcance e salvamentos", "Cliques no link da bio", "Conversas no WhatsApp", "Seguidores de Canoas e região"];
  return slide(`
    ${head("Calendário e métricas", "30 dias de posts, três por semana.", 1500)}
    <div class="grid fill" style="grid-template-columns:repeat(4,1fr);gap:16px;margin-top:30px">
      ${semanas.map(([s, l]) => `<div class="card col" style="gap:8px;padding:22px 24px"><p class="kicker" style="font-size:14px">${s}</p><ul style="list-style:none;display:grid;gap:8px;font-size:25px;line-height:1.3">${l.map((x, k) => `<li style="padding-bottom:8px;border-bottom:1px solid var(--grafite-3)"><b style="color:var(--amarelo);font-weight:600">${dias[k]}</b> · ${x}</li>`).join("")}</ul></div>`).join("")}
    </div>
    <div class="card row" style="margin-top:20px;gap:36px;align-items:center;padding:24px 32px">
      <div style="flex:none;width:260px"><p class="kicker" style="font-size:14px">O que medir</p><p class="tiny" style="margin-top:8px">Metas só depois do primeiro mês, com a linha de base real.</p></div>
      ${metricas.map((m, k) => `<div style="flex:1"><p class="amarelo-txt mono" style="font:600 34px var(--font-display)">${String(k + 1).padStart(2, "0")}</p><p class="small" style="color:var(--texto)">${m}</p></div>`).join("")}
    </div>
    ${foot(i, n, LABEL)}`);
};

/* 5 · legendas e o que precisamos */
const legendas = (i, n) => {
  const l = [
    ["Projeto", "Ilha em nogueira, LED sob o armário e bancada clara. Cada detalhe pensado para a rotina de quem cozinha em família.\n\nQuer a sua assim? Chame no WhatsApp ou monte em 3D pelo link da bio.\n\n#moveissobmedida #canoas #cozinhaplanejada"],
    ["Dica", "Meça duas vezes. Projete uma.\n\nParede, janela, ponto de água e de luz mudam o projeto inteiro. Mande fotos e medidas que a gente confere com você.\n\nSalve para quando for medir o seu ambiente."],
  ];
  const precisamos = [
    ["Fotos e vídeos reais", "Projetos entregues, com autorização do cliente. Substituem os renders."],
    ["Depoimentos", "Dois ou três clientes, por escrito ou em vídeo, com autorização."],
    ["Acessos", "Instagram em Meta Business, anúncios e Google Meu Negócio, com a agência como parceira."],
    ["Um responsável", "Alguém que aprove em até 48 horas e responda o WhatsApp rápido."],
  ];
  return slide(`
    ${head("Legendas e próximos passos", "Voz direta, com um próximo passo. E o que precisamos de vocês.", 1700)}
    <div class="row fill" style="gap:24px;margin-top:30px">
      <div class="col" style="flex:1.1;gap:16px">
        ${l.map(([t, c]) => `<div class="card col" style="flex:1;gap:8px;padding:22px 28px"><p class="kicker" style="font-size:14px">${t}</p><p style="font:400 20px/1.45 var(--font-text);white-space:pre-line;color:var(--texto)">${esc(c)}</p></div>`).join("")}
      </div>
      <div class="grid" style="flex:1;grid-template-columns:1fr;gap:12px">
        ${precisamos.map(([t, d], k) => `<div class="card row" style="gap:20px;align-items:flex-start;padding:18px 26px"><span class="amarelo-txt mono" style="font:600 40px var(--font-display)">${String(k + 1).padStart(2, "0")}</span><div><p style="font:600 26px var(--font-display)">${t}</p><p class="small" style="font-size:19px;margin-top:4px">${d}</p></div></div>`).join("")}
      </div>
    </div>
    ${foot(i, n, LABEL)}`);
};

export const feedGuide = () => page("Guia do feed · Móveis Kunrath", number([capa, sistema, perfil, calendario, legendas]));
