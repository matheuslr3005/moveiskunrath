export const esc = (value) => String(value).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
export const num = (value) => value.toLocaleString("pt-BR");
export const compact = (value) => (value >= 1000 ? `${(value / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mil` : String(value));

export const LOGO = "../identidade/logos/kunrath-principal-negativa.svg";
export const LOGO_POS = "../identidade/logos/kunrath-principal-positiva.svg";
export const SYMBOL = "../identidade/logos/kunrath-simbolo-negativa.svg";

export const page = (title, slides, css = "") => `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><title>${esc(title)}</title>
<link rel="stylesheet" href="../src/base.css"><style>${css}</style></head>
<body>${slides.join("\n")}</body></html>`;

/** Rodapé padrão: rótulo à esquerda, logo no centro, número à direita. */
export const foot = (index, total, label) =>
  `<div class="foot"><span>${esc(label)}</span><img src="${LOGO}" alt=""><span class="n">${String(index).padStart(2, "0")} / ${String(total).padStart(2, "0")}</span></div>`;

/** Monta slides numerados: cada item é (index,total) => html. */
export const number = (items) => items.map((fn, i) => fn(i + 1, items.length));
