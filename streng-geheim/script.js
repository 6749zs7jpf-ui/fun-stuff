"use strict";

/*
  ================================================
  1. DATEN: Benutzernamen und ROT13-Passwörter
  ================================================

  Die Objekte sehen ähnlich wie JSON aus. Eine Funktion selbst kann jedoch
  nicht in echtem JSON gespeichert werden. Darum steht hier zusätzlich der
  Name der JavaScript-Funktion, die nach einer richtigen Anmeldung läuft.
*/
const benutzerListe = [
  {
    name: "luna",
    passwortRot13: "zbaqyvpug",
    geheimnisFunktion: zeigeLunasGeheimnisse
  },
  {
    name: "mia",
    passwortRot13: "fgrearafgnho",
    geheimnisFunktion: zeigeMiasGeheimnisse
  },
  {
    name: "zoe",
    passwortRot13: "ebfnrvaubea",
    geheimnisFunktion: zeigeZoesGeheimnisse
  }
];

/*
  ================================================
  2. DATEN: Die Geheimnisse sind ebenfalls ROT13
  ================================================

  Umlaute, Zahlen, Leerzeichen und Emojis verändert ROT13 nicht.
  Die verschlüsselten Texte werden erst beim Anzeigen entschlüsselt.
*/
const geheimnisseRot13 = {
  luna: [
    {
      symbol: "🌙",
      kategorie: "Zvffvba",
      botschaft: "Svaqr qerv ehaqr Qvatr vz Enhz. Qnf Pbqrjbeg ynhgrg: Zbaqxrxf."
    },
    {
      symbol: "🔎",
      kategorie: "Uvajrvf",
      botschaft: "Rva thgre Fcvba orbonpugrg mhrefg haq unaqryg qnaa."
    },
    {
      symbol: "🕵️‍♀️",
      kategorie: "Flzoby",
      botschaft: "Zbaq-Ntragva"
    }
  ],

  mia: [
    {
      symbol: "⭐",
      kategorie: "Pbqr-Eägfry",
      botschaft: "Xanpxr qra Pbqr 13-1-20. Gvcc: N=1, O=2, P=3."
    },
    {
      symbol: "🐈",
      kategorie: "Yöfhat",
      botschaft: "Qnf Yöfhatfjbeg ynhgrg: Xngmr."
    },
    {
      symbol: "✍️",
      kategorie: "Aäpufgr Zvffvba",
      botschaft: "Fpuervor fryofg rvar Obgfpunsg haq irefpuyüffryr fvr zvg EBG13."
    }
  ],

  zoe: [
    {
      symbol: "🦄",
      kategorie: "Xerngvinhsgent",
      botschaft: "Resvaqr rvara trurvzra Unaqfpuynt zvg qerv Orjrthatra."
    },
    {
      symbol: "💪",
      kategorie: "Zhgznpure",
      botschaft: "Cebtenzzvrera urvßg nhfcebovrera, Sruyre svaqra haq jrvgreznpura."
    },
    {
      symbol: "🎨",
      kategorie: "Obahf",
      botschaft: "Trfgnygr vz Cnfgryy-Gurzr rvar rvtrar Trurvzavf-Mrvyr."
    }
  ]
};

const formular = document.querySelector("#login-form");
const namensFeld = document.querySelector("#name");
const passwortFeld = document.querySelector("#passwort");
const ausgabe = document.querySelector("#ausgabe");

formular.addEventListener("submit", pruefeAnmeldung);

/*
  Diese Funktion läuft, wenn das Formular abgeschickt wird.
*/
function pruefeAnmeldung(event) {
  event.preventDefault();

  const eingegebenerName = namensFeld.value.trim().toLowerCase();
  const eingegebenesPasswort = passwortFeld.value.trim().toLowerCase();
  const eingegebenesPasswortRot13 = rot13(eingegebenesPasswort);

  const benutzer = benutzerListe.find((eintrag) => {
    const nameStimmt = eintrag.name === eingegebenerName;
    const passwortStimmt = eintrag.passwortRot13 === eingegebenesPasswortRot13;
    return nameStimmt && passwortStimmt;
  });

  passwortFeld.value = "";

  if (!benutzer) {
    zeigeFehler();
    passwortFeld.focus();
    return;
  }

  // Für jede Name-Passwort-Kombination wird ihre eigene Funktion aufgerufen.
  benutzer.geheimnisFunktion();
}

/*
  ROT13 ersetzt jeden Buchstaben durch den Buchstaben 13 Stellen weiter.
  Weil das Alphabet 26 Buchstaben hat, verschlüsselt dieselbe Funktion einen
  Text und entschlüsselt ihn auch wieder.
*/
function rot13(text) {
  return text.replace(/[a-zA-Z]/g, (buchstabe) => {
    const anfang = buchstabe <= "Z" ? 65 : 97;
    const stelle = buchstabe.charCodeAt(0) - anfang;
    const neueStelle = (stelle + 13) % 26;
    return String.fromCharCode(anfang + neueStelle);
  });
}

function zeigeFehler() {
  ausgabe.className = "ausgabe fehler";
  ausgabe.replaceChildren();

  const meldung = document.createElement("p");
  meldung.textContent = "⛔ Zugriff verweigert: Du bist nicht berechtigt, die Geheimnisse zu sehen.";
  ausgabe.append(meldung);
}

/*
  Diese drei Funktionen zeigen, dass unterschiedliche Anmeldungen
  unterschiedliche Funktionen aufrufen können.
*/
function zeigeLunasGeheimnisse() {
  zeigeGeheimnisTabelle("luna", "Trurvzr Zbaqzvffvba");
}

function zeigeMiasGeheimnisse() {
  zeigeGeheimnisTabelle("mia", "Fgrearapbqr trxanpxg");
}

function zeigeZoesGeheimnisse() {
  zeigeGeheimnisTabelle("zoe", "Ebfn Trurvzynobe");
}

/*
  Diese Hilfsfunktion baut mit JavaScript eine Tabelle aus den Daten auf.
  createElement und textContent sind bewusst gewählt: So sieht man Schritt für
  Schritt, welche HTML-Elemente JavaScript erzeugt.
*/
function zeigeGeheimnisTabelle(name, titelRot13) {
  const daten = geheimnisseRot13[name];

  ausgabe.className = "ausgabe erfolg";
  ausgabe.replaceChildren();

  const titel = document.createElement("h2");
  titel.textContent = `✅ Zugriff erlaubt: ${rot13(titelRot13)}`;

  const begruessung = document.createElement("p");
  begruessung.textContent = `Willkommen, Agent:in ${name[0].toUpperCase() + name.slice(1)}! Deine Akte enthält ${daten.length} geheime Einträge.`;

  const rahmen = document.createElement("div");
  rahmen.className = "tabellen-rahmen";

  const tabelle = document.createElement("table");
  const kopf = document.createElement("thead");
  const kopfZeile = document.createElement("tr");

  ["Symbol", "Kategorie", "Geheime Botschaft"].forEach((text) => {
    const zelle = document.createElement("th");
    zelle.scope = "col";
    zelle.textContent = text;
    kopfZeile.append(zelle);
  });

  kopf.append(kopfZeile);
  tabelle.append(kopf);

  const tabellenKoerper = document.createElement("tbody");

  daten.forEach((eintrag) => {
    const zeile = document.createElement("tr");

    const symbolZelle = document.createElement("td");
    symbolZelle.textContent = eintrag.symbol;

    const kategorieZelle = document.createElement("td");
    kategorieZelle.textContent = rot13(eintrag.kategorie);

    const botschaftZelle = document.createElement("td");
    botschaftZelle.textContent = rot13(eintrag.botschaft);

    zeile.append(symbolZelle, kategorieZelle, botschaftZelle);
    tabellenKoerper.append(zeile);
  });

  tabelle.append(tabellenKoerper);
  rahmen.append(tabelle);
  ausgabe.append(titel, begruessung, rahmen);
}
