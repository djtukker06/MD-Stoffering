# MD Stoffering - ontwerpregels (master)

Gebruik dit bestand als bron voor elke volgende pagina. Geldt voor het redesign (op 2026-11-14 omgezet naar een hero naar voorbeeld van Northwest Flooring; daarvoor de lichte, rechte Tiron-stijl). `main` bevat nog het vorige ontwerp (Albion-stijl).

## Design Read
Homepage van een lokaal vloerenbedrijf voor huiseigenaren. Doel van het redesign: duidelijk anders en rijker dan de oude site, zodat de klant de meerwaarde ziet.
Inspiratie: de hero van Northwest Flooring (Framer-template 'Flooring Company', nwflooring.framer.website), gekozen door de ontwerper op 2026-11-14 uit het inspiratieonderzoek. Overgenomen als principe, niet als kopie: één grote foto in een afgerond kader dat bijna het hele scherm vult, linksonder een klein gespatieerd label, een grote kop in gewone schrijfwijze, twee regels tekst en één gevulde knop; rechtsonder een witte kaart met een materiaalfoto die wisselt. Header met genummerde links en het telefoonnummer.
De rest van de site sluit daarop aan: dezelfde koppen, labels met het nummer uit het menu, dezelfde afgeronde hoeken, de witte kaart uit de hero als vorm voor de diensten, en de groene band in hetzelfde kader als de hero.
Niet overgenomen uit het template: omlijnde pil-labels, gecentreerde koppen, tekst op foto's buiten de hero, fotokaarten met verloop.
Eigen identiteit: bosgroen + merk-lime, Onest, visgraat in de vloerwijzer-tegel en op de 404, het woordmerk "MD Stoffering" in de footer.
Dials (taste-skill): variance 5, motion 4, density 3.

## Kleur
| Token | Waarde | Gebruik |
|---|---|---|
| --paper | #F3F4EE | pagina-achtergrond, formulierpaneel |
| --surface | #FFFFFF | kaarten (hero, diensten), invoervelden, keuzevakjes |
| --frame | #1D3A2C | bosgroen: groene band, gevulde knoppen, resultaat vloerwijzer, gekozen opties, achtergrond van het hero-kader tijdens laden |
| --green | #2E6A4C | nummer in labels, titels in de footer, hover (5.8:1 op paper) |
| --ink | #131B16 | tekst |
| --muted | #56615A | secundaire tekst, labels (6.1:1 op paper) |
| --accent | #A7C957 | merk-lime: knop op groen, vinkjes, nummer in labels op groen, focusrand. Wisselen met `python3 scripts/kleur.py` |
| --rule | groen 22% | dunne lijn tussen secties; onder de header pas na scrollen |

Lime nooit als tekstkleur op licht. Alleen licht thema (keuze klant).

## Typografie
Eén familie: Onest (variabel, 300-600), het font van het Northwest-voorbeeld. Gekozen op 2026-11-14 na vergelijking met Archivo, Figtree en Albert Sans in de hero: iets ronder en zachter dan Archivo.
- Koppen (`.hero-title`, `.h2`, `.statement`, `.wijzer-name`): 400, gewone schrijfwijze, tracking -0.03em, regelhoogte 1-1.1, zonder punt aan het eind. Hero ~108px, h2 ~80px op 1440px breed.
- Label (`.label`, `.hero-kicker`): 12px, 500, HOOFDLETTERS, tracking .26-.32em; bij genummerde secties het nummer uit het menu ervoor in groen (`<span>02</span>Diensten`).
- Korte tekst naast een kop (`.sec-intro`): gewone schrijfwijze, ~18px, muted.
- Knoppen, links en navigatie: gewone schrijfwijze, 15px, 450-500. Geen hoofdletters meer in knoppen.
- Body 17px. Kleine labels boven velden en keuzes: 12px hoofdletters, tracking .2em.

## Vorm
- Afgeronde hoeken in drie maten: `--r-lg` 18px (hero-kader, groene band, 404-vlak), `--r` 10px (foto's, kaarten, resultaat vloerwijzer, formulier), `--r-sm` 6px (knoppen, keuzevakjes, velden, foto in een kaart).
- Zijmarge `--edge` (14-32px), ook op grote schermen; `.shell` stopt pas bij 2560px. Het hero-kader en de groene band staan binnen die marge.
- Secties (`.sec`) worden gescheiden door één dunne lijn. Vlakken: het hero-kader, de witte kaarten, het groene resultaat van de vloerwijzer en de groene band.
- Kaart (`.tile`): wit, 10px binnenrand, foto met kleine radius, naam met pijl, één regel tekst. Zelfde vorm in de hero (`.hero-slide`) en bij de diensten. Hover: schaduw `--shade`, 2px omhoog, foto zoomt licht.
- Tekstbreedte begrenzen met `max-width` in ch/em, niet met een smalle container.
- Geen zeshoek (hoort bij de oude site).

## Rust (keuze klant, 2026-11-13)
De klant vond eerdere versies te druk: "lastig om te bepalen waar je eerst naar moet kijken". Daarom:
- Eén blikvanger per sectie: een kop, een foto of een vlak.
- Foto's blijven schoon; de naam staat eronder. **Uitzondering (2026-11-14): de hero**, waar de tekst op de foto staat zoals in het Northwest-voorbeeld. Daar ligt een zachte radiale schaduw linksonder achter de tekst (`.hero-frame::before`), op mobiel een verloop van onder. Nergens anders tekst, verlopen of blokken op foto's.
- Geen omlijnde pil-labels en geen iconen in gekleurde cirkels.
- Eén knop per scherm; verdere acties zijn tekstlinks met een lijn eronder (`.link`).
- Liever een sectie samenvoegen of schrappen dan een nieuwe toevoegen.

## Beeldtaal
- Visgraat: `assets/img/patroon-visgraat.svg` (witte lijnen), in de tegel naar de vloerwijzer en op het groene vlak van de 404-pagina. Verder geen patronen.
- Logo: `logo.svg` (header), `logo-wit.svg` (wit, nu niet in gebruik), `logo-md.svg` (alleen het MD-beeldmerk: favicon en woordmerk in de footer).
- Merklogo's (jpg met witte achtergrond) staan met `mix-blend-mode: multiply` op de lichte pagina.

## Paginaverloop (2026-11-14)
De bezoeker leest van boven naar beneden: wat doen jullie (diensten) > welke past bij mij (vloerwijzer) > waarom jullie (over ons + merken) > mijn vraag (vragen) > contact. Elke sectie heeft één taak; het nummer in het label is ook het nummer in het menu, en de menulink van de sectie waarin je bent krijgt een lijn.
Geschrapt omdat het dubbel was of vertraagde: het laadscherm, de sectie Uitgelicht (PVC en trap stonden al bij diensten en in de herokaart), de losse merkenstrook (nu onderdeel van Over ons), de contact- en adreskolommen in de footer (staan in de contactsectie erboven) en de lege social-links.

## Opbouw homepage
1. Header (76px, sticky): logo links; rechts vijf links in gewone schrijfwijze met klein nummer erboven (Diensten 01, Vloerwijzer 02, Over ons 03, Vragen 04, Contact 05, in de volgorde van de pagina), een verticale lijn en het telefoonnummer. Lijn onder de header pas na scrollen; de link van de actieve sectie houdt zijn lijn. Mobiel (<1140px): telefoon + menuknop; paneel met de links (nummer rechts) en de knop "Start een project". Onder 400px wordt het telefoonnummer een icoonknop naast het menu, zodat bellen altijd één tik is.
2. Hero: kader met `hero-woonkamer` (visgraat, open haard, gele fauteuil) tot onderaan het scherm. Linksonder: label "MD Stoffering · Vriezenveen", kop "Samen maken we jouw vloer af", één zin met de diensten, knop "Start een project". Rechtsonder de witte kaart met PVC in visgraat, Trapbekleding en Tapijt (wisselt elke 5 s, bolletjes om te kiezen, pauzeert bij aanwijzen/focus, staat stil bij minder beweging; links naar #dienst-*). Onder 760px verdwijnt de kaart.
3. 01 Diensten (#diensten): kop "Van ondervloer tot raam", 7 witte kaarten met foto, naam en één regel + een groene visgraattegel naar de vloerwijzer. Een kaart opent het formulier met die dienst aangevinkt. Ankers #dienst-*.
4. 02 Vloerwijzer (#vloerwijzer): kop "Welke vloer past bij jou?" met de uitleg rechts; keuzes links, foto + groen resultaat met lime knop rechts. Scores en redenen in main.js, afkomstig uit de oude site.
5. 03 Over ons (#over): label, statement en de vijf punten van de oude site, foto van de bedrijfsbus ernaast; als laatste rij de 6 merklogo's in grijstinten (bewijs bij "samenwerking met veel topmerken").
6. 04 Vragen (#vragen): telefoonregel links, vijf regels met lijnen (`<details name="faq">`) rechts.
7. 05 Contact / Start een project (#start): groene band in een afgerond kader; links telefoon (met werktijden), e-mail en adres (uitsluitend op afspraak), rechts het formulier met dienst-vakjes in een licht paneel. Verstuurt nu via mailto (geen backend); `data-start` vinkt de dienst alvast aan.
8. Footer (#contact): tagline met één contactregel (telefoon, e-mail, adres), diensten, Facebook en Instagram (adressen van de oude site), groot woordmerk (MD-beeldmerk + "STOFFERING").

## Copy (stop-slop)
- Eén CTA-label: "Start een project" (naar #start).
- Geen em-dashes, geen versterkende bijwoorden, actieve zinnen, "je" als aanspreekvorm.
- Alleen feiten van de oude site. Geen verzonnen cijfers of projecten; de meeste foto's zijn sfeerbeelden van leveranciers. De regels onder de dienstkaarten komen uit de dienstteksten, de veelgestelde vragen en de vloerwijzer.

## Beweging
- Geen laadscherm meer (2026-11-14): de herofoto zoomt direct in het kader en de tekst komt gestaffeld omhoog; de kaart als laatste. Header zakt in beeld (fill backwards).
- Onthullen via IntersectionObserver, kort en klein (14px, 0,6 s), zodat snel scrollen niet op lege plekken uitkomt. Hover: foto zoomt licht, kaart krijgt schaduw, tekst en pijl kleuren groen, navigatielink krijgt een lijn.
- Alles uit bij prefers-reduced-motion (ook het wisselen van de herokaart).

## 404-pagina
`404.html`: zelfde header en footer, en hetzelfde hero-kader met een groen visgraatvlak in plaats van een foto: label "Fout 404", kop "Hier ligt nog geen vloer", één zin uitleg, lime knop naar de homepage en een knop met het telefoonnummer. Absolute paden. noindex.
`index.html` en `404.html` delen header en footer; pas ze in beide aan.

## Video (Remotion)
Map `video/` bevat een Remotion-project met compositie `Hero`. Staat niet op de site (keuze klant). Render: `assets/video/hero.mp4`.

## Lokaal draaien
`python3 scripts/serve.py 4175` (development), `python3 scripts/serve.py 4174 ../md-stoffering-main` (main-worktree). De server stuurt no-store en toont 404.html.
