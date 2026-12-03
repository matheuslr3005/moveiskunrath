/**
 * Fatos usados nos documentos. Tudo aqui vem de fontes públicas conferidas em 03/12/2026
 * (ou do print do perfil enviado pelo cliente). Nenhum número foi estimado.
 * Para atualizar antes da reunião: edite este arquivo e rode `node proposta/build.mjs`.
 */
export const COLETA = "03/12/2026";

export const agencia = {
  nome: "[Nome da agência]",
  responsavel: "[Seu nome]",
  contato: "[WhatsApp · e-mail]",
};

export const kunrath = {
  nome: "Móveis Kunrath",
  instagram: { handle: "@moveiskunrath", seguidores: 1253, seguindo: 1978, posts: 275, categoria: "Criador(a) de conteúdo digital", linkNaBio: false },
  site: { url: "moveiskunrath.wixsite.com/moveiskunrath", plataforma: "Wix (plano gratuito)", whatsapp: false, instagram: false, email: "moveiskunrath@hotmail.com" },
  endereco: "Rua Quarai, 218, Niterói, Canoas/RS",
  fone: "(51) 3077-8191",
  anos: 12,
  destaques: ["Dormitório", "Banheiros", "Comercial", "Painel", "Cozinhas", "Produção", "Empresa"],
};

/** Ordem: maior alcance público no Instagram primeiro. */
export const concorrentes = [
  {
    id: "innovazione",
    nome: "Móveis Innovazione",
    cidade: "Cachoeirinha",
    ig: { handle: "@moveis_innovazione", seguidores: 12000, seguindo: 367, posts: 787, aprox: true },
    site: { url: "moveisinnovazione.com.br", stack: "WordPress + Elementor", whatsapp: true, analytics: true, pixel: false, schema: true, depoimentos: true },
    tempo: "+40 anos (declarado)",
    forte: "Site com foto grande, botão “Solicitar orçamento”, WhatsApp, depoimentos do Google e aviso de cookies (LGPD).",
    brecha: "Só 4 páginas no mapa do site e sem blog: dá para ser encontrado por mais buscas.",
    print: "innovazione.png",
  },
  {
    id: "tradicao",
    nome: "Móveis Planejados Tradição",
    cidade: "Canoas (Niterói)",
    ig: { handle: "@moveisplanejadostradicao", seguidores: 9723, seguindo: 2384, posts: 1206, aprox: false },
    site: { url: "planejadostradicaocanoas.com.br", stack: "Wix", whatsapp: true, analytics: true, pixel: true, schema: true, depoimentos: true },
    tempo: "+15 anos (declarado)",
    forte: "Roda dois sites, Pixel do Facebook e Google Analytics, anuncia preço de “casa completa” e tem páginas por ambiente com “em Canoas” no endereço.",
    brecha: "O site antigo não tem versão para celular. Comunicação é de oferta e preço, pouco de marca e história.",
    print: "tradicao-novo.png",
  },
  {
    id: "mackias",
    nome: "Marcenaria Mackias",
    cidade: "Cachoeirinha",
    ig: { handle: "@marcenariamackias", seguidores: 8484, seguindo: 3795, posts: 499, aprox: false },
    site: { url: "marcenariamackias.com.br", stack: "Wix", whatsapp: true, analytics: false, pixel: false, schema: true, depoimentos: false },
    tempo: "Desde 1987 (declarado)",
    forte: "Empresa familiar com história contada (mestre marceneiro, filhos, +35 anos), WhatsApp e botão “Solicite seu projeto”.",
    brecha: "Sem Google Analytics nem Pixel: não mede nem remarketing. Sem depoimentos no site.",
    print: "mackias.png",
  },
  {
    id: "bartzen",
    nome: "Bartzen Canoas Centro (Grupo K1)",
    cidade: "Canoas (Centro)",
    ig: { handle: "@bartzencanoascentro", seguidores: 4367, seguindo: 1930, posts: 826, aprox: false },
    site: { url: "bartzencanoascentro.com.br", stack: "Wix", whatsapp: null, analytics: null, pixel: null, schema: null, depoimentos: null },
    tempo: "Revenda autorizada (marca de grupo industrial)",
    forte: "Marca nacional por trás, 5 anos de garantia de fábrica (declarado) e loja própria no Centro.",
    brecha: `Na checagem de ${COLETA} o endereço do site mostrava o erro “ConnectYourDomain” do Wix (domínio não conectado).`,
    print: "bartzen-canoas.png",
  },
];

export const mencoes = [
  { nome: "Marcenaria Compacta (São Leopoldo)", motivo: "~24 mil seguidores e 327 posts, mas não encontrei site próprio. Prova que o Instagram sozinho cresce, e que a demanda do Google fica para os outros.", ig: "@marcenaria_compacta" },
  { nome: "My Home Canoas Centro (Grupo K1)", motivo: "3.851 seguidores; loja irmã da Bartzen. Site próprio não encontrado.", ig: "@myhomecanoascentro" },
  { nome: "Pinho Móveis, Canoas Móveis, Rei dos Móveis, Lojão dos Móveis", motivo: "Grandes no Instagram (12 a 232 mil), mas são varejo de móveis prontos, não sob medida. Concorrem por orçamento do cliente, não por projeto.", ig: "" },
  { nome: "N M Zona Sul (Porto Alegre)", motivo: "~105 mil seguidores, mas na zona sul de Porto Alegre, provavelmente fora dos 20 km de Canoas.", ig: "@nmzonasul" },
  { nome: "Marcenaria Cardoso", motivo: "O perfil que aparece na busca é de Ribeirão Preto/SP. Descartada.", ig: "" },
];

export const colisaoDeNome = {
  texto: "Existe uma “Kunrath – Móveis sob medida” em Dois Irmãos/RS (kunrathmoveis.com.br), com site e Google Analytics. Se não for a mesma empresa, é risco de confusão de marca nas buscas.",
};

export const fontes = [
  ["Instagram dos concorrentes", "Contagens de seguidores/seguindo/posts vêm do resumo público que os buscadores guardam de cada perfil (o Instagram exige login para ver o perfil direto). Podem estar defasadas: confirmar no dia da reunião."],
  ["Perfil da Kunrath", "Print do perfil @moveiskunrath enviado pelo cliente."],
  ["Sites", "HTML público de cada site lido em 03/12/2026: título, descrição, link para Instagram e WhatsApp, Google Analytics/Pixel, dados estruturados, mapa do site e velocidade da home."],
  ["Endereços e tempo de mercado", "Declarados pelas próprias empresas (sites e bios). Não verificados de forma independente."],
  ["Não verificado", "Engajamento real (curtidas/comentários), anúncios ativos (Biblioteca de Anúncios da Meta), nota e avaliações no Google, posição nas buscas. Estão na planilha de auditoria para completar antes da reunião."],
];

export const ratio = (a, b) => Math.round((a / b) * 100);
