# MD Stoffering - ontwerpregels (master)

Gebruik dit bestand als bron voor elke volgende pagina. Geldt voor de branch `development` (redesign; op 2026-11-14 omgezet naar de lichte, rechte stijl van het Tiron-voorbeeld). `main` bevat nog het vorige ontwerp (Albion-stijl).

## Design Read
Homepage van een lokaal vloerenbedrijf voor huiseigenaren. Doel van het redesign: duidelijk anders en rijker dan de oude site, zodat de klant de meerwaarde ziet.
Inspiratie: de hero van het Tiron-concept (screenshot van de klant, 2026-11-14), niet gekopieerd. Overgenomen als principe: lichte pagina, dunne groene lijnen, rechte hoeken, grote titel in hoofdletters met daarnaast een korte regel met cursieve groene woorden en een omlijnde knop, daaronder een foto over de volle breedte.
Eigen identiteit: bosgroen + merk-lime, Archivo, het vloerenvak als beeldtaal (visgraat) en het woordmerk "MD Stoffering" als opening (hero) en afsluiting (footer).
Dials (taste-skill): variance 5, motion 4, density 3.

## Kleur
| Token | Waarde | Gebruik |
|---|---|---|
| --paper | #F3F4EE | pagina-achtergrond, formulierpaneel |
| --surface | #FFFFFF | invoervelden |
| --frame | #1D3A2C | bosgroen: de band "Start een project", resultaat van de vloerwijzer, gevulde knoppen, gekozen opties |
| --green | #2E6A4C | cursieve accentwoorden, kleine titels in de footer, hover (5.8:1 op paper) |
| --ink | #131B16 | tekst |
| --muted | #56615A | secundaire tekst (6.1:1 op paper) |
| --accent | #A7C957 | merk-lime: blokje voor een label, vinkjes, knop en cursief op groen, focusrand. Wisselen met `python3 scripts/kleur.py` |
| --rule | groen 50% | de dunne lijn onder de header en tussen secties |

Lime nooit als tekstkleur op licht. Alleen licht thema (keuze klant).

## Typografie
Eén familie: Archivo (variabel: breedte en gewicht, met cursief).
- Titels (`.hero-title`, `.h2`): 500, hoofdletters, tracking -0.03em, regelhoogte .9, eindigen op een punt ("Diensten.").
- Korte regel (`.kicker`): 400, breedte 112%, hoofdletters; de woorden die ertoe doen in `<em>` (cursief + groen, op groen lime).
- Statement en lopende tekst: gewone schrijfwijze, 400. Body 17px.
- Labels, navigatie, knoppen en links: 13px, 500, hoofdletters, tracking .06-.07em.

## Vorm
- Rechte hoeken overal (geen radius). Knoppen zijn omlijnde rechthoeken; hover vult ze groen.
- Zijmarge `--edge` (14-32px), ook op grote schermen; `.shell` stopt pas bij 2560px. Foto's lijnen uit met de tekst.
- Secties (`.sec`) worden gescheiden door één dunne groene lijn, niet door kaarten of vlakken. De enige vlakken: de groene band "Start een project" (volle breedte), het groene resultaat van de vloerwijzer en de visgraattegel bij de diensten.
- Elke sectie opent met `.sec-head`: grote titel links, korte regel rechts.
- Tekstbreedte begrenzen met `max-width` in ch/em, niet met een smalle container.
- Geen verlopen (gradients) over foto's, geen tekst of blokken op foto's.
- Geen zeshoek (hoort bij de oude site).

## Rust (keuze klant, 2026-11-13)
De klant vond eerdere versies te druk: "lastig om te bepalen waar je eerst naar moet kijken". Daarom:
- Eén blikvanger per sectie: een kop, een foto of een vlak.
- Foto's blijven schoon; de naam staat eronder.
- Geen omlijnde pil-labels en geen iconen in gekleurde cirkels. Een label is kleine tekst met een lime blokje (`.eyebrow`), maximaal drie per pagina.
- Eén knop per scherm; verdere acties zijn tekstlinks met een lijn eronder (`.link`).
- Liever een sectie samenvoegen of schrappen dan een nieuwe toevoegen.

## Beeldtaal
- Visgraat: `assets/img/patroon-visgraat.svg` (witte lijnen), in de tegel naar de vloerwijzer en op het groene vlak van de 404-pagina. Verder geen patronen.
- Logo: `logo.svg` (header), `logo-wit.svg` (laadscherm), `logo-md.svg` (alleen het MD-beeldmerk: favicon en woordmerk in de footer).
- Merklogo's (jpg met witte achtergrond) staan met `mix-blend-mode: multiply` op de lichte pagina.

## Opbouw homepage
1. Header: logo, 5 tekstlinks in hoofdletters (Diensten, Vloerwijzer, Over ons, Vragen, Contact), rechts "Bel 06 - 20667238" als onderstreepte link; dunne lijn eronder. Sticky. Mobiel (<1140px): omlijnde menuknop, paneel met de links onder elkaar en de knop "Start een project".
2. Hero: op één rij de titel "MD Stoffering.", de regel "Samen *maken* we jouw vloer *af.*" en de omlijnde knop "Start een project"; daaronder de foto van de woonkamer over de volle breedte tot onderaan het scherm. Onder 1140px staat de titel op een eigen regel, onder 720px alles onder elkaar.
3. Over ons (#over): label, statement met cursieve woorden en de vijf punten van de oude site; foto van de bedrijfsbus ernaast.
4. Merken: strook tussen twee lijnen met label en 6 logo's in grijstinten.
5. Diensten (#diensten): 7 foto's met de naam en een pijl eronder + een groene visgraattegel naar de vloerwijzer. Ankers #dienst-*.
6. Uitgelicht: PVC en Trapbekleding naast elkaar; foto boven, kop, twee zinnen en een tekstlink onder.
7. Vloerwijzer (#vloerwijzer): keuzes (omlijnde vakjes) links, foto + groen resultaat met lime knop rechts. Scores en redenen in main.js, afkomstig uit de oude site.
8. Vragen (#vragen): telefoonregel links, vijf regels met lijnen (`<details name="faq">`) rechts.
9. Start een project (groene band, #start): contact links, formulier met dienst-vakjes in een licht paneel rechts. Verstuurt nu via mailto (geen backend); `data-start` vinkt de dienst alvast aan.
10. Footer (#contact): tagline, contact, adres, diensten, socials, groot woordmerk (MD-beeldmerk + "STOFFERING" in Archivo).

## Copy (stop-slop)
- Eén CTA-label: "Start een project" (naar #start).
- Geen em-dashes, geen versterkende bijwoorden, actieve zinnen, "je" als aanspreekvorm.
- Alleen feiten van de oude site. Geen verzonnen cijfers of projecten; de meeste foto's zijn sfeerbeelden van leveranciers.

## Beweging
- Laadscherm (groen, logo + lime lijn), hero-entree, header zakt in beeld (fill backwards, zodat er geen transform achterblijft).
- Onthullen via IntersectionObserver. Hover: foto zoomt licht, tekst en pijl kleuren groen.
- Alles uit bij prefers-reduced-motion.

## 404-pagina
`404.html`: zelfde header/footer en dezelfde hero-rij ("404." + "Hier ligt nog *geen vloer.*" + knop naar de homepage), met een groen visgraatvlak in plaats van de foto. Absolute paden. noindex.
`index.html` en `404.html` delen header en footer; pas ze in beide aan.

## Video (Remotion)
Map `video/` bevat een Remotion-project met compositie `Hero`. Staat niet op de site (keuze klant). Render: `assets/video/hero.mp4`.

## Lokaal draaien
`python3 scripts/serve.py 4175` (development) en `python3 scripts/serve.py 4174 ../md-stoffering-main` (main-worktree). De server stuurt no-store en toont 404.html.
