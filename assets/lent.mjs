import { septuagesima } from "./epiphany.mjs?v=2";

// Proper of the Saints, IV pp. 253–254 and V p. 403. Index the
// readings for the optional mention at night, not the rank of the Office.
const saints = {
  "02-03": ["St. Blase", 255],
  "02-04": ["St. Andrew Corsini", 258],
  "02-05": ["St. Agatha", 262],
  "02-06": ["St. Dorothy", 268],
  "02-07": ["St. Romuald", 273],
  "02-08": ["St. John of Matha", 277],
  "02-09": ["St. Apollonia", 283, 405],
  "02-10": ["St. Scholastica", 286, 408],
  "02-14": ["St. Valentine", 298, 420],
  "02-15": ["SS. Faustinus and Jovita", 300, 422],
  "02-18": ["St. Simeon", 303, 425],
  "02-22": ["St. Peter’s Chair at Antioch", 306, 428],
  "02-23": ["St. Peter Damian", 316, 438],
  "02-24": ["St. Matthias", 323, 445],
  "02-26": ["St. Margaret of Cortona", 328, 450],
  "03-04": ["St. Casimir", 335, 457],
  "03-06": ["SS. Perpetua and Felicitas", 339, 461],
  "03-07": ["St. Thomas of Aquin", 354, 476],
  "03-08": ["St. John of God", 363, 485],
  "03-09": ["St. Frances of Rome", 369, 491],
  "03-10": ["The Forty Martyrs", 376, 498],
  "03-12": ["St. Gregory the Great", 383, 505],
  "03-17": ["St. Patrick", null, 520],
  "03-18": ["St. Gabriel the Archangel", null, 529],
  "03-19": ["St. Joseph", null, 538],
  "03-21": ["St. Benedict", null, 549],
  "03-25": ["The Annunciation of the Ever Blessed Virgin", null, 564],
  "04-02": ["St. Francis of Paula", null, 598],
  "04-04": ["St. Isidore", null, 602],
  "04-05": ["St. Vincent Ferrer", null, 608],
  "04-09": ["St. Mary of Egypt", null, 616]
};

const differences = {
  "02-06": "The 1954 calendar commemorates St. Dorothy with St. Titus",
  "02-09": "The 1954 calendar commemorates St. Apollonia with St. Cyril of Alexandria",
  "02-11": "The 1954 calendar gives Our Lady of Lourdes. Guéranger has no separate entry today",
  "02-12": "The 1954 calendar gives the Seven Holy Founders of the Servites. Guéranger has no separate entry today",
  "02-26": "Guéranger includes this devotion outside the general 1954 calendar",
  "03-18": "The 1954 calendar gives St. Cyril of Jerusalem and places St. Gabriel on March 24",
  "03-24": "The 1954 calendar gives St. Gabriel today. Guéranger places him on March 18 (p. 529)",
  "03-27": "The 1954 calendar gives St. John Damascene. Guéranger has no separate entry today",
  "03-28": "The 1954 calendar gives St. John Capistran. Guéranger has no separate entry today",
  "04-09": "Guéranger includes this devotion outside the general 1954 calendar"
};
const psalms = [6, 31, 37, 50, 101, 129, 142];

export function penitentialDay(date, hour) {
  const year = date.getUTCFullYear();
  const offset = (date - septuagesima(year)) / 86400000;
  // V, preface iii–iv, ends on the Saturday of the fourth week.
  if (offset >= 49) return null;
  const vigil = offset === 20 && hour === "evening";
  const lent = offset >= 21 || vigil;
  const notes = [];
  const key = date.toISOString().slice(5, 10);
  const { commemoration, matthias } = saintReading(date, offset >= 21);
  if (matthias) notes.push("In leap years Guéranger keeps St. Matthias on February 25 (IV, p. 323 and V, p. 445).");
  if (key === "02-03" && offset >= 1 && offset % 7 === 1) {
    notes.push("The Purification was deferred from yesterday to today (III, pp. 532, 569).");
  }
  if (offset < 0) {
    notes.push("Septuagesima has yet to begin. For the interval after the Purification, DOMUS offers Volume IV’s prayers. Guéranger gives no separate daily form for these days (pp. 95, 253–254).");
  } else if (vigil) {
    notes.push("Guéranger begins the Lenten rite at Saturday Vespers (IV, p. 3). These night prayers follow Volume V.");
  } else if (offset >= 17 && offset <= 20) {
    notes.push("The fast begins on Ash Wednesday. Guéranger keeps the prayers of Quinquagesima until Saturday Vespers (IV, p. 3).");
  }
  return {
    volume: lent ? "V" : "IV", notes, commemoration, readingVolume: offset >= 21 ? "V" : "IV",
    psalm: lent ? null : psalms[date.getUTCDay()],
    closingSequence: vigil
  };
}

// VI, preface iv, refers Passion Week back to the Proper in V.
export function saintReading(date, useLent) {
  const year = date.getUTCFullYear();
  const key = date.toISOString().slice(5, 10);
  const leap = new Date(Date.UTC(year, 1, 29)).getUTCMonth() === 1;
  const matthias = leap && (key === "02-24" || key === "02-25");
  const saint = matthias ? (key === "02-25" ? saints["02-24"] : null) : saints[key];
  // Saturday's fixed reading remains in IV even after First Vespers.
  const page = saint?.[useLent ? 2 : 1];
  let commemoration = page ? saint[0] + " (p. " + page + ")" : "";
  if (key === (leap ? "02-28" : "02-27")) {
    commemoration = "The 1954 calendar gives St. Gabriel of Our Lady of Sorrows. Guéranger has no separate entry today";
  }
  if (differences[key]) commemoration += (commemoration ? ". " : "") + differences[key];
  return { commemoration, matthias };
}
