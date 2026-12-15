/* Doplnění kapitoly „Aplikace krok za krokem“ o novinky verze 2.8 (načítá se po aplikace-27.js). */
(function () {
  var A = window.MAN && window.MAN.aplikace; if (!A) return;
  var P = {
    cs: {
      calc: { 6: "**Tlačítka:** [[Uložit recepturu]], [[Potvrdit míchání a odečíst sklad]], **Naplnit lahvičku** a [[Vyčistit recepturu]]. Na počítači jsou vpravo od tlačítek malé barevné štítky: **Vše skladem** / **Chybí suroviny**, **Nikotin zaokrouhlen**, **Lahvička přeteče** / **Neplatná lahvička**. Podrobnosti uvidíte po najetí myší, klepnutím na **Chybí suroviny** otevřete přehled chybějících surovin. Na telefonu jsou hlášky v pásu pod tlačítky. Prázdná kalkulačka a [[Vyčistit recepturu]] používají výchozí hodnoty z Nastavení." },
      recipes: { 3: "**Tlačítka:** [[Načíst do kalkulačky]], [[Hodnocení a poznámka]], **Sdílet** (vytvoří odkaz a kód vybrané receptury) a [[Smazat]].",
                 4: "**Vložit sdílenou recepturu:** sem vložte odkaz nebo kód (KEL1-…), který vám někdo poslal, a stiskněte **Vložit**. Zobrazí se náhled, kde zvolíte suroviny ze skladu; chybějící aroma nebo booster se může založit ve skladu bez množství a ceny. Ve webové aplikaci a na telefonu stačí otevřít odkaz." },
      settings: { 1: "**Účet a zabezpečení:** informace o účtu, změna hesla a e-mailu, **změna jazyka**, **měna** (výběr s obrázky bankovek), odhlášení a dole oddělená **Nebezpečná zóna** se **Smazat účet** (jen v ONLINE režimu – vyžaduje heslo a druhé potvrzení, smaže účet i všechna jeho data).",
                  2: "**Předvolby:** [[Parametry statistik]] a **Výchozí hodnoty kalkulačky** (velikost lahvičky, cílový nikotin, dávkování aroma a poměr VG/PG). Tovární hodnoty: 100 ml, 5 mg/ml, 10 %, 50/50. Ukládají se do databáze, u ONLINE účtu se synchronizují." },
      stats: { 2: "**Souhrn:** počet várek, namíchaný objem, náklady, průměrná cena za ml, úspora vůči cigaretám za den a úspora za celé zvolené období." }
    },
    en: {
      calc: { 6: "**Buttons:** [[Uložit recepturu]], [[Potvrdit míchání a odečíst sklad]], **Fill the bottle** and [[Vyčistit recepturu]]. On a computer, small coloured labels sit to the right of the buttons: **All in stock** / **Missing ingredients**, **Nicotine rounded**, **Bottle overflows** / **Invalid bottle**. Hover for details; clicking **Missing ingredients** opens the list of missing items. On a phone the messages are in a strip below the buttons. An empty calculator and [[Vyčistit recepturu]] use the default values from Settings." },
      recipes: { 3: "**Buttons:** [[Načíst do kalkulačky]], [[Hodnocení a poznámka]], **Share** (creates a link and a code for the selected recipe) and [[Smazat]].",
                 4: "**Insert shared recipe:** paste a link or code (KEL1-…) you received and press **Insert**. A preview lets you choose the stock items; a missing flavour or booster can be created in stock without quantity or price. In the web app and on a phone, just open the link." },
      settings: { 1: "**Account and security:** account information, password and email change, **language change**, **currency** (picker with banknote pictures), sign-out and, separated at the bottom, a **Danger zone** with **Delete account** (ONLINE mode only – requires your password and a second confirmation, deletes the account and all its data).",
                  2: "**Preferences:** [[Parametry statistik]] and **Default calculator values** (bottle size, target nicotine, flavour dosage and VG/PG ratio). Factory values: 100 ml, 5 mg/ml, 10 %, 50/50. They are stored in the database and synchronised for an ONLINE account." },
      stats: { 2: "**Summary:** number of batches, mixed volume, costs, average price per ml, savings compared to cigarettes per day and savings for the whole selected period." }
    },
    de: {
      calc: { 6: "**Schaltflächen:** [[Uložit recepturu]], [[Potvrdit míchání a odečíst sklad]], **Flasche füllen** und [[Vyčistit recepturu]]. Am Computer stehen rechts neben den Schaltflächen kleine farbige Etiketten: **Alles vorrätig** / **Zutaten fehlen**, **Nikotin gerundet**, **Flasche überläuft** / **Ungültige Flasche**. Details per Mauszeiger; ein Klick auf **Zutaten fehlen** öffnet die Übersicht. Am Telefon stehen die Meldungen in einer Leiste unter den Schaltflächen. Ein leerer Rechner und [[Vyčistit recepturu]] verwenden die Standardwerte aus den Einstellungen." },
      recipes: { 3: "**Schaltflächen:** [[Načíst do kalkulačky]], [[Hodnocení a poznámka]], **Teilen** (erstellt Link und Code des gewählten Rezepts) und [[Smazat]].",
                 4: "**Geteiltes Rezept einfügen:** Link oder Code (KEL1-…) einfügen und **Einfügen** drücken. In der Vorschau wählen Sie die Lagerartikel; ein fehlendes Aroma oder ein fehlender Booster kann ohne Menge und Preis im Lager angelegt werden. In der Web-App und am Telefon genügt es, den Link zu öffnen." },
      settings: { 1: "**Konto und Sicherheit:** Kontoinformationen, Passwort- und E-Mail-Änderung, **Sprachwechsel**, **Währung** (Auswahl mit Banknotenbildern), Abmeldung und unten abgesetzt ein **Gefahrenbereich** mit **Konto löschen** (nur im ONLINE-Modus – mit Passwort und zweiter Bestätigung; löscht das Konto und alle Daten).",
                  2: "**Einstellungen:** [[Parametry statistik]] und **Standardwerte des Rechners** (Flaschengröße, Ziel-Nikotin, Aroma-Dosierung, VG/PG-Verhältnis). Werkswerte: 100 ml, 5 mg/ml, 10 %, 50/50. Sie werden in der Datenbank gespeichert und beim ONLINE-Konto synchronisiert." },
      stats: { 2: "**Übersicht:** Anzahl der Mischungen, gemischtes Volumen, Kosten, Durchschnittspreis pro ml, Ersparnis gegenüber Zigaretten pro Tag und Ersparnis im gesamten gewählten Zeitraum." }
    },
    fr: {
      calc: { 6: "**Boutons :** [[Uložit recepturu]], [[Potvrdit míchání a odečíst sklad]], **Remplir le flacon** et [[Vyčistit recepturu]]. Sur ordinateur, de petites étiquettes colorées se trouvent à droite des boutons : **Tout en stock** / **Ingrédients manquants**, **Nicotine arrondie**, **Flacon débordant** / **Flacon invalide**. Survolez-les pour le détail ; un clic sur **Ingrédients manquants** ouvre la liste. Sur téléphone, les messages sont dans une bande sous les boutons. Un calculateur vide et [[Vyčistit recepturu]] utilisent les valeurs par défaut des paramètres." },
      recipes: { 3: "**Boutons :** [[Načíst do kalkulačky]], [[Hodnocení a poznámka]], **Partager** (crée un lien et un code de la recette sélectionnée) et [[Smazat]].",
                 4: "**Insérer une recette partagée :** collez le lien ou le code (KEL1-…) reçu et appuyez sur **Insérer**. Un aperçu permet de choisir les articles du stock ; un arôme ou un booster manquant peut être créé sans quantité ni prix. Dans l’application web et sur téléphone, il suffit d’ouvrir le lien." },
      settings: { 1: "**Compte et sécurité :** informations du compte, changement de mot de passe et d’e-mail, **changement de langue**, **devise** (choix avec images de billets), déconnexion et, séparée en bas, une **Zone sensible** avec **Supprimer le compte** (mode ONLINE uniquement – mot de passe et seconde confirmation ; supprime le compte et toutes ses données).",
                  2: "**Préférences :** [[Parametry statistik]] et **Valeurs par défaut du calculateur** (taille du flacon, nicotine cible, dosage d’arôme et ratio VG/PG). Valeurs d’usine : 100 ml, 5 mg/ml, 10 %, 50/50. Elles sont enregistrées dans la base de données et synchronisées pour un compte ONLINE." },
      stats: { 2: "**Résumé :** nombre de lots, volume mélangé, coûts, prix moyen par ml, économie par rapport aux cigarettes par jour et économie sur toute la période choisie." }
    },
    pl: {
      calc: { 6: "**Przyciski:** [[Uložit recepturu]], [[Potvrdit míchání a odečíst sklad]], **Napełnij butelkę** i [[Vyčistit recepturu]]. Na komputerze po prawej stronie przycisków są małe kolorowe etykiety: **Wszystko dostępne** / **Brak składników**, **Nikotyna zaokrąglona**, **Butelka przepełniona** / **Błędna butelka**. Szczegóły po najechaniu myszą; kliknięcie **Brak składników** otwiera listę braków. Na telefonie komunikaty są w pasku pod przyciskami. Pusty kalkulator i [[Vyčistit recepturu]] używają wartości domyślnych z Ustawień." },
      recipes: { 3: "**Przyciski:** [[Načíst do kalkulačky]], [[Hodnocení a poznámka]], **Udostępnij** (tworzy link i kod wybranej receptury) i [[Smazat]].",
                 4: "**Wstaw udostępnioną recepturę:** wklej otrzymany link lub kod (KEL1-…) i naciśnij **Wstaw**. W podglądzie wybierzesz pozycje magazynu; brakujący aromat lub booster można założyć bez ilości i ceny. W aplikacji webowej i na telefonie wystarczy otworzyć link." },
      settings: { 1: "**Konto i bezpieczeństwo:** informacje o koncie, zmiana hasła i e-maila, **zmiana języka**, **waluta** (wybór z obrazkami banknotów), wylogowanie i oddzielona na dole **Strefa niebezpieczna** z **Usuń konto** (tylko w trybie ONLINE – wymaga hasła i drugiego potwierdzenia; usuwa konto i wszystkie jego dane).",
                  2: "**Preferencje:** [[Parametry statistik]] i **Domyślne wartości kalkulatora** (pojemność butelki, docelowa nikotyna, dawkowanie aromatu i stosunek VG/PG). Wartości fabryczne: 100 ml, 5 mg/ml, 10 %, 50/50. Zapisują się w bazie danych i synchronizują się z kontem ONLINE." },
      stats: { 2: "**Podsumowanie:** liczba partii, zmieszana objętość, koszty, średnia cena za ml, oszczędność w porównaniu z papierosami na dzień i za cały wybrany okres." }
    },
    es: {
      calc: { 6: "**Botones:** [[Uložit recepturu]], [[Potvrdit míchání a odečíst sklad]], **Llenar la botella** y [[Vyčistit recepturu]]. En el ordenador hay pequeñas etiquetas de color a la derecha de los botones: **Todo disponible** / **Faltan ingredientes**, **Nicotina redondeada**, **Botella desborda** / **Botella inválida**. Pase el ratón para ver el detalle; al hacer clic en **Faltan ingredientes** se abre la lista. En el teléfono, los mensajes aparecen en una franja bajo los botones. Una calculadora vacía y [[Vyčistit recepturu]] usan los valores predeterminados de Ajustes." },
      recipes: { 3: "**Botones:** [[Načíst do kalkulačky]], [[Hodnocení a poznámka]], **Compartir** (crea un enlace y un código de la receta seleccionada) y [[Smazat]].",
                 4: "**Insertar receta compartida:** pegue el enlace o código (KEL1-…) recibido y pulse **Insertar**. En la vista previa elige los artículos del inventario; un aroma o booster que falte puede crearse sin cantidad ni precio. En la aplicación web y en el teléfono basta con abrir el enlace." },
      settings: { 1: "**Cuenta y seguridad:** información de la cuenta, cambio de contraseña y correo, **cambio de idioma**, **moneda** (selector con imágenes de billetes), cierre de sesión y, separada abajo, una **Zona de peligro** con **Eliminar cuenta** (solo en modo ONLINE: requiere la contraseña y una segunda confirmación; elimina la cuenta y todos sus datos).",
                  2: "**Preferencias:** [[Parametry statistik]] y **Valores predeterminados de la calculadora** (tamaño de botella, nicotina objetivo, dosificación de aroma y proporción VG/PG). Valores de fábrica: 100 ml, 5 mg/ml, 10 %, 50/50. Se guardan en la base de datos y se sincronizan con la cuenta ONLINE." },
      stats: { 2: "**Resumen:** número de lotes, volumen mezclado, costes, precio medio por ml, ahorro frente a los cigarrillos por día y ahorro de todo el período elegido." }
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
