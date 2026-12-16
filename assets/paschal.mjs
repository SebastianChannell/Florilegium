import { septuagesima } from "./epiphany.mjs?v=2";
import { saintReading } from "./lent.mjs?v=2";

const day = 86400000;
export function paschalDay(date, hour) {
  const year = date.getUTCFullYear();
  const easter = septuagesima(year) + 63 * day;
  const offset = (date - easter) / day;
  const march25 = (Date.UTC(year, 2, 25) - easter) / day;
  // VII, preface iii–iv and pp. 346, 350. Include Palm Sunday itself.
  const deferred = march25 >= -7 && march25 <= 7;
  if (offset < -14 || offset > 55) return null;
  if (offset > (deferred ? 8 : 7)) return laterPaschalDay(date, offset, hour);
  const notes = [];
  const volume = offset < 0 ? "VI" : "VII";
  let readingVolume = volume, commemoration = "";

  // VI pp. 1, 25–37, 632. These private prayers continue through
  // Holy Saturday evening, including the Gloria Patri and Ave Regina.
  if (offset > -14 && offset < -7) {
    readingVolume = "V";
    commemoration = saintReading(date, true).commemoration;
    if (offset === -9) {
      readingVolume = "VI";
      const other = commemoration ? ". Volume V · " + commemoration : "";
      commemoration = "The Seven Dolours of the Blessed Virgin (pp. 167–179)" + other;
    }
    if (offset === -13 && march25 === -14) {
      commemoration = "The Annunciation (p. 564), deferred from Passion Sunday";
    }
  }
  if (offset === -1 && hour === "evening") {
    notes.push("Guéranger keeps this evening with Holy Week (VI, p. 632). His Paschal prayers begin on Easter Sunday (VII, p. 1).");
  }
  if (deferred && offset === march25) {
    notes.push("Guéranger defers the Annunciation to the Monday after Low Sunday (VII, p. 350).");
  }
  if (deferred && offset === 7 && hour === "evening") {
    commemoration = "First Vespers of the Annunciation, with a commemoration of Low Sunday (pp. 346, 350)";
  }
  if (offset === 8) {
    notes.push("The Annunciation is kept today. Guéranger refers to Volume V, p. 564 for the instruction and Volume VII, pp. 350–366 for the Office and Mass.");
    commemoration = "The Annunciation of the Ever Blessed Virgin (p. 350)";
  }
  return { volume, readingVolume, commemoration, notes };
}

// VIII, contents v–viii. IX, preface v, sends readers back to VIII
// for saints where kept. These are reading references, not Office ranks.
export const proper = {
  "04-02": "St. Francis of Paula (p. 317)",
  "04-04": "St. Isidore (p. 321)",
  "04-05": "St. Vincent Ferrer (p. 327)",
  "04-11": "St. Leo the Great (p. 336)",
  "04-13": "St. Hermenegild (p. 346)",
  "04-14": "SS. Tiburtius, Valerian and Maximus (p. 352)",
  "04-17": "St. Anicetus (p. 356)",
  "04-21": "St. Anselm (p. 359)",
  "04-22": "SS. Soter and Caius (p. 370)",
  "04-23": "St. George (p. 374)",
  "04-24": "St. Fidelis of Sigmaringen (p. 382)",
  "04-25": "St. Mark (p. 389)",
  "04-26": "SS. Cletus and Marcellinus (p. 404)",
  "04-28": "St. Vitalis (p. 409)",
  "04-29": "St. Peter Martyr (p. 411)",
  "04-30": "St. Catharine of Sienna (p. 419)",
  "05-01": "SS. Philip and James the Less (p. 431)",
  "05-02": "St. Athanasius (p. 443)",
  "05-03": "The Finding of the Holy Cross (p. 455) and St. Alexander (p. 474)",
  "05-04": "St. Monica (p. 478)",
  "05-05": "St. Pius V (p. 488)",
  "05-06": "St. John before the Latin Gate (p. 500)",
  "05-07": "St. Stanislaus (p. 505)",
  "05-08": "The Apparition of St. Michael (p. 510)",
  "05-09": "St. Gregory Nazianzen (p. 523)",
  "05-10": "St. Antoninus (p. 533) and SS. Gordian and Epimachus (p. 537)",
  "05-12": "SS. Nereus, Achilleus and Flavia Domitilla (p. 540) and St. Pancras (p. 549)",
  "05-14": "St. Boniface (p. 551)",
  "05-16": "St. Ubaldus (p. 555) and St. John Nepomucen (p. 559)",
  "05-17": "St. Paschal Baylon (p. 566)",
  "05-18": "St. Venantius (p. 571)",
  "05-19": "St. Peter Celestine (p. 576) and St. Pudentiana (p. 580)",
  "05-20": "St. Bernardin of Sienna (p. 583)",
  "05-24": "Our Lady, the Help of Christians (p. 591)",
  "05-25": "St. Gregory VII (p. 608) and St. Urban (p. 649)",
  "05-26": "St. Philip Neri (p. 652), St. Eleutherius (p. 663) and St. Augustine of Canterbury (p. 668)",
  "05-27": "St. Mary Magdalene de Pazzi (p. 678) and St. John I (p. 683)",
  "05-30": "St. Felix I (p. 687) and St. Ferdinand III (p. 689)",
  "05-31": "St. Petronilla (p. 697) and St. Angela de Merici (p. 699)"
};

export const calendarNotes = {
  "04-14": "The 1954 calendar also lists St. Justin",
  "04-27": "The 1954 calendar lists St. Peter Canisius. Guéranger has no separate entry today",
  "04-28": "The 1954 calendar also lists St. Paul of the Cross",
  "05-13": "The 1954 calendar lists St. Robert Bellarmine. Guéranger has no separate entry today",
  "05-15": "The 1954 calendar lists St. John Baptist de la Salle. Guéranger has no separate entry today",
  "05-16": "St. John Nepomucen is a local observance",
  "05-24": "Guéranger includes this feast where kept",
  "05-26": "The 1954 calendar places St. Augustine on May 28",
  "05-27": "The 1954 calendar lists St. Bede and places St. Mary Magdalene de Pazzi on May 29",
  "05-28": "For St. Augustine on the 1954 calendar, see May 26 (p. 668)",
  "05-29": "For St. Mary Magdalene de Pazzi on the 1954 calendar, see May 27 (p. 678)",
  "05-30": "St. Ferdinand is a local observance",
  "05-31": "The 1954 calendar places St. Angela on June 1",
  "06-01": "For St. Angela on the 1954 calendar, see May 31 (p. 699)"
};

// Proper of the Time, beginning on Monday after Low Sunday (VIII)
// and the fifth Sunday after Easter (IX). Chapter IV is the same in
// VII–IX, pp. 29–45, including the direction to read the Propers on p. 36.
const pages = [
  113,120,125,130,135,141,
  148,165,169,174,180,187,193,
  199,223,229,236,241,246,254,
  259,276,282,287,293,298,305,
  113,130,152,158,167,194,200,
  206,220,227,236,244,253,266,
  277,342,365,385,400,416,433
];
const occasions = {
  14: "Second Sunday after Easter", 21: "The Patronage of St. Joseph",
  28: "Fourth Sunday after Easter", 35: "Fifth Sunday after Easter",
  36: "Rogation Monday", 37: "Rogation Tuesday", 38: "Rogation Wednesday and Ascension Eve",
  39: "The Ascension of Our Lord", 42: "Sunday within the Octave of the Ascension",
  46: "Octave of the Ascension", 48: "Vigil of Pentecost", 49: "Whit Sunday"
};
const gifts = ["Fear (p. 339)", "Godliness (p. 362)", "Knowledge (p. 382)",
  "Fortitude (p. 395)", "Counsel (p. 413)", "Understanding (p. 428)", "Wisdom (p. 444)"];

function laterPaschalDay(date, offset, hour) {
  const volume = offset < 35 ? "VIII" : "IX";
  const key = date.toISOString().slice(5, 10);
  const notes = [];
  if (hour === "evening" && offset === 55) {
    notes.push("The 1954 Office begins the Salve Regina at First Vespers of Trinity Sunday. These private prayers keep the Regina cœli through Whitsun Saturday and change on Sunday (X, pp. 22–23).");
  }
  if (offset === 17 || offset === 21) {
    notes.push("Guéranger keeps the Patronage of St. Joseph on the third Sunday after Easter (VIII, p. 199). The 1954 calendar places the solemnity on the preceding Wednesday.");
  }
  const title = occasions[offset] || (offset > 49 ? "Whitsun Week" : "Proper of the Time");
  let reading = "Volume " + volume + " · " + title + " (p. " + pages[offset - 8] + ").";
  if (offset >= 49) reading += " The Gift of " + gifts[offset - 49] + ".";
  const saints = proper[key] || "";
  if (saints) reading += " Volume VIII · " + saints + ".";
  const commemoration = [
    offset === 21 && "The Patronage of St. Joseph (p. 199)",
    saints && "Where kept, " + saints,
    calendarNotes[key]
  ].filter(Boolean).join(". ");
  return { volume, reading, readingVolume: "VIII", commemoration, notes };
}
