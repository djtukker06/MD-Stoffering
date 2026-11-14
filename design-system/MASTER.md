# MD Stoffering - ontwerpregels (master)

Gebruik dit bestand als bron voor elke volgende pagina. Geldt voor het redesign (op 2026-11-14 omgezet naar een hero naar voorbeeld van Northwest Flooring; daarvoor de lichte, rechte Tiron-stijl). `main` bevat nog het vorige ontwerp (Albion-stijl).

## Design Read
Homepage van een lokaal vloerenbedrijf voor huiseigenaren. Doel van het redesign: duidelijk anders en rijker dan de oude site, zodat de klant de meerwaarde ziet.
Inspiratie: de hero van Northwest Flooring (Framer-template 'Flooring Company', nwflooring.framer.website), gekozen door de ontwerper op 2026-11-14 uit het inspiratieonderzoek. Overgenomen als principe, niet als kopie: één grote foto in een afgerond kader dat bijna het hele scherm vult, linksonder een grote kop in gewone schrijfwijze, twee regels tekst en één gevulde knop; rechtsonder een witte kaart met een materiaalfoto die wisselt.
De rest van de site sluit daarop aan: dezelfde koppen, dezelfde afgeronde hoeken, de witte kaart uit de hero als vorm voor de diensten en de vragen, en twee donkergroene kaarten (over ons, contact) in de vorm van het herokader.
Eigen identiteit: bosgroen + merk-lime, Onest, visgraat achter de tekst over ons en op de 404, het woordmerk "MD Stoffering" in de footer.
Dials (taste-skill): variance 5, motion 4, density 3.

## Kleur
| Token | Waarde | Gebruik |
|---|---|---|
| --paper | #F3F4EE | pagina-achtergrond, formulierpaneel |
| --surface | #FFFFFF | kaarten (hero, diensten, vragen), merkenbalk, invoervelden, keuzevakjes |
| --frame | #1D3A2C | bosgroen: over ons, contact, advieskaart bij diensten, gevulde knoppen, gekozen opties |
| --green | #2E6A4C | hover en links op licht (5.8:1 op paper) |
| --ink | #131B16 | tekst |
| --muted | #56615A | secundaire tekst (6.1:1 op paper) |
| --accent | #A7C957 | merk-lime: woorden in de kop over ons, vinkjes, scheidingstekens, lijn onder contactlinks, focusrand. Wisselen met `python3 scripts/kleur.py` |
| --on-frame | wit 78% | lopende tekst op bosgroen |

Lime nooit als tekstkleur op licht. Alleen licht thema (keuze klant).

## Typografie
Eén familie: Onest (variabel, 300-600), het font van het Northwest-voorbeeld. Gekozen op 2026-11-14 na vergelijking met Archivo, Figtree en Albert Sans in de hero: iets ronder en zachter dan Archivo.
- Koppen (`.hero-title`, `.h2`, `.about-title`): 400, gewone schrijfwijze, tracking -0.03em, regelhoogte 1-1.05, zonder punt aan het eind.
- Korte tekst bij een kop (`.sec-intro`): ~18px, muted.
- Knoppen, links, navigatie, veldlabels en footertitels: gewone schrijfwijze, 15px, 450-500.
- Body 17px.
- **Geen eyebrows en geen nummering** (keuze klant, 2026-11-14): geen kleine gespatieerde labels boven koppen, geen 01-05 in menu of secties. De kop draagt de sectie. Ook geen hoofdletters in labels van formulieren of footer.

## Vorm
- Afgeronde hoeken in drie maten: `--r-lg` 18px (hero-kader, groene kaarten, merkenbalk, 404-vlak), `--r` 10px (kaarten, vragen, formulier), `--r-sm` 6px (knoppen, keuzevakjes, velden, foto in een kaart).
- Zijmarge `--edge` (14-32px), ook op grote schermen; `.shell` stopt pas bij 2560px.
- Ruimte tussen secties: `--sec` (64-128px), ook boven de footer.
- Geen lijnen tussen secties; ritme komt van ruimte en van de afwisseling licht / wit / groen.
- Kaart (`.tile`): wit, 10px binnenrand, foto met kleine radius, naam met pijl, één regel tekst. Zelfde vorm in de hero (`.hero-slide`) en bij de diensten. Hover: schaduw `--shade`, 2px omhoog, foto zoomt licht.
- Tekstbreedte begrenzen met `max-width` in ch/em.
- Geen zeshoek (hoort bij de oude site).

## Rust (keuze klant, 2026-11-13)
- Eén blikvanger per sectie: een kop, een foto of een vlak.
- Foto's blijven schoon. **Uitzondering: de hero**, waar de tekst op de foto staat zoals in het Northwest-voorbeeld, met een laag die niet mag opvallen (`.hero-frame::before`): een dunne, gelijke tint over de hele foto (12%) plus een schaduw linksonder die in kleine stappen uitloopt, en een zachte tekstschaduw. Op mobiel een verloop van onder. De foto mag nergens zichtbaar 'wegvagen' (keuze klant, 2026-11-14).
- Geen omlijnde pil-labels en geen iconen in gekleurde cirkels.
- Eén knop per scherm; verdere acties zijn tekstlinks.
- Liever een sectie samenvoegen of schrappen dan een nieuwe toevoegen.

## Paginaverloop (2026-11-14)
Hero > Diensten (wat doen jullie) > Over ons (wie zijn jullie) > Merken (waarmee) > Vragen > Contact > Footer.
Geschrapt: laadscherm, Uitgelicht, de vloerwijzer (keuze klant: "mag helemaal weg en hoeft niet terug te komen"), eyebrows en nummering, dubbele contactgegevens in de footer, lege social-links.

## Opbouw homepage
1. Header (76px, sticky): logo links; rechts Diensten, Over ons, Vragen, Contact, een verticale lijn en het telefoonnummer. Lijn onder de header pas na scrollen; de link van de sectie waarin je bent houdt zijn lijn. Mobiel (<1140px): telefoon + menuknop met paneel en de knop "Start een project". Onder 400px wordt het telefoonnummer een icoonknop.
2. Hero: kader met `hero-woonkamer` tot onderaan het scherm. Linksonder kop "Samen maken we jouw vloer af" (2 regels), één zin van 2 regels ("Wij leggen vloeren, bekleden trappen en leveren raamdecoratie. Uit Vriezenveen, op afspraak.") en de knop "Start een project" in lime (`.btn-lime`, keuze klant; elders blijft de knop bosgroen). Rechtsonder de witte kaart met PVC in visgraat, Trapbekleding en Tapijt (wisselt elke 5 s, pijltje naar links en rechts onder de kaart in plaats van bolletjes, pauzeert bij aanwijzen/focus, stil bij minder beweging). Onder 760px verdwijnt de kaart en wordt de kop kleiner, zodat hij op twee regels blijft.
3. Diensten (#diensten): kop en korte regel **in het midden**; 7 witte kaarten met foto, naam en één regel + een groene advieskaart ("Twijfel je nog? Je krijgt persoonlijk advies op maat.") naar het formulier. Een kaart opent het formulier met die dienst aangevinkt. Ankers #dienst-*.
4. Over ons (#over): donkergroene kaart. Links de foto van de bus tot de rand van de kaart, rechts kop "Je ziet ons vaker bij jou voor de deur *dan in de winkel*" (laatste deel in lime), een korte alinea (al jaren, raamdecoratie maakt het compleet, op afspraak langskomen aan het Westeinde, daarna rijdt de bus naar jou), drie punten met lime vinkjes en onderaan "Westeinde 94 / Vriezenveen / uitsluitend op afspraak". Achter de tekst een zachte visgraat (6%).
5. Merken: witte balk direct onder de groene kaart; links "Wij werken samen met deze merken", rechts een lopende band met de 6 logo's in kleur (JS kopieert de rij voor een naadloze lus; pauzeert bij aanwijzen; zachte vervaging aan de randen). Bij minder beweging staan de logo's stil in een rij.
6. Vragen (#vragen): links kop "Veelgestelde vragen" met de belregel (blijft staan tijdens scrollen), rechts vijf witte kaarten (`<details name="faq">`, één tegelijk open) met plus die draait. Het antwoord schuift open en dicht (hoogte + doorzichtigheid, 0,42 s, Web Animations in main.js); JS haalt `name` weg en regelt zelf dat er één open staat, anders sluit de browser de vorige zonder animatie. Zonder JS of bij minder beweging: gewoon open/dicht.
7. Contact (#start): donkergroene kaart; links kop "Start een project", korte regel en een lijst Bellen / Mailen / Langskomen (met werktijden en "uitsluitend op afspraak"), rechts het formulier in een licht paneel. Verstuurt via mailto (geen backend); `data-start` vinkt de dienst alvast aan.
8. Footer (#contact): een eigen witte kaart (`--r-lg`) met ruime afstand onder de groene contactkaart, zodat duidelijk is waar de footer begint. Tagline met één contactregel, diensten, Facebook en Instagram (adressen van de oude site), groot woordmerk dat met de breedte van de kaart meeschaalt (container-eenheden `cqw`).

## Copy (stop-slop)
- Eén CTA-label: "Start een project" (naar #start).
- Geen em-dashes, geen versterkende bijwoorden, actieve zinnen, "je" als aanspreekvorm.
- Alleen feiten van de oude site (al jaren gespecialiseerd, ruime keuze, persoonlijk advies op maat, topmerken, raamdecoratie maakt het plaatje compleet, uitsluitend op afspraak). Geen verzonnen cijfers of projecten.

## Beweging
- Geen laadscherm. De herofoto zoomt in het kader, de tekst komt gestaffeld omhoog, de kaart als laatste. Header zakt in beeld.
- Onthullen via IntersectionObserver, kort en klein (14px, 0,6 s).
- Merkenband loopt in 32 s rond. Hover: foto zoomt, kaart krijgt schaduw, tekst kleurt groen, navigatielink krijgt een lijn.
- Alles uit bij prefers-reduced-motion (ook de herokaart en de merkenband).

## Beeldtaal
- Visgraat: `assets/img/patroon-visgraat.svg` (witte lijnen), achter de tekst in de kaart over ons en op het groene vlak van de 404-pagina.
- Logo: `logo.svg` (header), `logo-md.svg` (favicon en woordmerk in de footer), `logo-wit.svg` (nu niet in gebruik).

## 404-pagina
`404.html`: zelfde header en footer, en hetzelfde hero-kader met een groen visgraatvlak: kop "Hier ligt nog geen vloer", één zin uitleg (met "404"), lime knop naar de homepage en een knop met het telefoonnummer. Absolute paden. noindex.
`index.html` en `404.html` delen header en footer; pas ze in beide aan.

## Video (Remotion)
Map `video/` bevat een Remotion-project met compositie `Hero`. Staat niet op de site (keuze klant). Render: `assets/video/hero.mp4`.

## Lokaal draaien
`python3 scripts/serve.py 4175` (development), `python3 scripts/serve.py 4174 ../md-stoffering-main` (main-worktree). De server stuurt no-store en toont 404.html.
