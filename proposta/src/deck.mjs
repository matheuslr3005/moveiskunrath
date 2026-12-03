import { agencia, COLETA, concorrentes, fontes, kunrath, mencoes, ratio } from "./data.mjs";
import { compact, esc, foot, LOGO, num, number, page, SYMBOL } from "./lib.mjs";

const LABEL = "Proposta · Presença digital";
const K = kunrath.instagram;

const yesno = (value, yes = "Sim", no = "Não") =>
  value === null ? `<span class="mid">Não conferido</span>` : value ? `<span class="ok">● ${yes}</span>` : `<span class="no">● ${no}</span>`;

/* 1 · capa */
const capa = (i, n) => `
<section class="slide">
  <div class="bg-img fade-l" style="right:0;top:0;bottom:0;width:820px;background-image:url(../renders/cozinha-nogueira-l.png);background-position:70% 50%"></div>
  <div class="ruler-y"></div>
  <div class="pad" style="padding-left:150px">
    <img src="${LOGO}" alt="Móveis Kunrath" style="height:74px;align-self:flex-start">
    <div class="fill col" style="justify-content:center;gap:40px">
      <span class="kicker">Proposta · Presença digital</span>
      <h1 class="t-xl" style="max-width:820px;font-size:96px">O móvel é sob medida. A presença digital também deveria ser.</h1>
      <p class="lead" style="max-width:700px">Diagnóstico de Canoas e região, nova identidade, feed organizado e plano de 90 dias.</p>
    </div>
    <span class="small">Preparado por <b style="color:var(--texto)">${esc(agencia.nome)}</b> · Dezembro de 2026</span>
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
        <img src="../dados/prints/kunrath-atual-mobile.png" alt="Site atual no celular" style="position:absolute;left:480px;top:210px;width:190px;border-radius:30px;border:6px solid #0b0c0e;box-shadow:0 30px 80px -20px #000">
        <span class="pill" style="position:absolute;left:0;top:490px;font-size:15px">Site atual · print de ${COLETA}</span>
      </div>
    </div>
    ${foot(i, n, LABEL)}
  </div>
</section>`;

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
    <h2 class="t-lg" style="margin:34px 0 0;max-width:1500px">A Kunrath tem de ${ratio(K.seguidores, 12000)}% a ${ratio(K.seguidores, 4367)}% do alcance dos 4 concorrentes diretos de Canoas e região.</h2>
    <div class="fill" style="margin-top:46px">
      <table class="cmp"><thead><tr><th>Empresa</th><th>Seguidores no Instagram</th><th>Posts</th><th>Segue</th><th>Site</th><th>WhatsApp no site</th><th>Google Analytics</th></tr></thead><tbody>${body}</tbody></table>
      <p class="small" style="margin-top:26px;max-width:1500px">Alcance não é qualidade de trabalho, mas é o primeiro filtro de quem pesquisa. A Kunrath é <b style="color:var(--texto)">a única que segue mais perfis do que tem de seguidores</b>. Seguidores: resumos públicos de busca, podem estar defasados (${COLETA}).</p>
    </div>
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


/* 4 · brecha + conta (junta "brecha" e "o que isso custa") */
const brechaConta = (i, n) => `
<section class="slide">
  <div class="ruler-y"></div>
  <div class="pad" style="padding-left:150px">
    <span class="kicker">Onde há espaço</span>
    <h2 class="t-lg" style="margin:30px 0 0;max-width:1600px">Os concorrentes vendem catálogo e preço. Ninguém vende experiência.</h2>
    <div class="row fill" style="margin-top:44px;gap:44px">
      <div class="col" style="flex:1.1;gap:18px">
        ${[
          ["Experiência", "Nos sites analisados o cliente vê fotos e pede orçamento. Não achamos nenhum em que ele monte o móvel antes."],
          ["Medição", "Só Tradição e Innovazione têm Google Analytics; só a Tradição tem Pixel para remarketing."],
          ["Contato", "Os 3 sites no ar têm WhatsApp. O da Kunrath não tem."],
          ["Busca local", "Só a Tradição tem páginas por ambiente “em Canoas”."],
        ]
          .map(([t, d]) => `<div class="card" style="padding:22px 30px"><p class="t-sm" style="font-size:32px">${t}</p><p class="body" style="font-size:23px;margin-top:6px;line-height:1.4">${d}</p></div>`)
          .join("")}
      </div>
      <div class="card col" style="flex:1;gap:18px;padding:38px 42px">
        <p class="kicker" style="font-size:17px">Para fechar a conta, precisamos de vocês</p>
        <ol class="body" style="padding-left:30px;display:grid;gap:10px;color:var(--texto);font-weight:400;font-size:25px">
          <li>Como o cliente encontra a Kunrath hoje?</li>
          <li>Quantos projetos novos por mês vocês querem?</li>
          <li>Quanto vale, em média, um projeto fechado?</li>
          <li>Quem responde o WhatsApp, e em quanto tempo?</li>
        </ol>
        <div class="hair" style="margin:6px 0"></div>
        <p class="body" style="font-size:24px">Se um projeto vale <b class="amarelo-txt">R$ ______</b> e o investimento é <b class="amarelo-txt">R$ ______</b> por mês, bastam <b class="amarelo-txt">___</b> projetos a mais por trimestre para ele se pagar.</p>
      </div>
    </div>
    ${foot(i, n, LABEL)}
  </div>
</section>`;

/* 5 · identidade + feed */
const identFeed = (i, n) => {
  const posts = ["01", "02", "03", "04", "05", "06", "07", "08", "09"].map((id) => `<div style="aspect-ratio:3/4;background:url(../feed/posts/post-${id}.png) center/cover"></div>`).join("");
  return `
<section class="slide">
  <div class="ruler-y"></div>
  <div class="pad" style="padding-left:150px">
    <span class="kicker">Nova identidade e feed</span>
    <div class="row fill" style="margin-top:30px;gap:60px;align-items:center">
      <div class="col" style="flex:1.2;gap:28px">
        <h2 class="t-lg" style="max-width:900px">O que já é de vocês, agora com sistema.</h2>
        <p class="lead" style="max-width:880px">Mantivemos o <b>amarelo</b>, o <b>grafite</b> e o <b>M</b> que o cliente já reconhece. Em cima disso: logo em todas as versões, cinco pilares de conteúdo, seis modelos de post e um calendário de 30 dias.</p>
        <div class="row" style="gap:18px;height:220px">
          <div class="card" style="flex:1.2;display:grid;place-items:center;background:radial-gradient(circle at 50% 40%,#25292f,#15171a)"><img src="../identidade/logos/kunrath-principal-negativa.svg" style="width:320px" alt=""></div>
          <div class="card" style="flex:1;display:grid;place-items:center;background:var(--amarelo)"><img src="../identidade/logos/kunrath-principal-positiva.svg" style="width:280px" alt=""></div>
          <div class="card" style="flex:.6;display:grid;place-items:center;background:var(--papel)"><img src="../identidade/logos/kunrath-avatar-instagram.svg" style="height:130px" alt=""></div>
        </div>
        <p class="small">Imagens: renders 3D do protótipo no lugar das fotos reais. Depoimento e bastidor aparecem como layout para trocar.</p>
      </div>
      <div style="flex:0 0 520px;height:800px;border-radius:60px;background:#0b0c0e;border:8px solid #2a2e34;padding:26px 18px;overflow:hidden;box-shadow:0 50px 90px -30px #000">
        <div class="row" style="align-items:center;gap:16px;margin-bottom:14px"><img src="../identidade/logos/kunrath-avatar-instagram.svg" style="height:80px" alt=""><div><p style="font:600 22px var(--font-text)">moveiskunrath</p><p class="tiny">Móveis sob medida · Canoas/RS</p></div></div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:3px">${posts}</div>
      </div>
    </div>
    ${foot(i, n, LABEL)}
  </div>
</section>`;
};

/* 6 · protótipo + plano */
const protoPlano = (i, n) => {
  const meses = [
    ["Mês 1 · Fundação", "Identidade aprovada, perfil e Google Meu Negócio ajustados, site no ar com WhatsApp, Analytics e Pixel."],
    ["Mês 2 · Ritmo", "Feed nos 5 pilares, reels semanais, primeira campanha local e coleta de depoimentos reais."],
    ["Mês 3 · Otimização", "Relatório dos 90 dias, ajuste de anúncios, páginas por ambiente e remarketing."],
  ];
  return `
<section class="slide light">
  <div class="ruler-y"></div>
  <div class="pad" style="padding-left:150px">
    <span class="kicker">Protótipo e plano de 90 dias</span>
    <h2 class="t-lg" style="margin:30px 0 0;max-width:1600px">Já existe um protótipo no ar. O plano leva três meses.</h2>
    <div class="row fill" style="margin-top:40px;gap:50px">
      <div style="flex:1.15;position:relative">
        <img src="../dados/prints/novo-montar.png" alt="" style="position:absolute;left:0;top:0;width:800px;border-radius:14px;border:1px solid #ddd6c6;box-shadow:0 30px 70px -30px #0007">
        <img src="../dados/prints/novo-home-mobile.png" alt="" style="position:absolute;left:600px;top:260px;width:200px;border-radius:26px;border:6px solid #0b0c0e;box-shadow:0 30px 70px -20px #0007">
        <div class="row" style="position:absolute;left:0;top:510px;align-items:center;gap:20px"><img src="../identidade/qr-site.svg" style="width:130px;border-radius:12px;background:#fff;padding:8px;border:1px solid #ddd6c6" alt=""><p class="small">matheuslr3005.github.io/moveiskunrath<br><span class="tiny">Demonstração: textos e projetos de exemplo.</span></p></div>
      </div>
      <div class="col" style="flex:1;gap:18px">
        ${meses.map(([t, d]) => `<div class="card"><p class="kicker" style="font-size:15px">${t}</p><p class="body" style="font-size:24px;margin-top:10px;line-height:1.45;color:var(--grafite);font-weight:400">${d}</p></div>`).join("")}
        <p class="small">Metas definidas com vocês no início. Primeira entrega visível em até 2 semanas.</p>
      </div>
    </div>
    ${foot(i, n, LABEL)}
  </div>
</section>`;
};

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

export const deck = () => page("Proposta Kunrath · Presença digital", number([capa, ondeEstao, numeros, brechaConta, identFeed, protoPlano, investimento, proximo, anexo]), ".t-lg{font-size:72px}");
