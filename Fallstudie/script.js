// Elemente aus dem HTML holen
var slider = document.getElementById("anzahl");
var wert = document.getElementById("anzahl-wert");
var formular = document.getElementById("formular");
var spielfeld = document.getElementById("spielfeld");
var spielstand = document.getElementById("spielstand");

// Die 10 möglichen Kartenmotive
var motive = [
  "bilder/1.jpg",
  "bilder/2.jpg",
  "bilder/3.jpg",
  "bilder/4.jpg",
  "bilder/5.jpg",
  "bilder/6.jpg",
  "bilder/7.jpg",
  "bilder/8.jpg",
  "bilder/9.jpg",
  "bilder/10.jpg",
];

// Anzeige neben dem Slider aktualisieren
slider.addEventListener("input", function () {
  wert.textContent = slider.value;
});

// Deck aus Paaren bauen und mischen
function deckBauen(anzahl) {
  var paare = anzahl / 2;
  var gewaehlt = motive.slice(0, paare);
  var deck = gewaehlt.concat(gewaehlt);

  // Mischen: jede Karte mit einer zufälligen anderen tauschen
  for (var i = 0; i < deck.length; i++) {
    var zufall = Math.floor(Math.random() * deck.length);
    var tausch = deck[i];
    deck[i] = deck[zufall];
    deck[zufall] = tausch;
  }
  return deck;
}

// Spielzustand
var ersteKarte = null;
var sperre = false;
var runden = 0;
var gefundenePaare = 0;
var paareGesamt = 0;
var spielerName = "";

// Neues Spiel starten
formular.addEventListener("submit", function (event) {
  event.preventDefault();

  spielerName = document.getElementById("name").value;
  var anzahl = Number(document.getElementById("anzahl").value);
  var deck = deckBauen(anzahl);

  runden = 0;
  gefundenePaare = 0;
  paareGesamt = anzahl / 2;
  ersteKarte = null;
  sperre = false;

  spielstand.textContent = spielerName + " – Runden: " + runden;
  spielfeld.innerHTML = "";

  // Karten erzeugen
  for (var i = 0; i < deck.length; i++) {
    var karte = document.createElement("button");
    karte.className = "karte";
    karte.textContent = "?";
    karte.bild = deck[i];

    karte.addEventListener("click", function () {
      var geklickt = this;

      if (sperre == true) return;
      if (geklickt == ersteKarte) return;
      if (geklickt.disabled == true) return;

      // Karte aufdecken
      var bild = document.createElement("img");
      bild.src = geklickt.bild;
      bild.alt = "";
      geklickt.textContent = "";
      geklickt.appendChild(bild);

      // Erste Karte merken
      if (ersteKarte == null) {
        ersteKarte = geklickt;
        return;
      }

      // Zweite Karte: eine Runde zählt
      runden = runden + 1;
      spielstand.textContent = spielerName + " – Runden: " + runden;

      if (ersteKarte.bild == geklickt.bild) {
        // Paar gefunden
        ersteKarte.disabled = true;
        geklickt.disabled = true;
        ersteKarte = null;
        gefundenePaare = gefundenePaare + 1;

        if (gefundenePaare == paareGesamt) {
          spielstand.textContent =
            "Geschafft, " +
            spielerName +
            "! Du hast " +
            runden +
            " Runden gebraucht.";
        }
      } else {
        // Kein Paar: nach kurzer Zeit wieder verdecken
        sperre = true;
        var falsch = ersteKarte;
        ersteKarte = null;
        setTimeout(function () {
          falsch.textContent = "?";
          geklickt.textContent = "?";
          sperre = false;
        }, 700);
      }
    });

    spielfeld.appendChild(karte);
  }
});
