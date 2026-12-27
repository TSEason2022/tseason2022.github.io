"""Static MathML for research pages. The normal build only reads the cache."""
from functools import lru_cache
import json
from pathlib import Path
import re
from xml.etree import ElementTree as ET

DIRECTORY = Path(__file__).resolve().parent
CACHE = DIRECTORY / "formulas.json"
TEX = re.compile(r"\\\((.+?)\\\)([,.]?)|\\\[(.+?)\\\]")


@lru_cache(maxsize=1)
def formulas():
    return json.loads(CACHE.read_text(encoding="utf-8"))


def typeset(source):
    def replace(match):
        inline, punctuation, display = match.groups()
        expr = (inline or display).strip()
        if expr not in formulas():
            raise ValueError(f"Missing MathML for {expr!r}. Refresh formulas per _src/README.md.")
        style = ' class="math-display"' if display else ''
        math = f'<math{style}>{formulas()[expr]}</math>'
        if punctuation:
            return f'<span class="math-inline">{math}{punctuation}</span>'
        return math

    return TEX.sub(replace, source)


def convert_formula(tex):
    # Only the optional refresh step needs latex2mathml.
    from latex2mathml.converter import convert
    markup = convert(tex).replace(' xmlns="http://www.w3.org/1998/Math/MathML"', '')
    row = ET.fromstring(markup)[0]
    for node in row.iter():
        # Make function names upright and avoid operator spacing before parentheses.
        if node.text in ("min", "max", "log"):
            node.tag = "mi"
        elif node.text == "~":
            node.tag, node.text = "mo", "∼"
        elif node.get("mathvariant") == "double-struck" and node.text == "E":
            node.attrib.clear()
            node.text = "𝔼"
        elif node.text == "¯":
            node.set("stretchy", "false")
        elif node.text == "/":
            node.set("lspace", "0.05em")
            node.set("rspace", "0.05em")
        elif node.tag == "msqrt" and "".join(node.itertext()) == "e":
            # Reserve the height of a capital so the bar clears the italic e.
            node.set("class", "math-root")
            node[0].insert(0, ET.Element("mspace", height="0.65em"))
            node[0].append(ET.Element("mspace", width="0.06em"))
        elif node.text == "-":
            node.text = "−"
    return ET.tostring(row, encoding="unicode")


if __name__ == "__main__":
    sources = [path.read_text(encoding="utf-8") for path in DIRECTORY.rglob("*.html")]
    for record in json.loads((DIRECTORY / "publications.json").read_text(encoding="utf-8")):
        sources.extend(record.get("card_highlights", ()))
        sources.extend(record.get(key, "") for key in ("intro", "summary"))
    expressions = {(m[1] or m[3]).strip() for source in sources for m in TEX.finditer(source)}
    expressions.update({"(n,n-1)", "(n,n-2)"})  # also appear in the QRAC title
    data = {expr: convert_formula(expr) for expr in sorted(expressions)}
    CACHE.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Prepared {len(data)} formulas.")
