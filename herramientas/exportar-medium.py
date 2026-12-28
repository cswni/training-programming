#!/usr/bin/env python3
"""
Genera la carpeta medium/ dentro del repositorio training-programming para
importar cada manual en Medium con un clic vía https://medium.com/p/import.

Cada página medium/<slug>/index.html contiene HTML semántico limpio (sin menú,
sin JS, sin tablas ni SVGs), con imágenes PNG en URLs absolutas de GitHub Pages,
<meta name="robots" content="noindex, nofollow"> y <link rel="canonical">
apuntando al manual original en /manuales/<slug>/.

Uso:
  python3 herramientas/exportar-medium.py
  python3 herramientas/exportar-medium.py --status
  python3 herramientas/exportar-medium.py --mark-published tour-github https://medium.com/...
"""

from __future__ import annotations

import argparse
import hashlib
import html
import json
import math
import os
import re
import tempfile
from datetime import datetime, timezone
from pathlib import Path

import gi
gi.require_version("GdkPixbuf", "2.0")
from gi.repository import GdkPixbuf
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
MEDIUM_DIR = ROOT / "medium"
SYNC_FILE = MEDIUM_DIR / "sync.json"

SITE_URL = "https://cswni.github.io/training-programming"
PASS_RATIO = 0.8

SCENE_BG = {
    "valle": ("#c3e9f3", "#8fcfa6", "#6cc08b"),
    "cuevas": ("#dcd3ee", "#b8a9d6", "#9886bd"),
    "selva": ("#ffdcae", "#5aa877", "#2f7d55"),
    "islas": ("#d3f1f0", "#8fd0d6", "#3fa7b8"),
    "observatorio": ("#ffd9d0", "#e9a9bd", "#f0bf9c"),
    "nubes": ("#abcbf6", "#c9dcfa", "#dbe8fd"),
}

STAGE_TAGS = {
    "Bases": ["Programación", "Aprende A Programar", "Linux", "Git", "Desarrollo De Software"],
    "Fundamentos de computación": ["Programación", "Aprende A Programar", "Ciencias De La Computación", "Algoritmos", "Tecnología"],
    "Programar con Python": ["Programación", "Aprende A Programar", "Python", "Código", "Principiantes"],
    "Trabajar en equipo": ["Programación", "Aprende A Programar", "Git", "GitHub", "Trabajo En Equipo"],
    "Inteligencia artificial": ["Programación", "Aprende A Programar", "Inteligencia Artificial", "LLM", "Tecnología"],
    "Tu propia web": ["Programación", "Aprende A Programar", "Desarrollo Web", "HTML", "JavaScript"],
}

DIAGRAM_STYLE = """
<style>
  svg { font-family: "DejaVu Sans", sans-serif; }
  .caja rect { stroke: #0c2b2333; stroke-width: 2; }
  .caja text { text-anchor: middle; fill: #0c2b23; font-size: 16px; font-weight: 700; }
  .llave rect { fill: #ffc629; }
  .coral rect { fill: #ff9b80; }
  .menta rect { fill: #93dfb4; }
  .cielo rect { fill: #9fd3f0; }
  .papel rect { fill: #ffffff; }
  .oscuro rect { fill: #0c2b23; stroke: #e6f5ec40; }
  .oscuro text { fill: #e6f5ec; }
  .flecha path { fill: none; stroke: #40594f; stroke-width: 4; }
  .flecha .punta { fill: #40594f; stroke: none; }
  .flecha text { fill: #0c2b23; font-size: 15px; font-weight: 700; }
</style>
"""


def load_sync() -> dict:
    if SYNC_FILE.exists():
        return json.loads(SYNC_FILE.read_text(encoding="utf-8"))
    return {}


def save_sync(data: dict) -> None:
    SYNC_FILE.parent.mkdir(parents=True, exist_ok=True)
    SYNC_FILE.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def inject_symbols(svg: str, parts_svg: str) -> str:
    used = list(dict.fromkeys(re.findall(r'href="#([\w-]+)"', svg)))
    symbols = []
    for sym_id in used:
        m = re.search(rf'<symbol id="{re.escape(sym_id)}"[\s\S]*?</symbol>', parts_svg)
        if m:
            symbols.append(m.group(0))
    if "xmlns=" not in svg:
        svg = svg.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ', 1)
    if symbols:
        svg = re.sub(r">", ">" + "".join(symbols), svg, count=1)
    return svg


def render_svg_to_png(svg_text: str, out_path: Path, width: int, height: int) -> None:
    out_path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile("w", suffix=".svg", encoding="utf-8", delete=False) as tmp:
        tmp.write(svg_text)
        tmp_path = tmp.name
    try:
        pixbuf = GdkPixbuf.Pixbuf.new_from_file_at_scale(tmp_path, width, height, True)
        pixbuf.savev(str(out_path), "png", [], [])
    finally:
        os.unlink(tmp_path)


def render_cover_png(slug: str, escena: str, parts_svg: str, out_path: Path) -> str:
    svg_path = ROOT / "contenido" / f"{slug}.svg"
    raw_svg = svg_path.read_text(encoding="utf-8").strip()
    alt_m = re.search(r'aria-label="([^"]+)"', raw_svg)
    alt = alt_m.group(1) if alt_m else slug

    sky, far_hill, ground = SCENE_BG.get(escena, ("#e9f7ef", "#93dfb4", "#6cc08b"))
    inner = re.sub(r"^<svg[^>]*>", "", raw_svg)
    inner = re.sub(r"</svg>\s*$", "", inner)

    wrapped_svg = (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 375">'
        f'<rect width="600" height="375" fill="{sky}"/>'
        f'<path d="M0 305C60 272 130 268 190 294s130 20 190-8 130-22 220 2v87H0z" fill="{far_hill}" opacity="0.75"/>'
        f'<path d="M0 330c100-18 200-14 300-4s200 10 300-6v55H0z" fill="{ground}" opacity="0.85"/>'
        '<g transform="translate(100, 32)">'
        f"{inner}"
        "</g>"
        "</svg>"
    )
    render_svg_to_png(inject_symbols(wrapped_svg, parts_svg), out_path, 1200, 750)
    return alt


def build_diagram_svg(info: str, lines: list[str], parts_svg: str) -> tuple[str, str, int, int]:
    m = re.match(r"^(\d+) (\d+) \| (.+)$", info)
    if not m:
        raise ValueError(f"Diagrama mal escrito: {info}")
    width, height, alt = int(m.group(1)), int(m.group(2)), m.group(3)
    icon_size, line_h, head, pair_gap = 46, 21, 11, 11

    boxes = {}
    arrows = []
    for line in lines:
        if line.startswith("caja "):
            bm = re.match(r"^caja (\w+) (\d+) (\d+) (\d+) (\d+) (\w+) (\S+) ?(.*)$", line)
            if not bm:
                raise ValueError(f"Caja mal escrita: {line}")
            bid, x, y, w, h, color, icon, label = bm.groups()
            boxes[bid] = {
                "id": bid, "x": int(x), "y": int(y), "w": int(w), "h": int(h),
                "color": color, "icon": icon,
                "lines": label.split(" / ") if label else [],
            }
        elif line.startswith("flecha "):
            am = re.match(r"^flecha (\w+) (\w+) ?(.*)$", line)
            if not am:
                raise ValueError(f"Flecha mal escrita: {line}")
            arrows.append({"from": am.group(1), "to": am.group(2), "label": am.group(3)})

    svg_parts = []
    for b in boxes.values():
        has_icon = b["icon"] != "-"
        total_h = (icon_size + (8 if b["lines"] else 0) if has_icon else 0) + len(b["lines"]) * line_h
        top = b["y"] + (b["h"] - total_h) / 2
        text_top = top + (icon_size + 8 if has_icon else 0) + 16
        pic = (
            f'<use href="#{b["icon"]}" x="{b["x"] + (b["w"] - icon_size) / 2:.1f}" '
            f'y="{top:.1f}" width="{icon_size}" height="{icon_size}"/>'
            if has_icon else ""
        )
        texts = "".join(
            f'<text x="{b["x"] + b["w"] / 2:.1f}" y="{text_top + i * line_h:.1f}">{html.escape(t)}</text>'
            for i, t in enumerate(b["lines"])
        )
        svg_parts.append(
            f'<g class="caja {b["color"]}"><rect x="{b["x"]}" y="{b["y"]}" '
            f'width="{b["w"]}" height="{b["h"]}" rx="12"/>{pic}{texts}</g>'
        )

    def edge(box, dx, dy):
        scale = min(box["w"] / 2 / abs(dx or 1e-9), box["h"] / 2 / abs(dy or 1e-9))
        return box["x"] + box["w"] / 2 + dx * scale, box["y"] + box["h"] / 2 + dy * scale

    def overlap(p, ps, q, qs):
        s, e = max(p, q), min(p + ps, q + qs)
        return (s + e) / 2 if e - s > 24 else None

    for ar in arrows:
        a, b = boxes[ar["from"]], boxes[ar["to"]]
        is_pair = any(o["from"] == ar["to"] and o["to"] == ar["from"] for o in arrows)
        sx = overlap(a["x"], a["w"], b["x"], b["w"])
        sy = overlap(a["y"], a["h"], b["y"], b["h"])
        if sy is not None:
            is_right = b["x"] > a["x"]
            start = (a["x"] + a["w"] if is_right else a["x"], sy)
            end = (b["x"] if is_right else b["x"] + b["w"], sy)
        elif sx is not None:
            is_down = b["y"] > a["y"]
            start = (sx, a["y"] + a["h"] if is_down else a["y"])
            end = (sx, b["y"] if is_down else b["y"] + b["h"])
        else:
            dx = (b["x"] + b["w"] / 2) - (a["x"] + a["w"] / 2)
            dy = (b["y"] + b["h"] / 2) - (a["y"] + a["h"] / 2)
            start = edge(a, dx, dy)
            end = edge(b, -dx, -dy)
        length = math.hypot(end[0] - start[0], end[1] - start[1]) or 1.0
        ux, uy = (end[0] - start[0]) / length, (end[1] - start[1]) / length
        shift = pair_gap if is_pair else 0

        def move(pt, along):
            return round(pt[0] + ux * along - uy * shift, 1), round(pt[1] + uy * along + ux * shift, 1)

        p, q, neck = move(start, 5), move(end, -5), move(end, -5 - head)
        w1 = f"{neck[0] - uy * 7:.1f} {neck[1] + ux * 7:.1f}"
        w2 = f"{neck[0] + uy * 7:.1f} {neck[1] - ux * 7:.1f}"
        label_svg = ""
        if ar["label"]:
            mid_x, mid_y = (p[0] + q[0]) / 2, (p[1] + q[1]) / 2
            if abs(ux) > abs(uy):
                side = (1 if (ux or 1) > 0 else -1) if is_pair else -1
                ax, ay, anchor = mid_x, mid_y + (21 if side > 0 else -9), "middle"
            else:
                ax = mid_x + (-10 if is_pair and uy > 0 else 10)
                ay = mid_y + 5
                anchor = "end" if is_pair and uy > 0 else "start"
            label_svg = f'<text x="{ax:.1f}" y="{ay:.1f}" text-anchor="{anchor}">{html.escape(ar["label"])}</text>'
        svg_parts.append(
            f'<g class="flecha"><path d="M{p[0]} {p[1]}L{neck[0]} {neck[1]}"/>'
            f'<path class="punta" d="M{q[0]} {q[1]}L{w1}L{w2}z"/>{label_svg}</g>'
        )

    pad = 24
    svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{-pad} {-pad} {width + pad * 2} {height + pad * 2}">'
        f"{DIAGRAM_STYLE}"
        f'<rect x="{-pad}" y="{-pad}" width="{width + pad * 2}" height="{height + pad * 2}" rx="14" fill="#e9f7ef"/>'
        + "".join(svg_parts)
        + "</svg>"
    )
    return inject_symbols(svg, parts_svg), alt, width + pad * 2, height + pad * 2


def bake_capture_png(slug: str, info: str, body: str, out_path: Path) -> tuple[str, list[str]]:
    m = re.match(r"^captura (\S+) (\d+ \d+ \d+ \d+) \| (.+)$", info)
    if not m:
        raise ValueError(f"Captura mal escrita: {info}")
    filename, crop_str, alt = m.groups()
    left, top, width, height = map(int, crop_str.split())
    src_img = Image.open(ROOT / "capturas" / slug / filename).convert("RGBA")

    pad = 36
    canvas = Image.new("RGBA", (src_img.width + pad * 2, src_img.height + pad * 2), (233, 247, 239, 255))
    canvas.paste(src_img, (pad, pad))
    draw = ImageDraw.Draw(canvas)

    try:
        font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 18)
    except OSError:
        font = ImageFont.load_default()

    captions = []
    for idx, line in enumerate(body.splitlines(), start=1):
        sm = re.match(r"^(\d+ \d+ \d+ \d+)(?: (arriba|abajo|derecha))? \| (.+)$", line)
        if not sm:
            continue
        box_str, side, text = sm.groups()
        side = side or "izquierda"
        x, y, w, h = map(int, box_str.split())
        rx, ry = pad + (x - left), pad + (y - top)
        draw.rounded_rectangle([rx, ry, rx + w, ry + h], radius=6, outline=(208, 50, 31, 255), width=4)

        r = 15
        if side == "izquierda":
            cx, cy = rx - r - 6, ry + h // 2
        elif side == "derecha":
            cx, cy = rx + w + r + 6, ry + h // 2
        elif side == "arriba":
            cx, cy = rx + w // 2, ry - r - 6
        else:
            cx, cy = rx + w // 2, ry + h + r + 6

        draw.ellipse([cx - r - 2, cy - r - 2, cx + r + 2, cy + r + 2], fill=(255, 255, 255, 255))
        draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(194, 46, 28, 255))
        label = str(idx)
        bbox = draw.textbbox((0, 0), label, font=font)
        tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
        draw.text((cx - tw / 2, cy - th / 2 - 2), label, fill=(255, 255, 255, 255), font=font)
        captions.append(text)

    out_path.parent.mkdir(parents=True, exist_ok=True)
    canvas.convert("RGB").save(out_path, "PNG")
    return alt, captions


def parse_manual(slug: str) -> dict:
    src = (ROOT / "contenido" / f"{slug}.md").read_text(encoding="utf-8").replace("\r\n", "\n")
    m = re.match(r"^---\n([\s\S]*?)\n---\n([\s\S]*)$", src)
    if not m:
        raise ValueError(f"{slug}: falta frontmatter")
    fields = {}
    for line in m.group(1).splitlines():
        if ": " in line:
            k, v = line.split(": ", 1)
            fields[k.strip()] = v.strip()
    body = m.group(2)

    lines = body.splitlines()
    blocks = []
    i = 0
    while i < len(lines):
        line = lines[i]
        if not line.strip():
            i += 1
            continue
        if line.startswith("```"):
            end = i + 1
            while end < len(lines) and lines[end] != "```":
                end += 1
            blocks.append({"type": "fence", "info": line[3:], "body": "\n".join(lines[i + 1 : end])})
            i = end + 1
            continue
        hm = re.match(r"^(##|###) (.+)$", line)
        if hm:
            blocks.append({"type": hm.group(1), "text": hm.group(2)})
            i += 1
            continue
        start = i
        while i + 1 < len(lines) and lines[i + 1].strip() and not re.match(r"^(#|```)", lines[i + 1]):
            i += 1
        blocks.append({"type": "text", "lines": lines[start : i + 1]})
        i += 1

    intro = []
    sections = []
    for blk in blocks:
        if blk["type"] == "##":
            title = blk["text"].split(" | ")[0]
            step_m = re.match(r"^(\d+)\. ", title)
            step = int(step_m.group(1)) if step_m else None
            fixed = {"Repaso": "repaso", "Si algo falla": "errores", "Quiz": "quiz"}
            sec_id = f"paso-{step}" if step else fixed.get(title, "cuidados")
            sections.append({"id": sec_id, "title": title, "step": step, "blocks": []})
        else:
            (sections[-1]["blocks"] if sections else intro).append(blk)

    quiz_sec = next((s for s in sections if s["id"] == "quiz"), None)
    quiz_count = sum(1 for b in (quiz_sec["blocks"] if quiz_sec else []) if b["type"] == "###")
    content_sections = [s for s in sections if s["id"] != "quiz"]

    return {
        "slug": slug,
        "fields": fields,
        "intro": intro,
        "sections": content_sections,
        "quiz_count": quiz_count,
    }


def compute_hash(slug: str, stage_idx: int, level_idx: int) -> str:
    h = hashlib.sha256()
    h.update(f"{stage_idx}:{level_idx}:".encode())
    h.update((ROOT / "contenido" / f"{slug}.md").read_bytes())
    svg_file = ROOT / "contenido" / f"{slug}.svg"
    if svg_file.exists():
        h.update(svg_file.read_bytes())
    return h.hexdigest()[:16]


def resolve_links(text: str, sync_data: dict) -> str:
    text = text.replace("{{usuario}}", "TU_USUARIO").replace("{{correo}}", "tu_correo@ejemplo.com")

    def repl(m: re.Match) -> str:
        label, url = m.group(1), m.group(2)
        if url.startswith("http"):
            return m.group(0)
        rel = re.match(r"^\.\./([a-z0-9-]+)/(#[\w-]+)?$", url)
        if rel:
            target_slug, anchor = rel.group(1), rel.group(2) or ""
            medium_url = sync_data.get(target_slug, {}).get("mediumUrl")
            if medium_url:
                return f"[{label}]({medium_url})"
            return f"[{label}]({SITE_URL}/manuales/{target_slug}/{anchor})"
        return m.group(0)

    return re.sub(r"\[([^\]]+)\]\(([^)\s]+)\)", repl, text)


def inline_html(text: str) -> str:
    codes = []

    def stash(m):
        codes.append(html.escape(m.group(1)))
        return f"\x00{len(codes) - 1}\x00"

    t = re.sub(r"`([^`]+)`", stash, text)
    t = html.escape(t)
    t = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t)
    t = re.sub(r"\*([^*\s][^*]*)\*", r"<em>\1</em>", t)
    t = re.sub(r"\[([^\]]+)\]\(([^)\s]+)\)", r'<a href="\2">\1</a>', t)
    t = re.sub(r"\x00(\d+)\x00", lambda m: f"<code>{codes[int(m.group(1))]}</code>", t)
    return t


def convert_table_to_ul(lines: list[str], sync_data: dict) -> str:
    rows = [[c.strip() for c in re.sub(r"^\| | \|$", "", ln).split(" | ")] for ln in lines]
    headers = rows[0]
    items = []
    for row in rows[1:]:
        first = inline_html(resolve_links(row[0], sync_data))
        if len(headers) == 2:
            val = inline_html(resolve_links(row[1], sync_data))
            items.append(f"<li><strong>{first}</strong> — {val}</li>")
        else:
            parts = [f"{html.escape(headers[i])}: {inline_html(resolve_links(row[i], sync_data))}" for i in range(1, len(headers))]
            items.append(f"<li><strong>{first}</strong> — " + " · ".join(parts) + "</li>")
    return "<ul>\n" + "\n".join(items) + "\n</ul>"


def build_import_page(
    manual: dict,
    stage: dict,
    stage_num: int,
    level_num: int,
    order: list[str],
    all_manuals: dict[str, dict],
    parts_svg: str,
    sync_data: dict,
) -> tuple[str, dict]:
    slug = manual["slug"]
    f = manual["fields"]
    assets_dir = MEDIUM_DIR / "assets" / slug
    assets_base_url = f"{SITE_URL}/medium/assets/{slug}"
    canonical_url = f"{SITE_URL}/manuales/{slug}/"
    import_url = f"{SITE_URL}/medium/{slug}/"

    cover_alt = render_cover_png(slug, stage["escena"], parts_svg, assets_dir / "portada.png")
    list_name = f"Módulo {stage_num}: {stage['titulo']}"
    cover_caption = f"Ilustración del curso «Aprende a programar» — {list_name} ({stage['mundo']})."
    cover_url = f"{assets_base_url}/portada.png"
    tags = STAGE_TAGS.get(stage["titulo"], ["Programación", "Aprende A Programar"])

    body_parts: list[str] = []
    counters = {"diagrama": 0, "recorrido": 0, "captura": 0}

    def render_block(blk: dict, sec_id: str) -> None:
        btype = blk["type"]
        if btype == "###":
            text = resolve_links(blk["text"], sync_data)
            body_parts.append(f"<h3>{inline_html(text)}</h3>")
            return

        if btype == "text":
            lines = blk["lines"]
            if lines == ["{{pedir-correo}}"]:
                return
            if all(ln.startswith("| ") for ln in lines):
                body_parts.append(convert_table_to_ul(lines, sync_data))
                return
            if all(ln.startswith("- ") for ln in lines):
                items = [f"<li>{inline_html(resolve_links(ln[2:], sync_data))}</li>" for ln in lines]
                body_parts.append("<ul>\n" + "\n".join(items) + "\n</ul>")
                return
            if all(re.match(r"^\d+\. ", ln) for ln in lines):
                items = [f"<li>{inline_html(resolve_links(re.sub(r'^\d+\. ', '', ln), sync_data))}</li>" for ln in lines]
                body_parts.append("<ol>\n" + "\n".join(items) + "\n</ol>")
                return
            if all(ln.startswith("> ") for ln in lines):
                txt = resolve_links(" ".join(ln[2:] for ln in lines), sync_data)
                body_parts.append(f"<blockquote><p>{inline_html(txt)}</p></blockquote>")
                return
            txt = resolve_links(" ".join(lines), sync_data)
            body_parts.append(f"<p>{inline_html(txt)}</p>")
            return

        if btype == "fence":
            info = blk["info"]
            body = blk["body"]

            if info == "":
                code = body.replace("{{usuario}}", "TU_USUARIO").replace("{{correo}}", "tu_correo@ejemplo.com")
                body_parts.append(f"<pre><code>{html.escape(code)}</code></pre>")
                return

            if info.startswith("salida "):
                label = resolve_links(info[7:], sync_data)
                body_parts.append(f"<p><strong>{inline_html(label)}:</strong></p>")
                body_parts.append(f"<pre><code>{html.escape(body)}</code></pre>")
                return

            if info.startswith("diagrama "):
                counters["diagrama"] += 1
                fname = f"diagrama-{counters['diagrama']}.png"
                svg, alt, w, h = build_diagram_svg(info[9:], body.splitlines(), parts_svg)
                render_svg_to_png(svg, assets_dir / fname, min(w * 2, 1400), min(h * 2, 1000))
                body_parts.append(
                    f'<figure>\n  <img src="{assets_base_url}/{fname}" alt="{html.escape(alt, quote=True)}">\n'
                    f"  <figcaption>{html.escape(alt)}</figcaption>\n</figure>"
                )
                return

            if info.startswith("recorrido "):
                counters["recorrido"] += 1
                fname = f"recorrido-{counters['recorrido']}.png"
                drawing, steps_str = body.split("\n---\n", 1)
                svg, alt, w, h = build_diagram_svg(info[10:], drawing.splitlines(), parts_svg)
                render_svg_to_png(svg, assets_dir / fname, min(w * 2, 1400), min(h * 2, 1000))
                steps = [
                    f"<li>{inline_html(resolve_links(ln.split(' | ', 1)[1], sync_data))}</li>"
                    for ln in steps_str.splitlines() if " | " in ln
                ]
                body_parts.append(
                    f'<figure>\n  <img src="{assets_base_url}/{fname}" alt="{html.escape(alt, quote=True)}">\n'
                    f"  <figcaption>{html.escape(alt)}</figcaption>\n</figure>"
                )
                body_parts.append("<ol>\n" + "\n".join(steps) + "\n</ol>")
                return

            if info.startswith("captura "):
                counters["captura"] += 1
                fname = f"captura-{counters['captura']}.png"
                alt, captions = bake_capture_png(slug, info, body, assets_dir / fname)
                items = [f"<li>{inline_html(resolve_links(c, sync_data))}</li>" for c in captions]
                body_parts.append(
                    f'<figure>\n  <img src="{assets_base_url}/{fname}" alt="{html.escape(alt, quote=True)}">\n'
                    f"  <figcaption>{html.escape(alt)}</figcaption>\n</figure>"
                )
                body_parts.append("<ol>\n" + "\n".join(items) + "\n</ol>")
                return

            if info.startswith("interactivo "):
                im = re.match(r"^interactivo ([a-z-]+) \| (.+)$", info)
                wname, wtitle = im.groups() if im else ("interactivo", info[12:])
                anchor_url = f"{canonical_url}#{sec_id}"
                if wname == "clasifica":
                    rows = [ln.split(" | ") for ln in body.splitlines() if " | " in ln]
                    items = [
                        f"<li><strong>{inline_html(item)}</strong> → <em>{inline_html(ans)}</em>. {inline_html(why)}</li>"
                        for item, ans, why in rows
                    ]
                    body_parts.append(f"<h3>Ejercicio rápido: {inline_html(wtitle)}</h3>")
                    body_parts.append("<ul>\n" + "\n".join(items) + "\n</ul>")
                    body_parts.append(
                        f'<blockquote><p>💡 <em>Puedes practicar este ejercicio de forma interactiva en la <a href="{anchor_url}">web del curso</a>.</em></p></blockquote>'
                    )
                else:
                    body_parts.append(
                        f'<blockquote><p>🧩 <strong>Simulador interactivo — {inline_html(wtitle)}:</strong> '
                        f'Medium no permite ejecutar simuladores interactivos directamente. '
                        f'<a href="{anchor_url}">Pruébalo gratis en la versión web de este manual</a>.</p></blockquote>'
                    )

    for blk in manual["intro"]:
        render_block(blk, "intro")

    for sec in manual["sections"]:
        body_parts.append(f"<h2>{inline_html(sec['title'])}</h2>")
        for blk in sec["blocks"]:
            render_block(blk, sec["id"])

    # Cierre con Quiz
    quiz_n = manual["quiz_count"]
    min_ok = math.ceil(quiz_n * PASS_RATIO)
    quiz_url = f"{canonical_url}#quiz"

    body_parts.append("<hr>")
    body_parts.append("<h2>Pon a prueba lo que aprendiste</h2>")
    body_parts.append(
        f"<p>Este manual incluye un <strong>quiz interactivo de {quiz_n} preguntas</strong> "
        f"(se aprueba con {min_ok} aciertos) para comprobar tu lectura, ganar estrellas "
        "y desbloquear el siguiente nivel del curso.</p>"
    )
    body_parts.append(f'<p>👉 <strong><a href="{quiz_url}">Hacer el quiz interactivo en la web del curso</a></strong></p>')

    # Navegación y fuentes
    at = order.index(slug)
    nav_links = []
    if at > 0:
        prev_slug = order[at - 1]
        prev_title = all_manuals[prev_slug]["fields"]["titulo"]
        prev_url = sync_data.get(prev_slug, {}).get("mediumUrl") or f"{SITE_URL}/manuales/{prev_slug}/"
        nav_links.append(f'← Anterior: <a href="{prev_url}">{html.escape(prev_title)}</a>')
    nav_links.append(f'<a href="{SITE_URL}/#manuales">Mapa del curso</a>')
    if at + 1 < len(order):
        next_slug = order[at + 1]
        next_title = all_manuals[next_slug]["fields"]["titulo"]
        next_url = sync_data.get(next_slug, {}).get("mediumUrl") or f"{SITE_URL}/manuales/{next_slug}/"
        nav_links.append(f'Siguiente: <a href="{next_url}">{html.escape(next_title)}</a> →')

    sources_html = inline_html(resolve_links(f["fuentes"], sync_data))
    body_parts.append("<hr>")
    body_parts.append("<p><strong>Navegación del curso:</strong> " + " · ".join(nav_links) + "</p>")
    body_parts.append(f"<p><em>{sources_html}</em></p>")

    # HTML semántico puro optimizado específicamente para https://medium.com/p/import
    page_html = f"""<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title>{html.escape(f['titulo'])}</title>
  <meta name="description" content="{html.escape(f['descripcion'], quote=True)}">
  <link rel="canonical" href="{canonical_url}">
  <meta property="og:type" content="article">
  <meta property="og:title" content="{html.escape(f['titulo'], quote=True)}">
  <meta property="og:description" content="{html.escape(f['descripcion'], quote=True)}">
  <meta property="og:image" content="{cover_url}">
  <style>
    body {{ max-width: 720px; margin: 40px auto; padding: 0 20px; font: 18px/1.7 Georgia, serif; color: #242424; }}
    h1, h2, h3, .subtitle {{ font-family: system-ui, -apple-system, sans-serif; }}
    h1 {{ font-size: 38px; line-height: 1.15; margin: 0 0 10px; }}
    .subtitle {{ font-size: 21px; line-height: 1.35; color: #6b6b6b; margin: 0 0 24px; }}
    h2 {{ font-size: 26px; margin: 36px 0 12px; }}
    h3 {{ font-size: 20px; margin: 24px 0 8px; }}
    figure {{ margin: 24px 0; }}
    figure img {{ max-width: 100%; height: auto; display: block; border-radius: 6px; }}
    figcaption {{ text-align: center; font: 14px/1.4 system-ui, sans-serif; color: #6b6b6b; margin-top: 8px; }}
    pre {{ background: #f2f2f2; padding: 16px; border-radius: 6px; overflow-x: auto; font: 14px/1.5 ui-monospace, monospace; }}
    code {{ background: #f2f2f2; padding: 2px 5px; border-radius: 3px; font: .88em ui-monospace, monospace; }}
    pre code {{ background: none; padding: 0; }}
    blockquote {{ border-left: 3px solid #242424; margin: 20px 0; padding: 4px 0 4px 20px; font-style: italic; }}
    hr {{ border: 0; border-top: 1px solid #e5e5e5; margin: 32px 0; }}
    a {{ color: #1a8917; }}
  </style>
</head>
<body>
<main>
  <article>
    <header>
      <h1>{html.escape(f['titulo'])}</h1>
      <p class="subtitle">{html.escape(f['descripcion'])}</p>
    </header>
    <figure>
      <img src="{cover_url}" alt="{html.escape(cover_alt, quote=True)}">
      <figcaption>{html.escape(cover_caption)}</figcaption>
    </figure>
    {"\n    ".join(body_parts)}
  </article>
</main>
</body>
</html>
"""

    info = {
        "level": level_num,
        "module": stage["titulo"],
        "listName": list_name,
        "title": f["titulo"],
        "importUrl": import_url,
        "canonicalUrl": canonical_url,
        "tags": tags,
        "imagesCount": 1 + counters["diagrama"] + counters["recorrido"] + counters["captura"],
    }
    return page_html, info


def build_dashboard(stages: list[dict], order: list[str], all_manuals: dict[str, dict], sync_data: dict) -> str:
    sections_html = []
    for st_idx, st in enumerate(stages, 1):
        list_name = f"Módulo {st_idx}: {st['titulo']}"
        tags_str = ", ".join(STAGE_TAGS.get(st["titulo"], ["Programación", "Aprende A Programar"]))
        rows = []
        for slug in st["manuales"]:
            lvl = order.index(slug) + 1
            title = all_manuals[slug]["fields"]["titulo"]
            import_url = f"{SITE_URL}/medium/{slug}/"
            entry = sync_data.get(slug, {})
            status = entry.get("status", "pending")
            medium_url = entry.get("mediumUrl", "")
            img_count = entry.get("imagesCount", 1)
            badge = (
                f'<a class="badge ok" href="{html.escape(medium_url, quote=True)}" target="_blank" rel="noopener">Publicado</a>'
                if status == "published" and medium_url
                else '<span class="badge">Pendiente</span>'
            )
            rows.append(
                f"<tr>"
                f"<td><strong>{lvl:02d}</strong></td>"
                f'<td><a href="./{slug}/">{html.escape(title)}</a> <small>({img_count} img)</small></td>'
                f"<td>{badge}</td>"
                f'<td class="actions">'
                f'<button type="button" data-copy="{html.escape(import_url, quote=True)}">Copiar URL import</button> '
                f'<button type="button" class="sec" data-copy="{html.escape(tags_str, quote=True)}">Copiar tags</button>'
                f"</td>"
                f"</tr>"
            )
        sections_html.append(
            f"<section><h2>{html.escape(list_name)}</h2>"
            f'<p class="tags">Tags sugeridos: <code>{html.escape(tags_str)}</code></p>'
            f'<table><thead><tr><th>#</th><th>Manual</th><th>Estado</th><th>Acciones</th></tr></thead>'
            f'<tbody>{"".join(rows)}</tbody></table></section>'
        )

    return f"""<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title>Panel de importación a Medium — Aprende a programar</title>
  <style>
    body {{ max-width: 1020px; margin: 32px auto; padding: 0 20px; font: 15px/1.5 system-ui, -apple-system, sans-serif; color: #0c2b23; background: #f8faf9; }}
    header {{ background: #0c2b23; color: #e6f5ec; padding: 24px 28px; border-radius: 12px; margin-bottom: 24px; }}
    header h1 {{ margin: 0 0 8px; font-size: 26px; }}
    header p {{ margin: 0 0 14px; color: #c5dbd0; }}
    .cta {{ display: inline-block; background: #ffc629; color: #0c2b23; text-decoration: none; font-weight: 700; padding: 10px 18px; border-radius: 7px; }}
    section {{ background: #fff; border: 1px solid #dce6e0; border-radius: 10px; padding: 18px 22px; margin-bottom: 20px; }}
    h2 {{ margin: 0 0 4px; font-size: 20px; }}
    .tags {{ margin: 0 0 12px; color: #40594f; font-size: 13px; }}
    table {{ width: 100%; border-collapse: collapse; }}
    th, td {{ text-align: left; padding: 9px 10px; border-bottom: 1px solid #edf2ef; vertical-align: middle; }}
    th {{ font-size: 12px; text-transform: uppercase; letter-spacing: .04em; color: #40594f; }}
    a {{ color: #0c2b23; }}
    small {{ color: #64748b; }}
    .badge {{ display: inline-block; padding: 3px 9px; border-radius: 99px; font-size: 12px; font-weight: 700; background: #fef3c7; color: #92400e; text-decoration: none; }}
    .badge.ok {{ background: #dcfce7; color: #166534; }}
    .actions {{ white-space: nowrap; }}
    button {{ background: #0c2b23; color: #fff; border: 0; border-radius: 6px; padding: 6px 11px; font-size: 13px; font-weight: 600; cursor: pointer; }}
    button.sec {{ background: #e9f7ef; color: #0c2b23; }}
    button:hover {{ filter: brightness(1.08); }}
  </style>
</head>
<body>
<header>
  <h1>Importación a Medium — Aprende a programar</h1>
  <p>Haz clic en <strong>Copiar URL import</strong> en el manual que quieras publicar, abre el importador oficial de Medium y pega la URL. Medium traerá el título, subtítulo, todas las imágenes PNG con sus pies de foto, el código y la Canonical URL automáticamente.</p>
  <a class="cta" href="https://medium.com/p/import" target="_blank" rel="noopener">Abrir medium.com/p/import →</a>
</header>
{"".join(sections_html)}
<script>
document.querySelectorAll('button[data-copy]').forEach(btn => {{
  btn.addEventListener('click', async () => {{
    await navigator.clipboard.writeText(btn.dataset.copy);
    const old = btn.textContent;
    btn.textContent = '¡Copiado!';
    setTimeout(() => btn.textContent = old, 1200);
  }});
}});
</script>
</body>
</html>
"""


def main() -> None:
    parser = argparse.ArgumentParser(description="Genera medium/ para medium.com/p/import.")
    parser.add_argument("--status", action="store_true", help="Muestra estado de sincronización")
    parser.add_argument("--mark-published", nargs=2, metavar=("SLUG", "MEDIUM_URL"), help="Registra URL publicada en Medium")
    args = parser.parse_args()

    sync_data = load_sync()

    if args.mark_published:
        slug, url = args.mark_published
        entry = sync_data.get(slug, {})
        entry["status"] = "published"
        entry["mediumUrl"] = url
        entry["publishedAt"] = datetime.now(timezone.utc).strftime("%Y-%m-%d")
        sync_data[slug] = entry
        save_sync(sync_data)
        print(f"Marcado como publicado: {slug} -> {url}")
        return

    stages = json.loads((ROOT / "contenido" / "orden.json").read_text(encoding="utf-8"))
    parts_svg = (ROOT / "contenido" / "piezas.svg").read_text(encoding="utf-8")
    order = [slug for st in stages for slug in st["manuales"]]
    all_manuals = {slug: parse_manual(slug) for slug in order}

    if args.status:
        for st_idx, st in enumerate(stages, 1):
            for slug in st["manuales"]:
                lvl = order.index(slug) + 1
                cur_hash = compute_hash(slug, st_idx, lvl)
                prev = sync_data.get(slug)
                if not prev:
                    state = "NEW"
                elif prev.get("sourceHash") != cur_hash:
                    state = "OUTDATED"
                else:
                    state = prev.get("status", "ready").upper()
                print(f"{lvl:02d}. {slug:<28} [{state}]")
        return

    for st_idx, st in enumerate(stages, 1):
        for slug in st["manuales"]:
            lvl = order.index(slug) + 1
            cur_hash = compute_hash(slug, st_idx, lvl)
            prev = sync_data.get(slug, {})

            page_html, info = build_import_page(
                all_manuals[slug], st, st_idx, lvl, order, all_manuals, parts_svg, sync_data
            )
            page_file = MEDIUM_DIR / slug / "index.html"
            page_file.parent.mkdir(parents=True, exist_ok=True)
            page_file.write_text(page_html, encoding="utf-8")

            prev_status = prev.get("status")
            new_status = "needs_update" if prev_status == "published" and prev.get("sourceHash") and prev.get("sourceHash") != cur_hash else (prev_status or "ready")
            sync_data[slug] = {
                **info,
                "sourceHash": cur_hash,
                "status": new_status,
                "mediumUrl": prev.get("mediumUrl", ""),
            }

    save_sync(sync_data)
    dashboard = build_dashboard(stages, order, all_manuals, sync_data)
    (MEDIUM_DIR / "index.html").write_text(dashboard, encoding="utf-8")
    print(f"Generados {len(order)} manuales en medium/ + panel medium/index.html")


if __name__ == "__main__":
    main()
