import { agencia } from "./data.mjs";
import { esc, foot, LOGO, number, page } from "./lib.mjs";
import { bio, destaquesNomes } from "./posts.mjs";

const LABEL = "Guia do feed · Móveis Kunrath";
const POST = (i) => `../feed/posts/post-${String(i).padStart(2, "0")}.png`;
const CAR = (i) => `../feed/carrossel/carrossel-${String(i).padStart(2, "0")}.png`;
const DEST = (i, n) => `../feed/destaques/destaque-${String(i).padStart(2, "0")}-${n.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")}.png`;
const AVATAR = "../identidade/logos/kunrath-avatar-instagram.svg";

const slide = (inner, { light = false, extra = "" } = {}) => `<section class="slide${light ? " light" : ""}" ${extra}><div class="ruler-y"></div><div class="pad" style="padding-left:150px">${inner}</div></section>`;
const head = (kicker, titulo, w = 1500) => `<span class="kicker">${kicker}</span><h2 class="t-lg" style="margin:30px 0 0;max-width:${w}px">${titulo}</h2>`;

const phone = (children, w = 560, h = 1010) => `<div style="flex:none;width:${w}px;height:${h}px;border-radius:64px;background:#0b0c0e;border:8px solid #2a2e34;padding:28px 20px;overflow:hidden;box-shadow:0 50px 90px -30px #000">${children}</div>`;

const profile = (count = 12) => `
<div class="row" style="align-items:center;gap:22px;margin-bottom:14px"><img src="${AVATAR}" style="width:110px;height:110px;border-radius:50%" alt=""><div><p style="font:600 25px var(--font-text)">moveiskunrath</p><p class="tiny">Móveis sob medida · Canoas/RS</p></div></div>
<p class="tiny" style="color:var(--texto);line-height:1.45;margin-bottom:14px">${bio.linhas.map(esc).join("<br>")}<br><span style="color:#6ab0ff">${esc(bio.link)}</span></p>
<div class="row" style="gap:14px;margin-bottom:16px">${destaquesNomes.slice(0, 5).map((n, i) => `<div style="text-align:center;width:68px"><img src="${DEST(i + 1, n)}" style="width:68px;height:68px;border-radius:50%;object-fit:cover;object-position:center;border:2px solid var(--grafite-3)" alt=""><p class="tiny" style="font-size:11px;margin-top:3px">${n}</p></div>`).join("")}</div>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:3px">${Array.from({ length: count }, (_, i) => `<div style="aspect-ratio:4/5;background:url(${POST(i + 1)}) center/cover"></div>`).join("")}</div>`;

/* 1 · capa */
const capa = (i, n) => `
<section class="slide">
  <div class="bg-img fade-l" style="right:0;top:0;bottom:0;width:1100px;background-image:url(../renders/painel-carvalho-l.png)"></div>
  <div class="ruler-y"></div>
  <div class="pad" style="padding-left:150px">
    <img src="${LOGO}" alt="" style="height:70px;align-self:flex-start">
    <div class="fill col" style="justify-content:center;gap:40px">
      <span class="kicker">Guia do feed · Instagram</span>
      <h1 class="t-xl" style="font-size:118px;max-width:1000px">Um feed que mostra o que a Kunrath faz de melhor.</h1>
      <p class="lead" style="max-width:820px">Cinco pilares, seis modelos editáveis e um calendário de 30 dias, todos na mesma identidade.</p>
    </div>
    <span class="small">Proposta de ${esc(agencia.nome)}</span>
  </div>
</section>`;

/* 2 · pilares */
const pilares = (i, n) => {
  const itens = [
    ["Projetos entregues", "35%", "A vitrine. Render ou foto real, título curto e os materiais do projeto."],
    ["Do projeto à instalação", "20%", "Mostra o processo: conversa, projeto 3D, fabricação, montagem. Tira o medo de contratar."],
    ["Dicas de marceneiro", "20%", "Conteúdo que se salva e compartilha: medidas, luz, acabamento. Gera autoridade."],
    ["Pessoas e bastidores", "15%", "Equipe, oficina e clientes. É o que o concorrente grande não consegue copiar."],
    ["Orçamento", "10%", "Chamada direta para o WhatsApp ou para o “Monte o seu em 3D”."],
  ];
  return slide(`
    ${head("O sistema", "Cinco pilares dão função a cada post.")}
    <div class="grid fill" style="grid-template-columns:repeat(5,1fr);gap:22px;margin-top:50px">
      ${itens.map(([t, p, d]) => `<div class="card col" style="gap:16px;padding:30px 28px"><p class="t-md amarelo-txt mono" style="font-size:72px">${p}</p><p class="t-sm" style="font-size:34px">${t}</p><p class="small" style="font-size:22px">${d}</p></div>`).join("")}
    </div>
    <p class="small" style="margin-top:20px">Porcentagens são uma proposta de partida sobre os posts do mês, a ajustar com os resultados.</p>
    ${foot(i, n, LABEL)}`);
};

/* 3 · modelos */
const modelos = (i, n) => {
  const m = [
    [1, "Projeto", "Render ou foto integrados ao fundo, título sobre degradê, materiais em pílulas."],
    [2, "Dica", "Grafite, número grande em amarelo, uma ideia por peça. Vira carrossel."],
    [9, "Processo", "Etapas numeradas em cartões. Explica como funciona."],
    [7, "Depoimento", "Aspas amarelas e texto grande. Trocar pelo texto real do cliente."],
    [11, "Bastidor", "Foto real da oficina ou da equipe com degradê embaixo."],
    [3, "Chamada", "Fundo amarelo, uma ação clara. Também vale para a frase da marca."],
  ];
  return slide(`
    ${head("Os seis modelos", "Todo post nasce de um destes modelos.")}
    <div class="grid fill" style="grid-template-columns:repeat(6,1fr);gap:20px;margin-top:40px">
      ${m.map(([k, t, d]) => `<div class="col" style="gap:12px"><div style="aspect-ratio:4/5;border-radius:14px;background:url(${POST(k)}) center/cover;border:1px solid var(--grafite-3)"></div><p class="t-sm" style="font-size:30px">${t}</p><p class="small" style="font-size:19px">${d}</p></div>`).join("")}
    </div>
    ${foot(i, n, LABEL)}`);
};

/* 4 · grid */
const gridSlide = (i, n) => slide(`
  <div class="row fill" style="gap:80px;align-items:center">
    <div class="col" style="flex:1;gap:26px">
      <span class="kicker">O perfil organizado</span>
      <h2 class="t-lg" style="font-size:84px">Doze posts, uma leitura só.</h2>
      <p class="lead">As cores se alternam entre fotos, tipografia e amarelo. A régua na lateral e o “M” no canto assinam todos os posts. Quem abre o perfil entende, em dois segundos, o que a Kunrath faz e como falar com ela.</p>
      <p class="small">Imagens: renders 3D do protótipo do site, como substitutos das fotos reais. Os modelos de depoimento e bastidor estão marcados para troca.</p>
    </div>
    ${phone(profile(9), 560, 880)}
  </div>
  ${foot(i, n, LABEL)}`);

/* 5 · carrossel */
const carrosselSlide = (i, n) => slide(`
  ${head("Carrossel educativo", "Capa com gancho, uma ideia por slide, fim com chamada.", 1400)}
  <div class="row fill" style="gap:18px;margin-top:40px;align-items:center">
    ${[1, 2, 3, 4, 5, 6, 7].map((k) => `<div style="flex:1;aspect-ratio:4/5;border-radius:12px;background:url(${CAR(k)}) center/cover;border:1px solid var(--grafite-3)"></div>`).join("")}
  </div>
  <p class="small" style="margin-top:18px;max-width:1400px">Exemplo: “5 perguntas antes de fechar a sua cozinha”. O mesmo roteiro serve para dormitório, banheiro e painel. Texto escrito para ser salvo e compartilhado.</p>
  ${foot(i, n, LABEL)}`);

/* 6 · stories e destaques */
const storiesSlide = (i, n) => slide(`
  ${head("Stories, destaques e perfil", "O perfil inteiro com a mesma voz.", 1400)}
  <div class="row fill" style="gap:46px;margin-top:40px;align-items:center">
    <div style="flex:none;display:flex;gap:20px;height:650px">
      <img src="../feed/stories/story-01.png" style="height:100%;border-radius:20px;border:1px solid var(--grafite-3)" alt="">
      <img src="../feed/stories/story-02.png" style="height:100%;border-radius:20px;border:1px solid var(--grafite-3)" alt="">
    </div>
    <div class="col" style="flex:1;gap:22px">
      <div class="row" style="gap:16px;flex-wrap:wrap">${destaquesNomes.map((nm, k) => `<div style="text-align:center;width:112px"><img src="${DEST(k + 1, nm)}" style="width:112px;height:112px;border-radius:50%;object-fit:cover;border:2px solid var(--grafite-3)" alt=""><p class="tiny" style="margin-top:6px">${nm}</p></div>`).join("")}</div>
      <div class="card row" style="align-items:center;gap:26px;padding:26px 30px"><img src="${AVATAR}" style="width:130px;height:130px;border-radius:50%" alt=""><div><p style="font:600 28px var(--font-text)">Bio</p><p class="small" style="color:var(--texto)">${bio.linhas.map(esc).join("<br>")}</p></div></div>
      <p class="small">Stories seguem a área segura do Instagram (250 px em cima, 340 px embaixo). Os sete destaques mantêm os nomes que o perfil já tem, com capas no mesmo traço.</p>
    </div>
  </div>
  ${foot(i, n, LABEL)}`);

/* 7 · calendário */
const calendario = (i, n) => {
  const semanas = [
    ["Semana 1", ["Seg · Projeto (cozinha)", "Qua · Dica 01", "Sex · Chamada: Monte em 3D", "Dom · Story: bastidor"]],
    ["Semana 2", ["Seg · Projeto (dormitório)", "Qua · Carrossel 5 perguntas", "Sex · Projeto (painel)", "Dom · Story: enquete"]],
    ["Semana 3", ["Seg · Depoimento real", "Qua · Projeto (banheiro)", "Sex · Processo em 4 passos", "Dom · Story: antes/depois"]],
    ["Semana 4", ["Seg · Projeto (cozinha)", "Qua · Bastidor da oficina", "Sex · Frase da marca", "Dom · Story: pergunta aberta"]],
  ];
  return slide(`
    ${head("Calendário", "30 dias de posts, no ritmo de três por semana.", 1500)}
    <div class="grid fill" style="grid-template-columns:repeat(4,1fr);gap:22px;margin-top:44px">
      ${semanas.map(([s, l]) => `<div class="card col" style="gap:14px;padding:30px 28px"><p class="kicker" style="font-size:16px">${s}</p><ul style="list-style:none;display:grid;gap:12px;font-size:23px;line-height:1.3">${l.map((x) => `<li style="padding-bottom:12px;border-bottom:1px solid var(--grafite-3)">${x}</li>`).join("")}</ul></div>`).join("")}
    </div>
    <p class="small" style="margin-top:20px">Base de 12 posts de feed (inclui 1 carrossel) + stories e reels combinados no pacote. Reels não estão no exemplo para não prometer vídeo sem gravação marcada.</p>
    ${foot(i, n, LABEL)}`);
};

/* 8 · legendas */
const legendas = (i, n) => {
  const l = [
    ["Projeto", "Ilha em nogueira, LED sob o armário e bancada clara. Cada detalhe foi pensado para a rotina de quem cozinha em família.\n\nQuer ver a sua cozinha assim? Chame a gente no WhatsApp ou monte o seu em 3D pelo link da bio.\n\n#moveissobmedida #canoas #cozinhaplanejada"],
    ["Dica", "Meça duas vezes. Projete uma.\n\nParede, janela, ponto de água e de luz mudam o projeto inteiro. Mande fotos e as medidas que a gente confere com você.\n\nSalve para quando for medir o seu ambiente."],
    ["Processo", "Do papel à sua casa em quatro passos: conversa, projeto 3D, fabricação e instalação.\n\nVocê vê o móvel pronto antes de a gente cortar a primeira peça. Chame no WhatsApp e comece pela conversa."],
  ];
  return slide(`
    ${head("Legendas", "Voz direta, útil e com um próximo passo.", 1400)}
    <div class="grid fill" style="grid-template-columns:repeat(3,1fr);gap:24px;margin-top:44px">
      ${l.map(([t, c]) => `<div class="card col" style="gap:14px;padding:32px"><p class="kicker" style="font-size:16px">${t}</p><p style="font:400 23px/1.5 var(--font-text);white-space:pre-line;color:var(--texto)">${esc(c)}</p></div>`).join("")}
    </div>
    <p class="small" style="margin-top:20px">Padrão: gancho na primeira linha, benefício, chamada para ação, até 3 hashtags específicas (cidade e ambiente).</p>
    ${foot(i, n, LABEL)}`);
};

/* 9 · métricas */
const metricas = (i, n) => {
  const k = [
    ["Alcance e salvamentos", "Quantas pessoas veem e quantas guardam o post. Dicas e carrosséis devem liderar aqui."],
    ["Cliques no link da bio", "Passa a existir: hoje o perfil não tem link. Medido por UTM no site novo."],
    ["Conversas no WhatsApp", "A métrica que paga a conta: quantos pedidos de orçamento chegam do Instagram."],
    ["Seguidores de Canoas e região", "Qualidade acima de volume. Dados do Instagram Insights por cidade."],
  ];
  return slide(`
    ${head("O que medir", "Quatro números, revisados todo mês.", 1400)}
    <div class="grid fill" style="grid-template-columns:repeat(2,1fr);gap:24px;margin-top:44px">
      ${k.map(([t, d]) => `<div class="card col" style="gap:12px"><p class="t-md" style="font-size:46px">${t}</p><p class="body" style="font-size:25px">${d}</p></div>`).join("")}
    </div>
    <p class="small" style="margin-top:20px">Metas numéricas só depois do primeiro mês, com a linha de base real da conta. Não prometemos número sem ter medido o ponto de partida.</p>
    ${foot(i, n, LABEL)}`);
};

/* 10 · o que precisamos */
const precisamos = (i, n) => {
  const c = [
    ["Fotos e vídeos reais", "Projetos entregues, de preferência com o cliente autorizando a imagem. Substituem os renders."],
    ["Depoimentos", "Dois ou três clientes dispostos a gravar ou escrever. Com autorização por escrito."],
    ["Acessos", "Instagram em Meta Business, conta de anúncios e Perfil da Empresa no Google. A agência entra como parceira, sem senha pessoal."],
    ["Um responsável", "Alguém na Kunrath que aprove os posts em até 48 horas e responda o WhatsApp rápido."],
  ];
  return slide(`
    ${head("Para começar", "O que a gente precisa de vocês.", 1400)}
    <div class="grid fill" style="grid-template-columns:repeat(2,1fr);gap:24px;margin-top:44px">
      ${c.map(([t, d], k) => `<div class="card row" style="gap:26px;align-items:flex-start"><span class="t-md amarelo-txt mono" style="font-size:60px">${String(k + 1).padStart(2, "0")}</span><div><p class="t-sm" style="font-size:36px">${t}</p><p class="body" style="font-size:24px;margin-top:10px">${d}</p></div></div>`).join("")}
    </div>
    ${foot(i, n, LABEL)}`);
};

export const feedGuide = () => page("Guia do feed · Móveis Kunrath", number([capa, pilares, modelos, gridSlide, carrosselSlide, storiesSlide, calendario, legendas, metricas, precisamos]));
