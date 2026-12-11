# MD Stoffering - ontwerpregels (master)

Gebruik dit bestand als bron voor elke volgende pagina. Geldt voor het redesign (op 2026-11-14 omgezet naar een hero naar voorbeeld van Northwest Flooring; daarvoor de lichte, rechte Tiron-stijl). `main` bevat nog het vorige ontwerp (Albion-stijl).

## Design Read
Homepage van een lokaal vloerenbedrijf voor huiseigenaren. Doel van het redesign: duidelijk anders en rijker dan de oude site, zodat de klant de meerwaarde ziet.
Inspiratie: de hero van Northwest Flooring (Framer-template 'Flooring Company', nwflooring.framer.website), gekozen door de ontwerper op 2026-11-14 uit het inspiratieonderzoek. Overgenomen als principe, niet als kopie: één grote foto in een afgerond kader dat bijna het hele scherm vult, linksonder een grote kop in gewone schrijfwijze, twee regels tekst en één gevulde knop; rechtsonder een witte kaart met een materiaalfoto die wisselt.
De rest van de site sluit daarop aan: dezelfde koppen, dezelfde afgeronde hoeken, de witte kaart uit de hero als vorm voor de diensten en de vragen, en twee donkergroene kaarten (over ons, contact) in de vorm van het herokader.
Eigen identiteit: bosgroen + merk-lime, Onest, zeshoeken achter de tekst over ons, visgraat op de 404, het woordmerk "MD Stoffering" in de footer.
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
- Zijmarge `--edge` (14-32px). Tot en met 1800px schermbreedte vult `.shell` het scherm (de laptop van de klant is 1800px breed: MacBook op 'meer ruimte'). Vanaf 1801px: `max-width: max(1640px, 73vw)`, in het midden (klant: op laptops vol scherm, op grotere monitoren minder breed en meebewegen; eerst 62vw/1520px, daarna op verzoek iets breder). 1920 → 1640px, 2560 → ca. 1870px. Alle vloeiende maten (tekst, marges, ruimtes) gebruiken `var(--u)` in plaats van `vw`: 1% van de breedte van de inhoud, niet van het scherm. Tot 1800px is dat gelijk aan 1vw; op grote monitoren blijven tekst en ruimtes zo in verhouding met de smallere inhoud. Gebruik in nieuwe CSS dus `calc(N * var(--u))` en geen `vw`.
- Ruimte tussen secties: `--sec` (64-128px), ook boven de footer.
- Geen lijnen tussen secties; ritme komt van ruimte en van de afwisseling licht / wit / groen.
- Kaart (`.tile`): wit, 10px binnenrand, foto met kleine radius, naam met pijl, één regel tekst. Zelfde vorm in de hero (`.hero-slide`) en bij de diensten. Hover: schaduw `--shade`, 2px omhoog, foto zoomt licht.
- Tekstbreedte begrenzen met `max-width` in ch/em.
- Zeshoek (op verzoek klant, 2026-11-26): als zacht patroon in de groene kaarten (over ons, vloerpagina's), als vorm voor foto's op de vloerpagina's en als opsommingsteken. `--hex` in styles.css is de vorm.
  Op de homepage op een paar plekken, niet overal (klant: "overdrijf niet"): (1) laadscherm: de zeshoek uit het oude logo tekent zich om het logo (`.loader-hex`); (2) advieskaart bij Diensten: honingraat van zes omlijnde zeshoeken die van rechts de kaart in komt, één in lime, de rest licht op bij aanwijzen (`.tile-hexes`); (3) over ons: het fijne patroon achter de tekst. Niet in de hero, de koppen, de fotokaarten, de vragen, de footer of de contactkaart (daar geprobeerd en weggehaald: de klant vond het onduidelijk).

## Rust (keuze klant, 2026-11-13)
- Eén blikvanger per sectie: een kop, een foto of een vlak.
- Foto's blijven schoon. **Uitzondering: de hero**, waar de tekst op de foto staat zoals in het Northwest-voorbeeld, met een laag die niet mag opvallen (`.hero-frame::before`): een dunne, gelijke tint over de hele foto (12%) plus een schaduw linksonder die in kleine stappen uitloopt, en een zachte tekstschaduw. Op mobiel een verloop van onder. De foto mag nergens zichtbaar 'wegvagen' (keuze klant, 2026-11-14).
- Geen omlijnde pil-labels en geen iconen in gekleurde cirkels.
- Eén knop per scherm; verdere acties zijn tekstlinks.
- Liever een sectie samenvoegen of schrappen dan een nieuwe toevoegen.

## Paginaverloop (2026-11-14)
Hero > Diensten (wat doen jullie) > Over ons (wie zijn jullie) > Merken (waarmee) > Vragen > Contact > Footer.
Geschrapt: Uitgelicht, de vloerwijzer (keuze klant: "mag helemaal weg en hoeft niet terug te komen"), eyebrows en nummering, dubbele contactgegevens in de footer, lege social-links.

## Opbouw homepage
1. Header (76px, sticky): logo links; rechts Diensten, Over ons, Vragen, Contact, een verticale lijn en het telefoonnummer. Onder Diensten een uitklapmenu met alle zeven vloer- en dienstpagina's (2026-12-11): opent bij aanwijzen, bij focus of met het pijltje (`.sub-toggle`, voor aanraakschermen en toetsenbord; Escape sluit), witte kaart met grijze zeshoekjes, de huidige pagina in groen. Mobiel: pijltje rechts naast Diensten, de pagina's klappen eronder open. Staat in de header van alle negen pagina's. Lijn onder de header pas na scrollen; de link van de sectie waarin je bent houdt zijn lijn. Mobiel (<1140px): telefoon + menuknop met paneel en de knop "Neem contact op". Onder 400px wordt het telefoonnummer een icoonknop.
2. Hero: kader met `hero-castell-cashew` (Castell-render, Ultimate 890-92 Oak Cashew in visgraat; gekozen door de klant op 2026-12-11, optie A, na eerst B te proberen; daarvoor `hero-woonkamer`, die nog op de vinylpagina staat) tot onderaan het scherm. Linksonder kop "Jouw vloer, ons vakwerk" (2 regels; 2026-12-11, eerder "Samen maken we jouw vloer af", volgens de klant niet sterk genoeg), één zin van 2 regels ("Wij leggen vloeren, bekleden trappen en leveren raamdecoratie. Uit Vriezenveen, op afspraak.") en de knop "Neem contact op" in lime (`.btn-lime`, keuze klant; elders blijft de knop bosgroen). Rechtsonder de witte kaart met PVC in visgraat, Trapbekleding en Tapijt (wisselt elke 5 s, pijltje naar links en rechts onder de kaart in plaats van bolletjes, pauzeert bij aanwijzen/focus, stil bij minder beweging). Onder 760px verdwijnt de kaart en wordt de kop kleiner, zodat hij op twee regels blijft.
3. Diensten (#diensten): kop en korte regel **in het midden**; 7 witte kaarten met foto, naam en één regel + een groene advieskaart ("Twijfel je nog? Je krijgt persoonlijk advies op maat.") naar het formulier. Alle zeven kaarten linken naar hun eigen pagina. Ankers #dienst-*. Op mobiel (<720px): één grote kaart tegelijk (80% breed, foto 4:3) in een rij om opzij te vegen, met scroll-snap; de volgende kaart piept rechts in beeld en een dun lijntje eronder (`.svc-progress`, main.js) laat zien waar je bent. Geprobeerd en afgewezen door de klant (2026-12-11): smalle balken onder elkaar, en twee kaarten naast elkaar.
4. Over ons (#over): donkergroene kaart, foto en tekst **naast elkaar** (klant: niet onder elkaar). Links tot de rand van de kaart de grijze bedrijfsbus met aanhanger en pick-up, links uitgelijnd zodat de hele bus met logo in beeld is (van de Facebookpagina van MD Stoffering, december 2026; `over-bus`, licht bijgewerkt: bovenste lucht weggesneden, wat meer contrast en een iets diepere lucht, zodat de wolken niet in de lichte pagina overlopen). Rechts kop "Bij ons begint elke vloer met *persoonlijk contact*" (laatste deel in lime; de klant wil de nadruk op persoonlijk contact, het woord "persoonlijk" is belangrijk), een korte alinea (op afspraak, dus tijd om te luisteren en mee te denken; al jaren vloeren, trappen en raamdecoratie), drie punten met lime vinkjes zonder lijnen ertussen (persoonlijk advies op maat, je weet altijd waar je aan toe bent, ruime keuze aan vloeren en topmerken). De adresregel eronder is weggehaald (keuze klant). Achter de tekst een zacht patroon van zeshoeken (7%).
5. Merken: witte balk direct onder de groene kaart; links "Wij werken samen met deze merken", rechts een lopende band met 7 logo's in kleur (Vivafloors, Gelasta, Gerflor, Lifestyle by Headlam, TFD, Castell, Tété; Tech-floor weggehaald en Castell en Tété toegevoegd op verzoek klant, 2026-12-10; logo's uit de Castell-zip, op hetzelfde witte vlak van 300x140 in dubbele resolutie) (JS kopieert de rij voor een naadloze lus; loopt altijd door, ook bij aanwijzen (keuze klant); zachte vervaging aan de randen). Bij minder beweging staan de logo's stil in een rij.
6. Vragen (#vragen): links kop "Veelgestelde vragen" met de belregel (blijft staan tijdens scrollen), rechts vijf witte kaarten (`<details name="faq">`, één tegelijk open) met plus die draait. Het antwoord schuift open en dicht (hoogte + doorzichtigheid, 0,42 s, Web Animations in main.js); JS haalt `name` weg en regelt zelf dat er één open staat, anders sluit de browser de vorige zonder animatie. Zonder JS of bij minder beweging: gewoon open/dicht.
7. Contact (#start): donkergroene kaart; links kop "Neem contact op", korte regel en een lijst Bellen / Mailen / Langskomen (met werktijden en "uitsluitend op afspraak"), rechts het formulier in een licht paneel. Verstuurt via mailto (geen backend); `data-start` vinkt de dienst alvast aan.
8. Footer (#contact): een eigen witte kaart (`--r-lg`) met ruime afstand onder de groene contactkaart, zodat duidelijk is waar de footer begint. Tagline met één contactregel, diensten, onder "Volg of app ons" Facebook en WhatsApp (`https://wa.me/31620667238`, opent WhatsApp met het nummer ingevuld). Geen andere socials (keuze klant, 2026-11-26; Instagram is weggehaald), onderin links "© 2026 MD Stoffering" en rechts "Website door: Studio Levant" (Studio Levant in de accentkleur, link naar https://studio-levant.nl in een nieuw tabblad, met een lijntje dat bij aanwijzen onder de naam schuift; "Naar boven" is weggehaald, "Algemene voorwaarden" staat als kleine link onder de contactregel; keuze klant 2026-12-11), groot woordmerk dat met de breedte van de kaart meeschaalt (container-eenheden `cqw`).

## Copy (stop-slop)
- Eén CTA-label: "Neem contact op" (naar #start; tot 2026-12-11 was dit "Start een project", gewijzigd op verzoek klant).
- Geen em-dashes, geen versterkende bijwoorden, actieve zinnen, "je" als aanspreekvorm.
- Alleen feiten van de oude site (al jaren gespecialiseerd, ruime keuze, persoonlijk advies op maat, topmerken, raamdecoratie maakt het plaatje compleet, uitsluitend op afspraak). Geen verzonnen cijfers of projecten.

## Beweging
- Laadscherm (terug op verzoek klant, 2026-11-19; visgraat eruit op verzoek): kort alleen `logo-wit.svg` op bosgroen, tot het font en de herofoto binnen zijn (minstens 0,5 s, hoogstens 3 s; krimpen 0,6 s, oplossen 0,4 s). Daarna verdwijnt het logo, krimpt het groene vlak tot het herokader en lost het op in de foto. Bij een link naar een sectie vervaagt het alleen.
  Alleen bij het eerste bezoek in een sessie (`sessionStorage md-intro`), nooit bij minder beweging of zonder JS; `?intro` toont het opnieuw. Vangnet: na 7 s verdwijnt het altijd. Alleen op de homepage.
- Daarna: de herofoto zoomt in het kader, de tekst komt gestaffeld omhoog, de kaart als laatste. Header zakt in beeld. Deze beweging wacht tot het laadscherm weg is.
- Onthullen via IntersectionObserver, kort en klein (14px, 0,6 s).
- Merkenband loopt in 32 s rond. Hover: foto zoomt, kaart krijgt schaduw, tekst kleurt groen, navigatielink krijgt een lijn.
- Alles uit bij prefers-reduced-motion (ook de herokaart en de merkenband).

## Beeldtaal
- Zeshoeken: `assets/img/patroon-zeshoek.svg` (witte lijnen, platte bovenkant zoals in het oude logo, naadloos herhaalbaar), achter de tekst in de kaart over ons.
- Visgraat: `assets/img/patroon-visgraat.svg` (witte lijnen), op het groene vlak van de 404-pagina.
- Logo: `logo.svg` (header), `logo-md.svg` (favicon en woordmerk in de footer; beeldmerk mét de streepjes onder het linkerpootje van de M, in bosgroen), `logo-md-wit.svg` (zelfde met witte streepjes, voor de zeshoek met beeldmerk op groen), `logo-wit.svg` (laadscherm).

## Vloer- en dienstpagina's (2026-11-26)
Zeven pagina's op dezelfde adressen als op de oude site, zodat bestaande links blijven werken: `/pvc-vloeren/`, `/laminaatvloeren/`, `/vinylvloeren/`, `/tapijt/`, `/egaliseren/`, `/trapbekleding/`, `/raamdecoratie/`. Elk is een `index.html` in een eigen map, met absolute paden en dezelfde header en footer als de homepage. Opdracht klant: simpel, vooral sterke beelden, geen lange lappen tekst, kort.
1. Hero (`.hero-page`, 84svh): hetzelfde kader als op de homepage. Linksonder de naam, één zin en de lime knop "Neem contact op"; rechtsonder een witte kaart "Waarom ..." (bij raamdecoratie "Wat wij leveren") met vijf punten en groene zeshoekjes als opsomming (`.floor-card`). Onder 760px staat de kaart onder het kader.
2. Beeld en contact (`.floor-show`): groene kaart met het zeshoekpatroon (7%). Links "Benieuwd ...?", twee zinnen en de knoppen (lime + telefoon); rechts drie zeshoeken in een honingraat (`.hexes`, clip-path `--hex`). Zijn er minder dan drie foto's, dan toont een zeshoek het MD-beeldmerk.
Mobiel (<760px, 2026-12-11, klant vond knoppen en foto's op mobiel niet goed): de herofoto staat los en vierkant met afgeronde hoeken, met per pagina een eigen uitsnede (`--pos` desktop, `--pos-m` mobiel, inline op de foto) zodat de vloer of trap goed te zien is; titel, zin en een knop over de volle breedte staan eronder op de lichte achtergrond, daarna de voordelenkaart. In de groene kaart staan de twee knoppen even breed onder elkaar, De zeshoeken blijven ook op mobiel de honingraat met drie zeshoeken (klant: terug naar de zeshoeken; een veegrij en een raster van gewone foto's zijn geprobeerd en afgewezen).
3. Bekijk ook (`.others`): alle zes andere pagina's als kleine witte kaartjes met een zeshoekje als foto, naam en één regel (3 kolommen, 2 onder 900px, 1 onder 720px).
"Neem contact op" gaat naar `/?dienst=PVC#start` (enz.); main.js vinkt die dienst dan alvast aan. Op de homepage linken alle zeven dienstkaarten, de voorbeeldkaart in de hero en de footer naar deze pagina's.

### Foto's: alleen wat de oude site zelf op die pagina liet zien
Gecontroleerd in de stylesheet van elke oude pagina (`/wp-content/uploads/elementor/css/post-<id>.css`) en de homepage. Een bestandsnaam in de mediabibliotheek is niet genoeg: `MD_Stoffering-Laminaat_01/_02/_03` (voeten op visgraat, stoel) heten laminaat maar stonden niet op de laminaatpagina, en zijn daarom niet gebruikt (ook niet meer op de homepage).
| Pagina | Foto's (bron op de oude site) |
|---|---|
| PVC | Castell-renders van de leverancier (2026-12-10): `pvc-castell-plank` (hero en homepagekaart, Ultimate 890-91 Oak Pear), `pvc-castell-visgraat` (Supreme 860-218 Sienna), `pvc-castell-detail` en `greep-pvc` (Ultimate 890-93 Oak Cognac); `vloer-pvc-betonlook` is PVC-03 van de oude site gebleven |
| Laminaat | Laminaat-01, Laminaat-02, MD_Stoffering-Laminaat.jpg |
| Vinyl | Vinyl-01, Vinyl-02, Vinyl-03 (= `hero-woonkamer`) |
| Tapijt | Tapijt-02, Tapijt-03 (= `dienst-tapijt`), Tapijt-04 |
| Egaliseren | Egaliseren-01, Egaliseren-02, Egaliseren.png (homepagekaart), MD_Stoffering-Egaliseren_01 (mediabibliotheek, 2026-12-10; niet op de oude pagina, maar onmiskenbaar een natte egalisatielaag) |
| Trapbekleding | Trapbekleding_02, Trap-02, Trapbekleding.png (homepagekaart), MD_Stoffering-Trapbekleding_01 (mediabibliotheek, 2026-12-10; niet op de oude pagina, maar onmiskenbaar een trap met tapijtloper) |
| Raamdecoratie | Raamdecoratie_01, Raamdecoratie_02 (de derde zeshoek is een uitsnede van 01) |
Echte projectfoto's van de klant zouden vooral vinyl, tapijt, egaliseren en raamdecoratie sterker maken.
Castell-foto's (WeTransfer van de klant, december 2026): selectie van 15 in `fotos-selectie/castell/` (niet in git, met `00-overzicht.jpg`). Het zijn 3D-renders van pvc, dus alleen voor pvc; niet presenteren als projecten van MD Stoffering. Vervangen alleen als de nieuwe foto lijkt op de oude én beter is (keuze klant).

## 404-pagina
`404.html`: zelfde header en footer, en hetzelfde hero-kader met een groen visgraatvlak: kop "Hier ligt nog geen vloer", één zin uitleg (met "404"), lime knop naar de homepage en een knop met het telefoonnummer. Absolute paden. noindex.
`index.html` en `404.html` delen header en footer; pas ze in beide aan.

## Video (Remotion)
Map `video/` bevat een Remotion-project met compositie `Hero`. Staat niet op de site (keuze klant). Render: `assets/video/hero.mp4`.

## Lokaal draaien
`python3 scripts/serve.py 4175` (development), `python3 scripts/serve.py 4174 ../md-stoffering-main` (main-worktree). De server stuurt no-store en toont 404.html.

## Mobiel (<720px, 2026-12-11)
Op verzoek klant verder geoptimaliseerd: iets minder ruimte tussen secties (`--sec` 52px), en footerlinks van minstens 44px hoog zodat ze makkelijk aan te tikken zijn.
Minder tekst op kleine vlakken (klant, 2026-12-11): over ons toont op mobiel alleen de kop en de drie punten (de alinea alleen vanaf 720px); bij Vragen staan op mobiel alle antwoorden eerst dicht (main.js); in de contactkaart een lime icoon per regel (telefoon, envelop, speld) in plaats van de labels Bellen/Mailen/Langskomen; de keuzes in het formulier in twee kolommen; kleinere tagline in de footer. Desktop ongewijzigd.
Footer op mobiel (2026-12-11, klant: onoverzichtelijk): duidelijke blokken met een dunne lijn ertussen (contact, diensten, socials, onderregel); contactregels met een groen icoontje (alleen op mobiel); Facebook en WhatsApp hebben hun icoontje overal, ook op desktop; diensten in twee kolommen; Facebook en WhatsApp naast elkaar; copyright en Studio Levant onder elkaar. Desktop ongewijzigd.
