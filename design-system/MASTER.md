# MD Stoffering - ontwerpregels (master)

Gebruik dit bestand als bron voor elke volgende pagina.

## Design Read
Homepage van een lokaal vloerenbedrijf voor huiseigenaren. Industrieel-redactionele stijl (referentie: Epiclay-screenshot) op een Swiss-raster, in de merkkleuren van de oude site.
Dials (taste-skill): variance 7, motion 5, density 3.

## Kleur (één accent)
Alleen licht thema (keuze klant, 2026-10-10). Geen dark mode.

| Token | Waarde |
|---|---|
| --bg | #F3F4F1 |
| --surface | #FFFFFF |
| --ink | #1A1B19 |
| --muted | #575756 (merkgrijs) |
| --accent | #95C11F (merkgroen) |
| --on-accent | #1A1B19 |

Groen nooit als tekstkleur op licht (te weinig contrast). Wel als vlak met donkere tekst.

## Typografie
Overgenomen van de Albion-referentie (albion-template.webflow.io), op verzoek klant 2026-10-10.
- Eén font: Barlow (Google Fonts) 400/500/600.
- Koppen: zinsstijl (geen hoofdletters), gewicht 500, tracking -0.02em, line-height 1.0-1.07. Hero ~70px, h2 ~55px.
- Labels (nav, knoppen, dienstlinks, footer-titels): 14px, 600, HOOFDLETTERS, tracking 0.11em (Albion 1.5px).
- Body: 17px, line-height 1.65.
- Kop in hero: max 2 regels op desktop.

## Logo
- `assets/img/logo.svg`: uitgeknipt logo zonder grijze zeshoek; STOFFERING en streepjes in merkgrijs #575756. Strak bijgesneden viewBox.
- Origineel met zeshoek: `assets/img/logo-zeshoek-origineel.svg` (niet gebruiken op de site).

## Vorm
- Radius 0 overal. Lijnen 1.5px in ink.
- Schuine hoek (`--cut`) op één hoek van grote beelden en het contactvlak: knipoog naar het zeshoekige logo.
- Iconen: Phosphor regular.

## Opbouw homepage (Albion-stijl, eigen volgorde)
1. Hero: twee foto's, witte zwevende balk, witte kop + dienstenstrip.
2. Uitgelicht: eyebrow + kop links, knop rechts, drie staande beelden met categorie, titel en pijl (Albion 'Featured projects'). Geen projectclaims: titels beschrijven de toepassing.
2a. Waarom MD Stoffering (donker paneel): links kop + witte lead + alinea (tekst oude site) + knop 'Start een project' + 'Liever bellen?'; rechts één foto (eettafel op visgraat) met schuine hoek. Geen tabs of extra foto's (keuze klant).
2a'. Een greep (licht paneel): grote lijst met PVC, Egaliseren, Trapbekleding, Tapijt; de actieve dienst (hover/focus) krijgt een groen streepje, schuift in en toont een korte beschrijving; rechts één grote zeshoekfoto met groene zeshoek erachter die meewisselt. Mobiel: kleine zeshoek-thumbnails in de lijst, alle beschrijvingen zichtbaar.
2b. Als je kiest voor MD Stoffering (wit paneel): kop + intro + 5 voordelen met groene vinkjes links, staande foto (gang met houten vloer) rechts met overlappende groene CTA-tegel 'Benieuwd wat wij voor jou kunnen betekenen?' + Contact. Inhoud uit de oude site.
2c. Merken (licht paneel): kop + korte tekst links, rechts een lopende band over twee banen: boven van rechts naar links, onder van links naar rechts; rechtsonder eruit = na ~3,6 s rechtsboven erin. Elk logo bestaat één keer, dus nooit dubbel in beeld; de enige marquee op de pagina; pauzeert bij hover, logo kleurt op met groene onderlijn. Bij 'minder beweging' een stilstaand raster. Alle zes logo's van de oude site.
2d. Footer (id="contact"): donker blok, vier kolommen (logo-wit + tekst, contact met groene iconen, 'Ga direct naar'-links met groene onderlijn bij hover, social-knoppen), onderbalk met copyright, algemene voorwaarden (pdf oude site) en 'Naar boven'.
3. Diensten: raster van 7 fotokaarten + 1 groene CTA-kaart (4 kolommen).
4. Werkwijze: donker blok (enige donkere sectie), foto links, 3 genummerde stappen rechts.
5. Fotoband: 3 vierkante foto's.
6. Merken: 6 logo's op lichte tegels.
7. Contact: foto links, groen paneel rechts met gegevens.
8. Footer: donker, 4 kolommen, wit logo (`logo-wit.svg`).

Panelen: witte of lichte blokken met `--frame` ertussen op een iets donkerder paginarand (#E9EBE6). Eyebrow (streepje + label) maximaal 2x per pagina.

## 404-pagina
- `404.html`: zelfde header/footer, hero-frame met vers gegoten egalisatielaag, kop 'Hier ligt nog geen vloer', omlijnde '404', knop naar homepage + telefoon, strip met snelle links. Alle paden absoluut (`/assets/...`, `/#...`) omdat de pagina op elke URL kan verschijnen. noindex.

## Componenten
- Header: witte balk van 68px die over de hero-foto's zweeft (niet sticky). De foto's lopen bijna tot de schermrand (`--frame`), de balk is smaller (`--max` 1200px) zodat de foto's links en rechts uitsteken. Logo links, nav rechts, groen Contact-blok als afsluiter (Albion).
- Hero-tekst en dienstenstrip lijnen uit met de linkerrand van de balk (`--bar-inset`). Geen 'Start een project'-knop in de hero.
- Hero: foto's met donkere waas, witte kop en intro linksonder op de hoofdfoto, lichte Ken Burns-zoom bij laden.
- Dienstenstrip in wit over de onderkant van de hero-foto's: label + pijl + onderlijn (Albion).
- Omrande labels (tags-line) in de intro, zoals in de Epiclay-referentie.
- Ronde draaiende badge met tekst "Start een project".
- Horizontale rail voor de 7 diensten met vorige/volgende-knoppen.

## Copy (stop-slop)
- Eén CTA-label voor offerte/contact: "Start een project".
- Geen em-dashes, geen versterkende bijwoorden, actieve zinnen, "je" als aanspreekvorm.
- Alleen feiten die op de oude site staan (merken, diensten, openingsinfo).

## Beweging
- Hero: gestaffelde entree. Secties: onthullen via IntersectionObserver.
- Hover: beeldzoom, pijl verschuift, vlakken kleuren groen.
- Alles uit bij prefers-reduced-motion.

## Video (Remotion)
- Map `video/` is een Remotion-project. Compositie `Hero` (1600x1000, 30 fps, 17 s): vier foto's met langzame zoom en overvloeiers, het einde vloeit terug naar foto 1 zodat de clip naadloos loopt.
- Renderen: `cd video && npx remotion render Hero ../assets/video/hero.mp4 --codec=h264 --crf=27 --muted` (gebruikt de geïnstalleerde Chrome, zie remotion.config.ts). Preview: `npx remotion studio`.
- Staat op dit moment NIET op de site (klant, 2026-10-14): de hero toont vast `hero-woonkamer` (visgraatvloer, open haard, gele fauteuil; bron MD_Stoffering-Vinyl-03.jpg). De render `assets/video/hero.mp4` blijft beschikbaar.
- Header komt bij het laden van boven in beeld (keyframe `drop`, 0,55 s na de foto's).

## Beeld
Foto's komen uit de WordPress-mediabibliotheek van mdstoffering.nl (assets/img), als WebP in twee breedtes met srcset.
