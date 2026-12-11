/* Doplnění kapitoly „Aplikace krok za krokem“ o novinky verze 2.7 (načítá se po aplikace*.js). */
(function () {
  var A = window.MAN && window.MAN.aplikace; if (!A) return;
  var P = {   // obrázek → { pořadí bodu (od 1) : text }; bod za koncem seznamu se přidá
    cs: {
      calc: { 6: "**Tlačítka:** [[Uložit recepturu]], [[Potvrdit míchání a odečíst sklad]], **Naplnit lahvičku** a [[Vyčistit recepturu]]. Pod tlačítky je pás hlášek (až tři vedle sebe): dostupnost zásob, upozornění na zaokrouhlení a případně červené upozornění, že lahvička přeteče.",
              7: "**Velikost lahvičky (ml):** objem lahvičky, do které mícháte (výchozí 100 ml). Když se výsledek nevejde, míchání nelze potvrdit. Více v kapitole [Co je nového](%ROOT%novinky/?lang=%LANG%#lahvicka)." },
      recipes: { 1: "**Seznam receptur:** název, aroma, dávkování, nikotin, poměr VG/PG, **cena za 1 ml** podle dnešních cen ve skladu, hodnocení a kolikrát byla namíchána. Řádek vyberete kliknutím." },
      history: { 2: "**Tabulka várek:** datum, receptura, objemy, nikotin, poměr, doba zrání, **cena za 1 ml** a náklad. Řádek vyberete kliknutím.",
                 3: "**Tlačítka:** **Namíchat znovu** (vybranou várku načte do kalkulačky, stačí i dvojklik na řádek), [[Zobrazit skryté várky]], [[Skrýt vybranou várku]] a export do CSV." },
      stats: { 1: "**Období:** [[Týden]], [[Měsíc]] nebo [[Rok]] a tlačítko s datem, které otevře výběr týdne (s číslem kalendářního týdne), měsíce nebo roku." },
      settings: { 3: "**Aktualizace aplikace** (jen EXE a PORTABLE): stav vpravo nahoře, **Zkontrolovat online** a **Aktualizovat ze souboru**. Postup je v kapitole [Co je nového](%ROOT%novinky/?lang=%LANG%#aktualizace)." }
    },
    en: {
      calc: { 6: "**Buttons:** [[Uložit recepturu]], [[Potvrdit míchání a odečíst sklad]], **Fill the bottle** and [[Vyčistit recepturu]]. Below the buttons is a strip of messages (up to three side by side): stock availability, a rounding notice and, if needed, a red warning that the bottle will overflow.",
              7: "**Bottle size (ml):** the volume of the bottle you mix into (100 ml by default). If the result does not fit, mixing cannot be confirmed. More in the chapter [What’s new](%ROOT%novinky/?lang=%LANG%#lahvicka)." },
      recipes: { 1: "**Recipe list:** name, flavor, dosage, nicotine, VG/PG ratio, **price per 1 ml** at today’s stock prices, rating and how many times it was mixed. Click a row to select it." },
      history: { 2: "**Batch table:** date, recipe, volumes, nicotine, ratio, ripening time, **price per 1 ml** and cost. Click a row to select it.",
                 3: "**Buttons:** **Mix again** (loads the selected batch into the calculator, a double click on the row works too), [[Zobrazit skryté várky]], [[Skrýt vybranou várku]] and CSV export." },
      stats: { 1: "**Period:** [[Týden]], [[Měsíc]] or [[Rok]] and the date button, which opens the picker for a week (with the calendar week number), month or year." },
      settings: { 3: "**App updates** (EXE and PORTABLE only): status at the top right, **Check online** and **Update from file**. See the chapter [What’s new](%ROOT%novinky/?lang=%LANG%#aktualizace)." }
    },
    de: {
      calc: { 6: "**Schaltflächen:** [[Uložit recepturu]], [[Potvrdit míchání a odečíst sklad]], **Flasche füllen** und [[Vyčistit recepturu]]. Unter den Schaltflächen eine Leiste mit Meldungen (bis zu drei nebeneinander): Lageranzeige, Rundungshinweis und gegebenenfalls eine rote Warnung, dass die Flasche überläuft.",
              7: "**Flaschengröße (ml):** Volumen der Flasche, in die Sie mischen (Standard 100 ml). Passt das Ergebnis nicht hinein, kann die Mischung nicht bestätigt werden. Mehr im Kapitel [Neuigkeiten](%ROOT%novinky/?lang=%LANG%#lahvicka)." },
      recipes: { 1: "**Rezeptliste:** Name, Aroma, Dosierung, Nikotin, VG/PG-Verhältnis, **Preis pro 1 ml** zu heutigen Lagerpreisen, Bewertung und wie oft gemischt. Zeile per Klick auswählen." },
      history: { 2: "**Mischungstabelle:** Datum, Rezept, Mengen, Nikotin, Verhältnis, Reifezeit, **Preis pro 1 ml** und Kosten. Zeile per Klick auswählen.",
                 3: "**Schaltflächen:** **Erneut mischen** (lädt die gewählte Mischung in den Rechner, auch per Doppelklick), [[Zobrazit skryté várky]], [[Skrýt vybranou várku]] und CSV-Export." },
      stats: { 1: "**Zeitraum:** [[Týden]], [[Měsíc]] oder [[Rok]] und die Datumsschaltfläche, die die Auswahl von Woche (mit Kalenderwoche), Monat oder Jahr öffnet." },
      settings: { 3: "**App-Aktualisierung** (nur EXE und PORTABLE): Status oben rechts, **Online prüfen** und **Aus Datei aktualisieren**. Siehe Kapitel [Neuigkeiten](%ROOT%novinky/?lang=%LANG%#aktualizace)." }
    },
    fr: {
      calc: { 6: "**Boutons :** [[Uložit recepturu]], [[Potvrdit míchání a odečíst sklad]], **Remplir le flacon** et [[Vyčistit recepturu]]. Sous les boutons, une bande de messages (jusqu’à trois côte à côte) : stock disponible, avis d’arrondi et, si besoin, un avertissement rouge indiquant que le flacon va déborder.",
              7: "**Taille du flacon (ml) :** volume du flacon dans lequel vous mélangez (100 ml par défaut). Si le résultat ne tient pas, le mélange ne peut pas être confirmé. Plus d’infos dans [Nouveautés](%ROOT%novinky/?lang=%LANG%#lahvicka)." },
      recipes: { 1: "**Liste des recettes :** nom, arôme, dosage, nicotine, ratio VG/PG, **prix pour 1 ml** aux prix actuels du stock, note et nombre de mélanges. Cliquez sur une ligne pour la sélectionner." },
      history: { 2: "**Tableau des lots :** date, recette, volumes, nicotine, ratio, maturation, **prix pour 1 ml** et coût. Cliquez sur une ligne pour la sélectionner.",
                 3: "**Boutons :** **Mélanger à nouveau** (charge le lot choisi dans le calculateur, le double-clic fonctionne aussi), [[Zobrazit skryté várky]], [[Skrýt vybranou várku]] et export CSV." },
      stats: { 1: "**Période :** [[Týden]], [[Měsíc]] ou [[Rok]] et le bouton de date, qui ouvre le choix d’une semaine (avec son numéro), d’un mois ou d’une année." },
      settings: { 3: "**Mise à jour de l’application** (EXE et PORTABLE uniquement) : état en haut à droite, **Vérifier en ligne** et **Mettre à jour depuis un fichier**. Voir [Nouveautés](%ROOT%novinky/?lang=%LANG%#aktualizace)." }
    },
    pl: {
      calc: { 6: "**Przyciski:** [[Uložit recepturu]], [[Potvrdit míchání a odečíst sklad]], **Napełnij butelkę** i [[Vyčistit recepturu]]. Pod przyciskami pasek komunikatów (do trzech obok siebie): dostępność zapasów, informacja o zaokrągleniu i w razie potrzeby czerwone ostrzeżenie, że butelka się przeleje.",
              7: "**Wielkość butelki (ml):** objętość butelki, do której mieszasz (domyślnie 100 ml). Jeśli wynik się nie zmieści, mieszania nie można potwierdzić. Więcej w rozdziale [Nowości](%ROOT%novinky/?lang=%LANG%#lahvicka)." },
      recipes: { 1: "**Lista receptur:** nazwa, aromat, dozowanie, nikotyna, proporcja VG/PG, **cena za 1 ml** według dzisiejszych cen, ocena i ile razy ją zmieszano. Wiersz wybierasz kliknięciem." },
      history: { 2: "**Tabela partii:** data, receptura, objętości, nikotyna, proporcja, leżakowanie, **cena za 1 ml** i koszt. Wiersz wybierasz kliknięciem.",
                 3: "**Przyciski:** **Wymieszaj ponownie** (wczyta wybraną partię do kalkulatora, działa też dwuklik), [[Zobrazit skryté várky]], [[Skrýt vybranou várku]] i eksport CSV." },
      stats: { 1: "**Okres:** [[Týden]], [[Měsíc]] lub [[Rok]] i przycisk z datą, który otwiera wybór tygodnia (z numerem tygodnia), miesiąca lub roku." },
      settings: { 3: "**Aktualizacja aplikacji** (tylko EXE i PORTABLE): stan w prawym górnym rogu, **Sprawdź online** i **Aktualizuj z pliku**. Zobacz rozdział [Nowości](%ROOT%novinky/?lang=%LANG%#aktualizace)." }
    },
    es: {
      calc: { 6: "**Botones:** [[Uložit recepturu]], [[Potvrdit míchání a odečíst sklad]], **Llenar el frasco** y [[Vyčistit recepturu]]. Bajo los botones, una franja de mensajes (hasta tres en fila): existencias, aviso de redondeo y, si hace falta, un aviso rojo de que el frasco se desbordará.",
              7: "**Tamaño del frasco (ml):** volumen del frasco en el que mezclas (100 ml por defecto). Si el resultado no cabe, no se puede confirmar la mezcla. Más en el capítulo [Novedades](%ROOT%novinky/?lang=%LANG%#lahvicka)." },
      recipes: { 1: "**Lista de recetas:** nombre, aroma, dosis, nicotina, proporción VG/PG, **precio por 1 ml** con los precios actuales, valoración y cuántas veces se ha mezclado. Selecciona una fila con un clic." },
      history: { 2: "**Tabla de lotes:** fecha, receta, volúmenes, nicotina, proporción, maduración, **precio por 1 ml** y coste. Selecciona una fila con un clic.",
                 3: "**Botones:** **Mezclar de nuevo** (carga el lote elegido en la calculadora, también con doble clic), [[Zobrazit skryté várky]], [[Skrýt vybranou várku]] y exportación CSV." },
      stats: { 1: "**Período:** [[Týden]], [[Měsíc]] o [[Rok]] y el botón de fecha, que abre la selección de semana (con su número), mes o año." },
      settings: { 3: "**Actualización de la aplicación** (solo EXE y PORTABLE): estado arriba a la derecha, **Comprobar en línea** y **Actualizar desde archivo**. Consulta [Novedades](%ROOT%novinky/?lang=%LANG%#aktualizace)." }
    }
  };
  Object.keys(P).forEach(function (lang) {
    var c = A[lang]; if (!c || !c.blocks) return;
    Object.keys(P[lang]).forEach(function (name) {
      for (var i = 0; i < c.blocks.length; i++) {
        if (c.blocks[i][0] === "img" && c.blocks[i][1] === name) {
          var leg = c.blocks[i + 1];
          if (!leg || leg[0] !== "legend") { leg = ["legend", []]; c.blocks.splice(i + 1, 0, leg); }
          Object.keys(P[lang][name]).forEach(function (k) { leg[1][Number(k) - 1] = P[lang][name][k]; });
          break;
        }
      }
    });
  });
})();
