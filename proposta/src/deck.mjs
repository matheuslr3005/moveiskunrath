import { agencia, COLETA, colisaoDeNome, concorrentes, fontes, kunrath, mencoes, ratio } from "./data.mjs";
import { compact, esc, foot, LOGO, num, number, page, SYMBOL } from "./lib.mjs";

const LABEL = "Proposta · Presença digital";
const K = kunrath.instagram;

const yesno = (value, yes = "Sim", no = "Não") =>
  value === null ? `<span class="mid">Não conferido</span>` : value ? `<span class="ok">● ${yes}</span>` : `<span class="no">● ${no}</span>`;

/* 1 · capa */
const capa = (i, n) => `
<section class="slide">
  <div class="bg-img fade-l" style="right:0;top:0;bottom:0;width:1250px;background-image:url(../renders/cozinha-nogueira-l.png)"></div>
  <div class="ruler-y"></div>
  <div class="pad" style="padding-left:150px">
    <img src="${LOGO}" alt="Móveis Kunrath" style="height:74px;align-self:flex-start">
    <div class="fill col" style="justify-content:center;gap:44px">
      <span class="kicker">Proposta · Presença digital</span>
      <h1 class="t-xl" style="max-width:1000px;font-size:112px">O móvel é sob medida. A presença digital também deveria ser.</h1>
      <p class="lead" style="max-width:840px">Diagnóstico da região de Canoas, nova identidade visual, feed organizado e plano de 90 dias.</p>
    </div>
    <div class="row" style="justify-content:space-between;align-items:flex-end">
      <span class="small">Preparado por <b style="color:var(--texto)">${esc(agencia.nome)}</b><br>Dezembro de 2026</span>
    </div>
  </div>
</section>`;

/* 2 · onde vocês estão */
const ondeEstao = (i, n) => `
<section class="slide">
  <div class="ruler-y"></div>
  <div class="pad" style="padding-left:150px">
    <span class="kicker">Onde vocês estão hoje</span>
    <h2 class="t-lg" style="margin:34px 0 0;max-width:1600px">12 anos de mercado. Uma presença digital que ainda não mostra isso.</h2>
    <div class="row fill" style="margin-top:34px;gap:44px">
      <div class="col" style="flex:1.05;gap:16px">
        <div class="card" style="padding:22px 30px">
          <p class="kicker" style="font-size:16px">Instagram ${K.handle}</p>
          <p class="t-md mono" style="margin:8px 0 2px">${num(K.seguidores)} <span class="small" style="font-size:24px">seguidores</span></p>
          <p class="body" style="font-size:21px;line-height:1.4">${num(K.posts)} posts · segue ${num(K.seguindo)} perfis (mais do que os que seguem a Kunrath) · categoria “${esc(K.categoria)}” · <b>sem link na bio</b>; o telefone aparece como texto, sem botão de WhatsApp.</p>
        </div>
        <div class="card">
          <p class="kicker" style="font-size:16px">Site</p>
          <p class="body" style="margin-top:10px;font-size:21px;line-height:1.4">Endereço gratuito do Wix (<b>${esc(kunrath.site.url)}</b>) com a faixa “Este site foi criado no Wix”; uma foto e três categorias; <b>sem WhatsApp, sem link para o Instagram</b>, e-mail Hotmail e sem descrição para o Google.</p>
        </div>
        <div class="card">
          <p class="kicker" style="font-size:16px">Em volta</p>
          <p class="body" style="margin-top:10px;font-size:21px;line-height:1.4">Facebook: existe. Ficha no Google: <b>a conferir</b>. Há outra “Kunrath” em Dois Irmãos/RS (kunrathmoveis.com.br): risco de confusão nas buscas.</p>
        </div>
      </div>
      <div style="flex:0.95;position:relative">
        <img src="../dados/prints/kunrath-atual.png" alt="Site atual" style="position:absolute;left:0;top:0;width:700px;border-radius:14px;border:1px solid var(--grafite-3);box-shadow:0 30px 80px -30px #000">
        <img src="../dados/prints/kunrath-atual-mobile.png" alt="Site atual no celular" style="position:absolute;left:470px;top:230px;width:220px;border-radius:30px;border:6px solid #0b0c0e;box-shadow:0 30px 80px -20px #000">
        <span class="pill" style="position:absolute;left:0;top:490px;font-size:15px">Site atual, desktop e celular · print de ${COLETA}</span>
      </div>
    </div>
    ${foot(i, n, LABEL)}
  </div>
</section>`;

/* 3 · mapa e concorrentes */
const mapa = (i, n) => {
  const nodes = [
    { x: 350, y: 350, c: "#f7cd48", r: 17, t: "Kunrath · Canoas", tx: 28, ty: 5, strong: true },
    { x: 300, y: 308, c: "#fff", r: 9, t: "Tradição", tx: -16, ty: -18, anchor: "end" },
    { x: 392, y: 396, c: "#fff", r: 9, t: "Bartzen (Centro)", tx: 16, ty: 30 },
    { x: 500, y: 262, c: "#fff", r: 9, t: "Innovazione", tx: 14, ty: -14 },
    { x: 548, y: 318, c: "#fff", r: 9, t: "Mackias", tx: 14, ty: 8 },
  ];
  const svgNodes = nodes
    .map(
      (d) =>
        `<circle cx="${d.x}" cy="${d.y}" r="${d.r}" fill="${d.c}"/><text x="${d.x + d.tx}" y="${d.y + d.ty}" fill="${d.strong ? "#f7cd48" : "#f1ede4"}" font-size="${d.strong ? 22 : 19}" font-weight="${d.strong ? 700 : 500}" font-family="Inter" ${d.anchor ? `text-anchor="${d.anchor}"` : ""}>${d.t}</text>`,
    )
    .join("");
  return `
<section class="slide">
  <div class="ruler-y"></div>
  <div class="pad" style="padding-left:150px">
    <span class="kicker">O mercado em volta</span>
    <h2 class="t-lg" style="margin:34px 0 0;max-width:1300px">Quatro concorrentes diretos num raio de 20 km de Canoas.</h2>
    <div class="row fill" style="margin-top:46px;gap:60px">
      <div style="flex:0 0 700px;position:relative">
        <svg viewBox="0 0 700 700" width="700" height="700">
          <circle cx="350" cy="350" r="330" fill="none" stroke="#2a2e34" stroke-width="2" stroke-dasharray="6 10"/>
          <circle cx="350" cy="350" r="165" fill="none" stroke="#2a2e34" stroke-width="2" stroke-dasharray="6 10"/>
          <text x="350" y="26" text-anchor="middle" fill="#a59d90" font-size="18" font-family="Inter" letter-spacing="3">20 KM</text>
          <text x="350" y="196" text-anchor="middle" fill="#a59d90" font-size="18" font-family="Inter" letter-spacing="3">10 KM</text>
          ${svgNodes}
        </svg>
        <p class="tiny" style="position:absolute;bottom:-10px;left:0">Esquema ilustrativo, sem escala. Cachoeirinha fica ao leste de Canoas.</p>
      </div>
      <div class="col" style="flex:1;gap:18px">
        ${concorrentes
          .map(
            (c) => `<div class="card" style="padding:24px 30px;display:flex;justify-content:space-between;align-items:center;gap:20px">
              <div><p class="t-sm" style="font-size:34px">${esc(c.nome)}</p><p class="small" style="margin-top:6px">${esc(c.cidade)} · ${esc(c.tempo)}</p></div>
              <div style="text-align:right"><p class="t-sm mono amarelo-txt" style="font-size:36px">${c.ig.aprox ? "~" : ""}${compact(c.ig.seguidores)}</p><p class="tiny">seguidores</p></div>
            </div>`,
          )
          .join("")}
        <p class="small" style="margin-top:6px"><b style="color:var(--texto)">Critério:</b> fabrica ou vende móveis planejados/sob medida, fica a até 20 km de Canoas e tem <b style="color:var(--texto)">site e Instagram</b>. Quem ficou de fora, e por quê, está no anexo.</p>
      </div>
    </div>
    ${foot(i, n, LABEL)}
  </div>
</section>`;
};

/* 4 · números lado a lado */
const numeros = (i, n) => {
  const max = 12000;
  const rows = [
    { nome: "Móveis Kunrath", me: true, seg: K.seguidores, seguindo: K.seguindo, posts: K.posts, site: kunrath.site.plataforma, wa: false, an: false, tempo: "12 anos" },
    ...concorrentes.map((c) => ({ nome: c.nome.replace(" (Grupo K1)", ""), seg: c.ig.seguidores, seguindo: c.ig.seguindo, posts: c.ig.posts, aprox: c.ig.aprox, site: c.site.stack, wa: c.site.whatsapp, an: c.site.analytics, tempo: c.tempo.replace(" (declarado)", "") })),
  ];
  const body = rows
    .map(
      (r) => `<tr class="${r.me ? "me" : ""}">
      <td style="width:330px"><b style="font-weight:600;color:${r.me ? "var(--amarelo)" : "var(--texto)"}">${esc(r.nome)}</b></td>
      <td style="width:520px"><div style="display:flex;align-items:center;gap:16px"><div class="bar ${r.me ? "me" : ""}" style="flex:1"><i style="width:${Math.max(3, (r.seg / max) * 100)}%"></i></div><b class="mono" style="width:110px;font-weight:600">${r.aprox ? "~" : ""}${num(r.seg)}</b></div></td>
      <td class="mono">${num(r.posts)}</td>
      <td class="mono">${num(r.seguindo)}</td>
      <td>${esc(r.site)}</td>
      <td>${r.wa === null ? yesno(null) : yesno(r.wa)}</td>
      <td>${r.an === null ? yesno(null) : yesno(r.an)}</td>
    </tr>`,
    )
    .join("");
  return `
<section class="slide">
  <div class="ruler-y"></div>
  <div class="pad" style="padding-left:150px">
    <span class="kicker">Números lado a lado</span>
    <h2 class="t-lg" style="margin:34px 0 0;max-width:1500px">A Kunrath tem entre ${ratio(K.seguidores, 12000)}% e ${ratio(K.seguidores, 4367)}% do alcance de quem disputa o mesmo cliente.</h2>
    <div class="fill" style="margin-top:46px">
      <table class="cmp"><thead><tr><th>Empresa</th><th>Seguidores no Instagram</th><th>Posts</th><th>Segue</th><th>Site</th><th>WhatsApp no site</th><th>Google Analytics</th></tr></thead><tbody>${body}</tbody></table>
      <p class="small" style="margin-top:26px;max-width:1500px">Alcance não é qualidade de trabalho: a Kunrath tem 12 anos de móveis entregues. Mas é o primeiro filtro de quem pesquisa. A Kunrath é <b style="color:var(--texto)">a única que segue mais perfis do que tem de seguidores</b> e a única, entre os sites no ar, sem botão de WhatsApp. Números de seguidores vêm de resumos públicos de busca e podem estar defasados (${COLETA}).</p>
    </div>
    ${foot(i, n, LABEL)}
  </div>
</section>`;
};

/* 5 · concorrente por concorrente */
const porConcorrente = (i, n) => `
<section class="slide">
  <div class="ruler-y"></div>
  <div class="pad" style="padding-left:150px">
    <span class="kicker">Concorrente por concorrente</span>
    <h2 class="t-lg" style="margin:34px 0 0;max-width:1500px">O que cada um faz bem, e onde deixa espaço.</h2>
    <div class="grid fill" style="grid-template-columns:repeat(4,1fr);gap:24px;margin-top:44px">
      ${concorrentes
        .map(
          (c) => `<div class="card col" style="padding:0;overflow:hidden">
          <div style="height:210px;background:url(../dados/prints/${c.print}) top/cover;border-bottom:1px solid var(--grafite-3)"></div>
          <div class="col" style="padding:26px 28px;gap:14px;flex:1">
            <p class="t-sm" style="font-size:30px">${esc(c.nome)}</p>
            <p class="tiny" style="margin-top:-6px">${esc(c.site.url)}</p>
            <p class="small"><b style="color:#8fd694">Faz bem.</b> ${esc(c.forte)}</p>
            <p class="small"><b style="color:var(--amarelo)">Brecha.</b> ${esc(c.brecha)}</p>
          </div>
        </div>`,
        )
        .join("")}
    </div>
    ${foot(i, n, LABEL)}
  </div>
</section>`;

/* 6 · a brecha */
const brecha = (i, n) => {
  const itens = [
    ["Experiência", "Nos sites analisados a navegação é de catálogo: fotos e um botão de orçamento. Não encontramos nenhum em que o cliente monte ou veja o móvel antes de pedir.", "Monte o seu em 3D (protótipo pronto)"],
    ["História e proximidade", "Só a Mackias conta quem faz o móvel. A Tradição comunica preço e oferta, a Innovazione fala de qualidade em geral. A Kunrath tem 12 anos de móveis entregues e uma frase própria.", "“Não é sobre fazer projetos. É sobre realizar sonhos.”"],
    ["Medição", "Só Tradição e Innovazione medem o site com Google Analytics, e só a Tradição tem Pixel para remarketing. Quem mede aprende; quem não mede adivinha.", "Analytics + Pixel + metas desde o dia 1"],
    ["Busca local", "Só a Tradição tem páginas por ambiente com “em Canoas” no endereço. Quem pesquisa “cozinha planejada Canoas” cai nelas.", "Páginas por ambiente e por cidade"],
  ];
  return `
<section class="slide light">
  <div class="ruler-y"></div>
  <div class="pad" style="padding-left:150px">
    <span class="kicker">A brecha aberta</span>
    <h2 class="t-lg" style="margin:34px 0 0;max-width:1500px">Há espaço: experiência, história e medição.</h2>
    <div class="grid fill" style="grid-template-columns:repeat(2,1fr);gap:26px;margin-top:46px">
      ${itens
        .map(
          ([t, d, s]) => `<div class="card col" style="gap:14px"><p class="t-md" style="font-size:46px">${t}</p><p class="body" style="font-size:25px">${d}</p><p class="pill" style="margin-top:auto;align-self:flex-start;font-size:16px;background:var(--grafite);color:var(--amarelo);border-color:var(--grafite)">${esc(s)}</p></div>`,
        )
        .join("")}
    </div>
    ${foot(i, n, LABEL)}
  </div>
</section>`;
};

/* 7 · o que isso custa */
const custo = (i, n) => `
<section class="slide">
  <div class="ruler-y"></div>
  <div class="pad" style="padding-left:150px">
    <span class="kicker">O que isso custa</span>
    <h2 class="t-lg" style="margin:34px 0 0;max-width:1500px">A conta quem faz são vocês. Vamos montá-la juntos.</h2>
    <div class="row fill" style="margin-top:50px;gap:56px">
      <div class="col" style="flex:1;gap:26px">
        <p class="lead">Não vamos chutar número. O que os dados mostram:</p>
        <p class="body">• Dos 3 concorrentes com site no ar, <b>os 3 têm WhatsApp</b> no site. A Kunrath não tem.</p>
        <p class="body">• A Kunrath tem <b>10% a 29%</b> do alcance de quem disputa o mesmo cliente.</p>
        <p class="body">• A Tradição está no <b>mesmo bairro</b> (Niterói, segundo os endereços divulgados) e anuncia preço de casa completa.</p>
        <p class="body">• Nada disso diz que o trabalho é pior. Diz que <b>quem pesquisa não chega a conhecê-lo</b>.</p>
      </div>
      <div class="card col" style="flex:1.05;gap:20px;padding:42px 46px">
        <p class="kicker" style="font-size:17px">Para fechar a conta, precisamos de vocês</p>
        <ol class="body" style="padding-left:30px;display:grid;gap:10px;color:var(--texto);font-weight:400">
          <li>Como o cliente encontra a Kunrath hoje?</li>
          <li>Quantos projetos novos por mês vocês querem?</li>
          <li>Quanto vale, em média, um projeto fechado?</li>
          <li>Quem responde o WhatsApp, e em quanto tempo?</li>
          <li>O que já tentaram em marketing?</li>
        </ol>
        <div class="hair" style="margin:8px 0"></div>
        <p class="body" style="font-size:25px">Se um projeto médio vale <b class="amarelo-txt">R$ ______</b> e o investimento é <b class="amarelo-txt">R$ ______</b> por mês, bastam <b class="amarelo-txt">___</b> projetos a mais por trimestre para ele se pagar.</p>
      </div>
    </div>
    ${foot(i, n, LABEL)}
  </div>
</section>`;

/* 8 · onde dá para chegar */
const chegar = (i, n) => {
  const pilares = [
    ["01", "Identidade forte", "Logo e sistema visual que funcionam do avatar à fachada, com a mesma assinatura em tudo.", "Brand book · logos · templates"],
    ["02", "Site que gera contato", "Domínio próprio, rápido no celular, WhatsApp em todo lugar e o móvel que o cliente monta em 3D.", "Site novo · Google Meu Negócio"],
    ["03", "Instagram que vende", "Feed organizado por pilares, com projetos entregues, processo, dicas e bastidores da família.", "12 posts · destaques · calendário"],
    ["04", "Anúncios locais", "Campanhas para quem procura móvel sob medida em Canoas e região, com medição de ponta a ponta.", "Meta + Google · relatório"],
  ];
  return `
<section class="slide">
  <div class="bg-img fade-b" style="left:0;right:0;top:0;height:560px;opacity:.55;background-image:url(../renders/painel-carvalho-l.png)"></div>
  <div class="ruler-y"></div>
  <div class="pad" style="padding-left:150px">
    <span class="kicker">Onde dá para chegar</span>
    <h2 class="t-lg" style="margin:34px 0 0;max-width:1400px">Quatro frentes que se reforçam.</h2>
    <div class="grid fill" style="grid-template-columns:repeat(4,1fr);gap:24px;margin-top:300px">
      ${pilares
        .map(
          ([a, t, d, e]) => `<div class="card col" style="gap:14px;padding:32px 30px"><p class="t-md amarelo-txt mono" style="font-size:54px">${a}</p><p class="t-sm" style="font-size:36px">${t}</p><p class="small" style="font-size:22px">${d}</p><p class="tiny" style="margin-top:auto;letter-spacing:.14em;text-transform:uppercase;color:var(--amarelo)">${e}</p></div>`,
        )
        .join("")}
    </div>
    ${foot(i, n, LABEL)}
  </div>
</section>`;
};

/* 9 · identidade */
const identidade = (i, n) => `
<section class="slide">
  <div class="ruler-y"></div>
  <div class="pad" style="padding-left:150px">
    <span class="kicker">Nova identidade · “A luz na fresta”</span>
    <div class="row fill" style="margin-top:34px;gap:60px;align-items:stretch">
      <div class="col" style="flex:1.1;gap:30px">
        <h2 class="t-lg" style="max-width:900px">O que já é de vocês, só que com sistema.</h2>
        <p class="lead" style="max-width:880px">Mantivemos o <b>amarelo</b>, o <b>grafite</b> e o <b>M</b> que o cliente já reconhece. O “M” agora é feito de duas portas, e a fresta de luz entre elas vira a assinatura: o momento em que a porta se abre e o sonho aparece.</p>
        <div class="row" style="gap:14px;margin-top:6px">
          ${["#15171a", "#f7cd48", "#ffffff", "#f5f2eb", "#b88a56", "#5a3e2b"].map((c) => `<div style="width:92px;height:92px;border-radius:18px;background:${c};border:1px solid var(--grafite-3)"></div>`).join("")}
        </div>
        <p class="small" style="margin-top:4px">Grafite · Amarelo luz · Branco · Papel · Carvalho · Nogueira · Tipografia: Space Grotesk + Inter (livres)</p>
      </div>
      <div class="col" style="flex:1;gap:22px;position:relative">
        <div class="card col" style="flex:1;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 40%,#23272d,#15171a)"><img src="../identidade/logos/kunrath-principal-negativa.svg" style="width:560px" alt=""></div>
        <div class="row" style="gap:22px;height:250px">
          <div class="card" style="flex:1;background:var(--amarelo);display:flex;align-items:center;justify-content:center"><img src="../identidade/logos/kunrath-principal-positiva.svg" style="width:260px" alt=""></div>
          <div class="card" style="flex:1;display:flex;align-items:center;justify-content:center;gap:22px;background:var(--papel)"><img src="../identidade/logos/kunrath-avatar-instagram.svg" style="height:150px" alt=""><img src="../identidade/logos/kunrath-simbolo-positiva.svg" style="height:90px" alt=""></div>
        </div>
      </div>
    </div>
    ${foot(i, n, LABEL)}
  </div>
</section>`;

/* 10 · feed */
const feed = (i, n) => {
  const posts = ["01", "02", "03", "04", "05", "06", "07", "08", "09"].map((id) => `<div style="aspect-ratio:3/4;background:url(../feed/posts/post-${id}.png) center/cover"></div>`).join("");
  return `
<section class="slide">
  <div class="ruler-y"></div>
  <div class="pad" style="padding-left:150px">
    <span class="kicker">Feed organizado</span>
    <div class="row fill" style="margin-top:30px;gap:80px;align-items:center">
      <div class="col" style="flex:1;gap:28px">
        <h2 class="t-lg">Cada post com função, todos com a mesma assinatura.</h2>
        <p class="lead">Cinco pilares (projetos entregues, do projeto à instalação, dicas, pessoas e bastidores, orçamento) e seis modelos editáveis. O perfil deixa de ser um álbum e vira uma vitrine que explica por que chamar a Kunrath.</p>
        <p class="small">Imagens: renders 3D ilustrativos do site novo, no lugar das fotos reais. Posts de depoimento e de bastidores aparecem como layout, para serem preenchidos com material real.</p>
      </div>
      <div style="flex:0 0 560px;height:830px;border-radius:64px;background:#0b0c0e;border:8px solid #2a2e34;padding:30px 22px;overflow:hidden;box-shadow:0 50px 90px -30px #000">
        <div class="row" style="align-items:center;gap:16px;margin-bottom:14px"><img src="../identidade/logos/kunrath-avatar-instagram.svg" style="height:84px" alt=""><div><p style="font:600 22px var(--font-text)">moveiskunrath</p><p class="tiny">Móveis sob medida · Canoas/RS</p></div></div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:3px">${posts}</div>
      </div>
    </div>
    ${foot(i, n, LABEL)}
  </div>
</section>`;
};

/* 11 · protótipo */
const prototipo = (i, n) => `
<section class="slide">
  <div class="ruler-y"></div>
  <div class="pad" style="padding-left:150px">
    <span class="kicker">Prova de conceito · site novo</span>
    <div class="row fill" style="margin-top:34px;gap:60px">
      <div class="col" style="flex:0.9;gap:26px">
        <h2 class="t-lg">Já existe um protótipo no ar.</h2>
        <p class="lead">O cliente abre portas e gavetas, troca o acabamento, liga o LED e manda o móvel que montou direto para o WhatsApp, com um link que reproduz o projeto.</p>
        <div class="row" style="align-items:center;gap:26px;margin-top:6px"><img src="../identidade/qr-site.svg" style="width:170px;border-radius:14px;background:#fff;padding:10px" alt="QR"><p class="small">matheuslr3005.github.io/<br>moveiskunrath<br><span class="tiny">Protótipo de demonstração: textos e projetos são de exemplo.</span></p></div>
        <p class="tiny">Cases e resultados reais da ${esc(agencia.nome)}: incluir neste espaço (não inventamos resultados).</p>
      </div>
      <div style="flex:1.1;position:relative">
        <img src="../dados/prints/novo-montar.png" alt="" style="position:absolute;left:0;top:0;width:900px;border-radius:14px;border:1px solid var(--grafite-3);box-shadow:0 30px 80px -30px #000">
        <img src="../dados/prints/novo-home-mobile.png" alt="" style="position:absolute;left:690px;top:330px;width:250px;border-radius:30px;border:6px solid #0b0c0e;box-shadow:0 30px 80px -20px #000">
      </div>
    </div>
    ${foot(i, n, LABEL)}
  </div>
</section>`;

/* 12 · plano */
const plano = (i, n) => {
  const meses = [
    ["Mês 1", "Fundação", ["Aprovar a identidade e os templates", "Perfil do Instagram: categoria, bio, link e destaques", "Google Meu Negócio completo", "Site novo no ar com domínio próprio", "Analytics + Pixel + meta de WhatsApp", "Primeira diária de gravação"]],
    ["Mês 2", "Ritmo", ["Feed rodando nos 5 pilares", "Reels semanais", "Primeira campanha local (orçamento no WhatsApp)", "Roteiro de atendimento e prazo de resposta", "Coleta de depoimentos reais dos clientes"]],
    ["Mês 3", "Otimização", ["Relatório dos 90 dias", "Ajuste de anúncios e públicos", "Páginas por ambiente e por cidade", "Remarketing para quem visitou o site", "Planejamento dos 90 dias seguintes"]],
  ];
  return `
<section class="slide light">
  <div class="ruler-y"></div>
  <div class="pad" style="padding-left:150px">
    <span class="kicker">Plano de ação</span>
    <h2 class="t-lg" style="margin:34px 0 0;max-width:1500px">90 dias, três etapas, entregas que dá para ver.</h2>
    <div class="grid fill" style="grid-template-columns:repeat(3,1fr);gap:26px;margin-top:46px">
      ${meses
        .map(
          ([m, t, l]) => `<div class="card col" style="gap:14px"><p class="kicker" style="font-size:17px">${m}</p><p class="t-md">${t}</p><ul class="body" style="padding-left:26px;display:grid;gap:8px;font-size:24px;color:var(--grafite);font-weight:400">${l.map((x) => `<li>${x}</li>`).join("")}</ul></div>`,
        )
        .join("")}
    </div>
    <p class="small" style="margin-top:22px">Metas (projetos por mês, custo por orçamento) são definidas com vocês na reunião de início. Primeira entrega visível em até 2 semanas.</p>
    ${foot(i, n, LABEL)}
  </div>
</section>`;
};

/* 13 · investimento */
const investimento = (i, n) => {
  const pacotes = [
    { nome: "Essencial", sub: "Presença organizada", setup: ["Ajuste do logo, paleta, avatar e 7 capas de destaques", "Google Meu Negócio otimizado", "Página única no ar (WhatsApp, domínio próprio)"], mes: ["8 posts de feed/carrossel", "Stories semanais e 1 reel", "Relatório mensal"] },
    { nome: "Recomendado", sub: "Presença que gera orçamento", destaque: true, setup: ["Brand book completo + 6 templates editáveis", "Site completo: início, ambientes, projetos, contato", "Analytics, Pixel e metas de WhatsApp"], mes: ["12 posts + 4 reels e stories diários", "Gestão de tráfego (1 campanha local)", "Gravação a cada 2 meses", "Relatório mensal e reunião"] },
    { nome: "Completo", sub: "Domina a região", setup: ["Tudo do Recomendado", "Aplicações: cartão, adesivo de veículo, fachada, uniforme", "Site com experiência 3D “Monte o seu”"], mes: ["16 posts + 6 reels e stories diários", "1 diária de gravação por mês", "Tráfego com 2 campanhas (Meta + Google)", "Relatório quinzenal e reunião"] },
  ];
  return `
<section class="slide">
  <div class="ruler-y"></div>
  <div class="pad" style="padding-left:150px">
    <span class="kicker">Investimento</span>
    <h2 class="t-lg" style="margin:30px 0 0;max-width:1500px">Três caminhos. Escopo escrito, sem surpresa.</h2>
    <div class="grid fill" style="grid-template-columns:repeat(3,1fr);gap:24px;margin-top:38px">
      ${pacotes
        .map(
          (p) => `<div class="card col" style="gap:12px;padding:30px 32px;${p.destaque ? "border-color:var(--amarelo);background:linear-gradient(180deg,#25220f,#1d2024 40%)" : ""}">
          <div class="row" style="justify-content:space-between;align-items:center"><p class="t-md" style="font-size:44px">${p.nome}</p>${p.destaque ? `<span class="pill fill-amarelo" style="font-size:14px;padding:8px 16px">Recomendado</span>` : ""}</div>
          <p class="small" style="margin-top:-4px">${p.sub}</p>
          <p class="kicker" style="font-size:14px;margin-top:8px">Setup (pagamento único)</p>
          <ul class="small" style="padding-left:22px;display:grid;gap:4px;color:var(--texto)">${p.setup.map((x) => `<li>${x}</li>`).join("")}</ul>
          <p class="mono" style="font:600 30px var(--font-display);color:var(--amarelo)">R$ ________</p>
          <p class="kicker" style="font-size:14px">Recorrente (mensal)</p>
          <ul class="small" style="padding-left:22px;display:grid;gap:4px;color:var(--texto)">${p.mes.map((x) => `<li>${x}</li>`).join("")}</ul>
          <p class="mono" style="font:600 30px var(--font-display);color:var(--amarelo);margin-top:auto">R$ ________ /mês</p>
        </div>`,
        )
        .join("")}
    </div>
    <p class="tiny" style="margin-top:16px">Verba de anúncios paga direto às plataformas (fora do valor mensal) · fidelidade mínima de 3 meses na parte recorrente · 2 rodadas de ajuste por entrega · contas de anúncio e acessos são do cliente.</p>
    ${foot(i, n, LABEL)}
  </div>
</section>`;
};

/* 14 · próximo passo */
const proximo = (i, n) => `
<section class="slide amarelo">
  <div class="ruler-y"></div>
  <div class="pad" style="padding-left:150px">
    <img src="../identidade/logos/kunrath-principal-positiva.svg" alt="" style="height:60px;align-self:flex-start">
    <div class="fill col" style="justify-content:center;gap:40px">
      <span class="kicker" style="color:#4a4326">Próximo passo</span>
      <h2 class="t-xl" style="max-width:1300px;font-size:112px">Abrir a porta: escolher o pacote e marcar o início.</h2>
      <p class="lead" style="max-width:1000px;color:#2b2813">Uma conversa de 30 minutos para ajustar escopo, definir as metas e fechar a data de começo. Com contrato assinado e primeiro pagamento, a primeira entrega visível sai em até 2 semanas.</p>
    </div>
    <div class="row" style="justify-content:space-between;align-items:flex-end;font:500 24px var(--font-text);color:#2b2813">
      <span>Proposta válida até <b>[data]</b></span>
      <span>${esc(agencia.nome)} · ${esc(agencia.responsavel)} · ${esc(agencia.contato)}</span>
    </div>
  </div>
</section>`;

/* anexo · método e fontes */
const anexo = (i, n) => `
<section class="slide">
  <div class="ruler-y"></div>
  <div class="pad" style="padding-left:150px">
    <span class="kicker">Anexo · método e fontes</span>
    <h2 class="t-md" style="margin:28px 0 0">Como chegamos nesses números, e o que ainda falta conferir.</h2>
    <div class="row fill" style="margin-top:36px;gap:52px">
      <div class="col" style="flex:1;gap:16px">
        ${fontes.map(([t, d]) => `<p class="small"><b style="color:var(--texto)">${esc(t)}.</b> ${esc(d)}</p>`).join("")}
      </div>
      <div class="col" style="flex:1;gap:14px">
        <p class="kicker" style="font-size:15px">Considerados e deixados de fora</p>
        ${mencoes.map((m) => `<p class="small"><b style="color:var(--texto)">${esc(m.nome)}.</b> ${esc(m.motivo)}</p>`).join("")}
      </div>
    </div>
    ${foot(i, n, `Dados coletados em ${COLETA}`)}
  </div>
</section>`;

export const deck = () => page("Proposta Kunrath · Presença digital", number([capa, ondeEstao, mapa, numeros, porConcorrente, brecha, custo, chegar, identidade, feed, prototipo, plano, investimento, proximo, anexo]), ".t-lg{font-size:76px}");
