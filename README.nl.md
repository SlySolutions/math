# SlyMath

**Rekenen oefenen en rekenspellen voor kinderen van 4 tot 14, in de browser.**
Eén HTML-bestand dat je als app kunt installeren en dat zonder internet werkt: geen account, geen cookies, geen statistieken, en er wordt niets verstuurd. Nederlands en Engels.

Live: **https://slysolutions.nl/math/** (sinds 13 december 2026). https://slysolutions.nl/slymath/ verwijst door.

*English: see [README.md](README.md). Ontwerpkeuzes: [docs/BESLISSINGEN.md](docs/BESLISSINGEN.md).*

Kies een niveau, kies de soort sommen en kies daarna hoe je ermee aan de slag gaat: rustig met hulp, of als spel met tijd, punten en levens.


## Wat het doet

- Tien niveaus langs de Nederlandse leerjaren: niveau 1 is 4 jaar (groep 1, sommen tot 5), niveau 5 is 8 jaar (sommen tot 1000, alle tafels tot 10), niveau 10 is 13 en 14 jaar (negatieve getallen en kommagetallen).
- Zeven keuzes voor de sommen: plus, min, plus en min, keer, delen, keer en delen, alles door elkaar. Bij keer en delen kies je zelf de tafels (1 tot 12).
- Zes manieren om rustig te oefenen, zonder tijd: kies het antwoord, typ het antwoord, met plaatjes (stippen in rijen van tien), getallenlijn (sleep de vos, of sprong voor sprong op een lege getallenlijn), welk getal mist, waar of niet waar.
- Vijf spellen: Sprint (zo veel mogelijk in 60 tellen), Klimtoren (de sommen worden steeds moeilijker, drie levens, tijd per som), Race (tegen een haas die sneller wordt als je wint), Ballonnen (prik het goede antwoord, drie levens), Memory (zoek som en antwoord). Bij Memory kies je bij de start hoeveel kaarten je wilt: 8, 12, 16, 20, 24, 30, 36 of 48. Het niveau bepaalt alleen de sommen, zodat een jong kind met makkelijke sommen ook op een groot veld kan spelen. Sterren en record (het minste aantal beurten) gelden per soort som, niveau en aantal kaarten. Past een veld niet in één keer op het scherm, dan staat er "schuiven" bij.
- Fout is niet erg: een tweede poging met hulp (een plaatje, of de som in stappen), daarna het antwoord. Sommen die fout gingen komen vaker terug. Elke ronde levert één tot drie sterren op.
- Voortgang per speler: sterren, rondes, in één keer goed per soort som, en een tafelkaart die laat zien welke keersommen goed gaan. Meerdere spelers op één apparaat; een naam mag leeg blijven.
- Laatste rondes: de voortgangskaart toont de laatste acht rondes. Elke ronde en elke som wordt bewaard, tot 4000 rondes per speler.
- Score delen: na elke ronde kopieer je een link met het spel, het niveau, de score en de sommen van die ronde. Wie de link opent ziet de uitslag en kan hetzelfde spelen. De naam staat er alleen in als die is ingevuld.
- Bewaren en meenemen: een link met naam, niveau, sterren, records en tafelkaart van een speler (onder 2000 tekens), en een CSV-bestand met elke ronde en elke som van alle spelers. Het CSV-bestand zet je terug door het op de pagina te slepen of te kiezen. Bij terugzetten blijft van elk getal het hoogste staan en komt een ronde er nooit dubbel in.
- Rustig beeld: de som en de antwoorden staan altijd op dezelfde plek. Plaatjes en hulp staan onder de balk met de vos. Een lange som wordt kleiner in plaats van over twee regels te breken.
- Nederlands en Engels (delen is `:` in het Nederlands en `÷` in het Engels, kommagetallen met komma of punt). Thema's: automatisch, licht, donker en nerd, in de stijl van slysolutions.nl.
- Installeren en offline: op de live pagina biedt de browser aan om SlyMath als app te installeren (Chrome en Edge: Installeren, in het menu of de adresbalk; iPhone en iPad: Deel, dan Zet op beginscherm). Na het eerste bezoek opent de app ook zonder verbinding. De bewaarde kopie staat er meteen en op de achtergrond wordt een nieuwe opgehaald; is die anders, dan verschijnt op het beginscherm de knop "Nieuwe versie laden", nooit tijdens een ronde.

## Privacy als uitgangspunt

De pagina verstuurt niets. Lettertypen, tekeningen, geluid en het pictogram voor het tabblad zitten in dat ene HTML-bestand (ongeveer 265 KB). De enige verzoeken zijn die voor de app zelf, op het adres waar hij staat. Voor de live pagina is dat slysolutions.nl/math/, en dit zijn de bestanden die de browser daar ophaalt:

- `index.html`, de pagina. Na het eerste bezoek haalt de service worker hem bij elke start op de achtergrond opnieuw op, om te zien of er een nieuwe versie is.
- `manifest.webmanifest` en de pictogrammen `icon-192.png`, `icon-512.png` en `icon-maskable-512.png`, die de browser nodig heeft om de app te installeren.
- `sw.js`, de service worker die een kopie van deze bestanden in de browser bewaart, zodat de app zonder internet werkt.

Zoals bij elke webpagina ziet de server het internetadres en de browser van wie deze bestanden ophaalt. Verder wordt er niets gedeeld: geen niveau, geen namen, geen scores, geen sommen. De Content-Security-Policy is `default-src 'none'`, met alleen `'self'` erbij voor het manifest, de pictogrammen en de service worker: de browser zelf houdt tegen dat de pagina een ander adres bereikt. De service worker behandelt alleen verzoeken naar het eigen adres en bewaart niets van buiten.

- Alles staat in de lokale opslag van de browser: instellingen en totalen in `slymath_v1`, de rondes in `slymath_v1_h`. Het thema (`bb_theme`) is gedeeld met de andere Sly-apps.
- Een link draagt zijn gegevens na het `#`; dat deel stuurt een browser nooit naar een server. De pagina haalt het na het openen meteen uit de adresbalk.
- Een link of een CSV-bestand maak je zelf en deel je zelf. Er is geen account en er staat nergens anders iets opgeslagen.
- Voorlezen van sommen wordt alleen aangeboden als de browser een stem heeft die op het apparaat zelf staat. Zo gaat er geen tekst naar een spraakserver.
- De app vraagt geen toestemmingen: hij gebruikt geen locatie, camera of microfoon. Een browser bewaart toestemmingen per website, dus een toestemming voor een andere pagina op hetzelfde adres zou ook voor deze app gelden. Daarom stuurt de map op de live site een `Permissions-Policy`-kop mee die locatie, camera, microfoon, betalen, usb, bluetooth, serieel, hid, midi en schermopname voor deze app uitzet.
- De enige wegen naar buiten zijn de links onderaan de pagina: naar slysolutions.nl en naar deze repository. Ze openen pas als je erop tikt, en de pagina geeft geen verwijzer (referrer) mee.

## Het CSV-bestand

Eén regel per som, met de ronde ervoor: datum, tijd, speler, ronde, vorm, sommen, niveau, tafels, sterren, score, duur in seconden, nummer, a, bewerking, b, antwoord, eerste keer goed of fout, seconden, niveau van de som, en bij Memory het aantal kaarten. Nederlands: puntkomma als scheiding en een komma in getallen. Engels: komma als scheiding en een punt in getallen. Terugzetten leest beide. Wie het bestand in een rekenblad bewerkt en opnieuw opslaat kan de vorm veranderen; regels die niet passen worden overgeslagen en geteld.

## Zelf draaien

De hele pagina is [`site/math/index.html`](site/math/index.html). Sla dat ene bestand op en open het in een browser: meer is er niet nodig. Vanaf schijf geopend registreert het geen service worker en zoekt het niet naar het manifest; het pictogram voor het tabblad zit in het bestand. Wil je het installeerbaar en offline op een eigen server, zet daar dan de hele map `site/math/` neer (installeren vraagt om https). `og-image.png` is alleen het plaatje voor linkvoorbeelden.

## Bouwen

```
python3 src/make_icon.py
python3 src/make_og.py
python3 src/build.py
```

`make_og.py` schrijft de deelafbeelding `site/math/og-image.png` (heeft Pillow nodig). Het adres in de afbeelding en de map waarin hij komt volgen de canonical-link in `src/app_template.html`. `build.py` leest `src/app_template.html` en `src/app.js`, zet de lettertypen, het logo en het pictogram erin, berekent de CSP-hashes en schrijft `site/math/index.html` en het uploadpakket `site/math-upload.zip`.

`make_icon.py` schrijft het pictogram (heeft Pillow nodig): de vos uit de app vóór een plus en een min. `src/icon-touch.png` (180 bij 180, een volledig vierkant, voor een snelkoppeling op een iPhone) en `src/icon-tab.png` (64 bij 64 met ronde hoeken, voor het tabblad) zet de build als data-URL in de pagina. `site/math/icon-192.png`, `icon-512.png` en `icon-maskable-512.png` zijn losse bestanden naast de pagina, omdat een manifest alleen naar bestanden kan wijzen; bij de maskable blijft de tekening binnen de cirkel van 80 procent die Android eruit mag snijden. Alleen opnieuw draaien als de tekening verandert, en dan vóór `build.py`.

## Adres en plaatsen

De pagina draait op `/math/`: map `public_html/math/` met `index.html`, `manifest.webmanifest`, `sw.js`, de drie pictogrammen, `.htaccess` en `og-image.png`, los geüpload via cPanel File Manager zodat er geen zip op de server achterblijft. Een nieuwe versie: upload `site/math/index.html` naar die map met "Overwrite existing files" aan; de andere bestanden alleen als ze veranderd zijn. Meer is er voor het bijwerken niet nodig: de service worker vergelijkt het kenmerk dat de server aan de pagina geeft (ETag of Last-Modified) met zijn bewaarde kopie, dus er hoeft geen versienummer omhoog. De `.htaccess` geeft het manifest het juiste MIME-type en laat browsers `index.html`, het manifest en `sw.js` elke keer bij de server nakijken (`no-cache`). Hij stuurt ook de `Permissions-Policy`-kop mee die onder Privacy staat, plus `X-Content-Type-Options: nosniff` en `Referrer-Policy: no-referrer`.

Het eerste adres was `/slymath/` (13 december 2026). Dat antwoordt nu met een 301 uit een `.htaccess` in die map. Een score-link of bewaar-link blijft op beide adressen werken: het deel na `?` geeft de server door, en het deel na `#` plakt de browser zelf weer achter het nieuwe adres. Spelers, rondes en instellingen (`slymath_v1` en `slymath_v1_h` in de lokale opslag) horen bij het domein en niet bij het pad, dus die staan er op het nieuwe adres nog.

Op een andere server in één keer: zet `site/math-upload.zip` in de webmap, kies Extract, en de map `math/` staat er. Verwijder daarna de zip.

## Bestanden

- `src/app_template.html`: pagina, opmaak, ontwerpwaarden.
- `src/app.js`: teksten (NL en EN), de sommen per niveau, de oefenvormen, de spellen, voortgang, links en CSV.
- `src/build.py`, `src/make_og.py`, `src/make_icon.py`: bouwen, deelafbeelding en pictogram.
- `src/icon-tab.png`, `src/icon-touch.png`: het pictogram zoals `make_icon.py` het schreef; de build leest deze twee.
- `site/math/`: de map zoals hij op de server staat: de gebouwde pagina `index.html`, `manifest.webmanifest`, `sw.js`, de drie pictogrammen voor het manifest, `.htaccess` en de deelafbeelding.
- `docs/BESLISSINGEN.md`: keuzes, redenen en afgewezen alternatieven.

## Nog niet gedaan

Extra onderwerpen (klok, geld, breuken, procenten), een werkblad om te printen.

## Licentie

CC BY-NC-SA 4.0, zie [LICENSE](LICENSE) en [NOTICE](NOTICE). De naam SlyMath en het logo van Sly Solutions vallen daar niet onder. Lettertypen: Manrope en Space Mono (SIL Open Font License 1.1). Een project van [Sly Solutions](https://slysolutions.nl).

## Reacties welkom

- **Fout gevonden of iets onduidelijk?** Maak een [issue](../../issues) aan. Het niveau en de soort sommen helpen enorm.
- **Idee?** Maak ook een issue aan, of reageer op een bestaande.

Ideeën die de pagina vrij van netwerkverzoeken houden zijn het makkelijkst over te nemen.
