"""Gera as versões do logotipo Kunrath em SVG (texto convertido em curvas, Montserrat Black, OFL)."""
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

ROOT = Path(__file__).resolve().parent.parent
FONT = TTFont(ROOT / "src/fonts/montserrat-latin-900-normal.woff2")
GLYPHS = FONT.getGlyphSet()
CMAP = FONT.getBestCmap()
UPM = FONT["head"].unitsPerEm
CAP = FONT["OS/2"].sCapHeight

AMBER, GRAPHITE, WHITE = "#F7CD48", "#15171A", "#FFFFFF"

# Símbolo: "M" feito de duas portas; a fresta de luz corta o V e desce até a base.
SYMBOL_W, SYMBOL_H = 96, 100
M_PATH = "M0 0H24L48 44L72 0H96V100H74V34L53 72H43L22 34V100H0Z"
SLIT_X, SLIT_W, SLIT_TOP, SLIT_CUT_BOTTOM = 45.6, 4.8, 44, 72


def text(msg, cap, x, baseline, fill, tracking=0.0, anchor="start"):
    """Texto em curvas. `cap` = altura das maiúsculas em unidades do desenho."""
    scale = cap / CAP
    advance = [GLYPHS[CMAP[ord(c)]].width * scale + tracking * cap for c in msg]
    total = sum(advance) - tracking * cap
    cursor = x - (total / 2 if anchor == "middle" else 0)
    parts = []
    for ch, adv in zip(msg, advance):
        glyph = GLYPHS[CMAP[ord(ch)]]
        pen = SVGPathPen(GLYPHS)
        glyph.draw(TransformPen(pen, (scale, 0, 0, -scale, cursor, baseline)))
        d = pen.getCommands()
        if d:
            parts.append(d)
        cursor += adv
    return f'<path fill="{fill}" d="{" ".join(parts)}"/>', total


def symbol(x, y, scale, body, slit):
    """slit=None: fresta vazada (monocromático); caso contrário, fresta acesa nessa cor."""
    cut = f"M{SLIT_X} {SLIT_TOP}h{SLIT_W}v{SLIT_CUT_BOTTOM - SLIT_TOP}h-{SLIT_W}Z"
    out = f'<g transform="translate({x} {y}) scale({scale})"><path fill="{body}" fill-rule="evenodd" d="{M_PATH} {cut}"/>'
    if slit:
        out += f'<rect fill="{slit}" x="{SLIT_X}" y="{SLIT_TOP}" width="{SLIT_W}" height="{SYMBOL_H - SLIT_TOP}"/>'
    return out + "</g>"


def svg(w, h, inner, bg=None, pad=0):
    rect = f'<rect width="100%" height="100%" fill="{bg}"/>' if bg else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{-pad} {-pad} {w + 2 * pad} {h + 2 * pad}" '
            f'width="{w + 2 * pad}" height="{h + 2 * pad}">{rect}{inner}</svg>')


def principal(c_m, c_o, c_k, slit):
    gap = 16
    o, ow = text("ÓVEIS", 22, SYMBOL_W + gap, 31, c_o, 0.16)
    k, kw = text("KUNRATH", 58, SYMBOL_W + gap - 2, 100, c_k, 0.035)
    w = SYMBOL_W + gap - 2 + kw
    return svg(round(w), 100, symbol(0, 0, 1, c_m, slit) + o + k, pad=0)


def horizontal(c_m, c_k, c_t, slit):
    gap = 22
    k, kw = text("KUNRATH", 46, SYMBOL_W + gap, 64, c_k, 0.05)
    t, tw = text("MÓVEIS SOB MEDIDA", 10.5, SYMBOL_W + gap + 1, 100, c_t, 0.34)
    w = SYMBOL_W + gap + max(kw, tw)
    return svg(round(w), 100, symbol(0, 0, 1, c_m, slit) + k + t)


def vertical(c_m, c_k, c_t, slit):
    k, kw = text("KUNRATH", 40, 150, 178, c_k, 0.06, "middle")
    t, _ = text("MÓVEIS SOB MEDIDA", 9.6, 150, 214, c_t, 0.4, "middle")
    return svg(300, 214, symbol(150 - SYMBOL_W / 2, 0, 1, c_m, slit) + k + t)


def only_symbol(c_m, slit):
    return svg(SYMBOL_W, SYMBOL_H, symbol(0, 0, 1, c_m, slit))


def avatar(bg, c_m, slit):
    size = 400
    s = 2.1
    inner = symbol((size - SYMBOL_W * s) / 2, (size - SYMBOL_H * s) / 2, s, c_m, slit)
    return svg(size, size, f'<circle cx="200" cy="200" r="200" fill="{bg}"/>' + inner)


OUT = ROOT / "identidade/logos"
OUT.mkdir(parents=True, exist_ok=True)
files = {
    # sobre fundo escuro (versão de uso principal)
    "kunrath-principal-negativa": principal(AMBER, AMBER, WHITE, WHITE),
    "kunrath-horizontal-negativa": horizontal(AMBER, WHITE, AMBER, WHITE),
    "kunrath-vertical-negativa": vertical(AMBER, WHITE, AMBER, WHITE),
    "kunrath-simbolo-negativa": only_symbol(AMBER, WHITE),
    # sobre fundo claro
    "kunrath-principal-positiva": principal(GRAPHITE, GRAPHITE, GRAPHITE, "#D9A91F"),
    "kunrath-horizontal-positiva": horizontal(GRAPHITE, GRAPHITE, "#8A6A12", "#D9A91F"),
    "kunrath-vertical-positiva": vertical(GRAPHITE, GRAPHITE, "#8A6A12", "#D9A91F"),
    "kunrath-simbolo-positiva": only_symbol(GRAPHITE, "#D9A91F"),
    # uma cor só
    "kunrath-principal-mono-preto": principal("#000", "#000", "#000", None),
    "kunrath-principal-mono-branco": principal(WHITE, WHITE, WHITE, None),
    "kunrath-simbolo-mono-preto": only_symbol("#000", None),
    "kunrath-simbolo-mono-branco": only_symbol(WHITE, None),
    # avatar do Instagram
    "kunrath-avatar-instagram": avatar(GRAPHITE, AMBER, WHITE),
}
for name, content in files.items():
    (OUT / f"{name}.svg").write_text(content, encoding="utf-8")
print(len(files), "SVGs em", OUT)
