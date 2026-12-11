# Kalkulačka E-liquidů – návod

Statický web (čisté HTML/CSS/JS) pro GitHub Pages. Návod ve 6 jazycích (cs, en, de, fr, pl, es).

- `index.html` – rozcestník
- `novinky/` – Co je nového (seznam změn se načítá z `latest.json` v repozitáři **aktualizace**)
- `windows/` – Instalace ve Windows (SETUP, PORTABLE, SmartScreen, data, odinstalace)
- úvodní stránka má sekci **Stáhnout pro Windows** – odkazy, verzi a velikost souborů čte z `latest.json` (část `downloads`);
  dokud soubory nejsou zveřejněné, tlačítka vedou na stránku vydání na GitHubu
- `zaklady/`, `rychly-start/`, `aplikace/`, `parametry/`, `ucet/`, `pravni/` – kapitoly
- `instalace/` – mobilní průvodce přidáním na plochu telefonu (iOS + Android)
- `tisk/` – celý návod na jedné stránce, `pdf/` – PDF ke stažení
- `assets/js/content/` – texty kapitol (všechny jazyky), `assets/js/terms.js` – názvy prvků aplikace
- `assets/man/<jazyk>/` – snímky obrazovek

## Nová verze programu

1. Číslo verze se mění jen v `assets/js/version.js` (platí pro všechny stránky včetně Instalace na mobil). V textech se píše `{V}`.
2. Změny verze se nepíšou do návodu – kapitola Co je nového je čte z `latest.json`.
3. Snímky obrazovek a PDF se vytvářejí automaticky nástroji v projektu desktop:
   `python tools/navod_screens.py <návod>/assets/man`, `python tools/navod_installer_screens.py <návod>/assets/man`
   (průvodce instalací) a `python tools/navod_pdf.py <návod>`.

Kontakt: kalkulacka.eliquidu@seznam.cz
