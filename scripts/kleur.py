#!/usr/bin/env python3
"""Wissel de accentkleur (groen) van de site, inclusief de logo's.

Gebruik:  python3 scripts/kleur.py origineel   -> #95C11F (kleur van de oude site)
          python3 scripts/kleur.py nieuw       -> #A7C957
          python3 scripts/kleur.py lichtgroen  -> #99D98C
          python3 scripts/kleur.py '#aabbcc'   -> een eigen kleur
"""
import re, sys, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
KLEUREN = {"origineel": "#95C11F", "nieuw": "#A7C957", "lichtgroen": "#99D98C"}
keuze = sys.argv[1] if len(sys.argv) > 1 else "origineel"
nieuw = KLEUREN.get(keuze, keuze).upper()
if not re.fullmatch(r"#[0-9A-F]{6}", nieuw):
    sys.exit("Geef 'origineel', 'nieuw' of een hex-kleur zoals #99d98c")

css = ROOT / "assets/css/styles.css"
t = css.read_text()
t, n = re.subn(r"(--accent:\s*)#[0-9a-fA-F]{6}", rf"\g<1>{nieuw.lower()}", t)
css.write_text(t); print(f"styles.css: {n} regel(s) aangepast")

for svg in (ROOT / "assets/img").glob("logo*.svg"):
    s = svg.read_text()
    s2, n = re.subn(r"\.st2\{fill:#[0-9a-fA-F]{6};\}", f".st2{{fill:{nieuw};}}", s)
    if n: svg.write_text(s2); print(f"{svg.name}: groen -> {nieuw}")
print("Klaar. Herlaad de pagina (soms met shift-reload voor het logo).")
