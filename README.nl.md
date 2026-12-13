# SlyMath

Rekenen oefenen en rekenspellen voor kinderen van 4 tot 14, in de browser. Een Sly Solutions-project (https://slysolutions.nl). Adres: https://slysolutions.nl/math/ (https://slysolutions.nl/slymath/ verwijst door). Live sinds 13 december 2026, nu versie 1.3.

Kies een niveau, kies de soort sommen en kies daarna hoe je ermee aan de slag gaat: rustig met hulp, of als spel met tijd, punten en levens.

## Wat het is

- Eén los HTML-bestand (ongeveer 240 KB): lettertypen, tekeningen en geluid zitten in de pagina. Geen enkel netwerkverzoek, geen cookies, geen trackers. De Content-Security-Policy is `default-src 'none'`: de browser zelf houdt tegen dat er iets de pagina verlaat.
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
- Voorlezen van sommen wordt alleen aangeboden als de browser een stem heeft die op het apparaat zelf staat. Zo gaat er geen tekst naar een spraakserver.

Alles staat in de lokale opslag van de browser: instellingen en totalen in `slymath_v1`, de rondes in `slymath_v1_h`. Het thema (`bb_theme`) is gedeeld met de andere Sly-apps. Een link draagt zijn gegevens na het `#`; dat deel stuurt een browser nooit naar een server. De pagina haalt het na het openen meteen uit de adresbalk.

## Het CSV-bestand

Eén regel per som, met de ronde ervoor: datum, tijd, speler, ronde, vorm, sommen, niveau, tafels, sterren, score, duur in seconden, nummer, a, bewerking, b, antwoord, eerste keer goed of fout, seconden, niveau van de som, en bij Memory het aantal kaarten. Nederlands: puntkomma als scheiding en een komma in getallen. Engels: komma als scheiding en een punt in getallen. Terugzetten leest beide. Wie het bestand in een rekenblad bewerkt en opnieuw opslaat kan de vorm veranderen; regels die niet passen worden overgeslagen en geteld.

## Bouwen

```
python3 src/make_og.py
python3 src/build.py
```

`make_og.py` schrijft de deelafbeelding `site/math/og-image.png` (heeft Pillow nodig). Het adres in de afbeelding en de map waarin hij komt volgen de canonical-link in `src/app_template.html`. `build.py` schrijft `site/math/index.html` en het uploadpakket `site/math-upload.zip`.

## Plaatsen

De pagina draait op `/math/`: map `public_html/math/` met `index.html` en `og-image.png`, los geüpload via cPanel File Manager zodat er geen zip op de server achterblijft. Een nieuwe versie: upload `site/math/index.html` naar die map met "Overwrite existing files" aan, en ook `site/math/og-image.png` als de afbeelding veranderd is.

Het eerste adres was `/slymath/` (13 december 2026). Dat antwoordt nu met een 301 uit een `.htaccess` in die map (bewaard in `Apps/sly-lab/redirects/slymath/`). Een score-link of bewaar-link blijft op beide adressen werken: het deel na `?` geeft de server door, en het deel na `#` plakt de browser zelf weer achter het nieuwe adres. Spelers, rondes en instellingen (`slymath_v1` en `slymath_v1_h` in de lokale opslag) horen bij het domein en niet bij het pad, dus die staan er op het nieuwe adres nog.

Op een andere server in één keer: zet `site/math-upload.zip` in de webmap, kies Extract, en de map `math/` staat er. Verwijder daarna de zip.

## Nog niet gedaan

Eigen git-repository op GitHub, installeerbare app (manifest en service worker), extra onderwerpen (klok, geld, breuken, procenten), een werkblad om te printen.

## Licentie

CC BY-NC-SA 4.0, zie `LICENSE` en `NOTICE`. De naam SlyMath en het logo van Sly Solutions vallen daar niet onder.
