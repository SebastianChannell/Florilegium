// Volume III, contents v–vii. These are readings for the optional memento
// on p. 47, including local devotions, not a list of obligatory feasts.
const january = {
  6: "The Epiphany of Our Lord (p. 121)",
  7: "Second Day within the Octave of the Epiphany (p. 165)",
  8: "Third Day within the Octave of the Epiphany (p. 175)",
  9: "Fourth Day within the Octave of the Epiphany (p. 190)",
  10: "Fifth Day within the Octave of the Epiphany (p. 203)",
  11: "Sixth Day within the Octave of the Epiphany and commemoration of St. Hyginus (pp. 214, 224)",
  12: "Seventh Day within the Octave of the Epiphany (p. 226)",
  13: "Octave of the Epiphany (p. 236)",
  14: "St. Hilary (p. 281)",
  15: "St. Paul the First Hermit and St. Maurus (pp. 299, 304)",
  16: "St. Marcellus (p. 315)",
  17: "St. Antony, Abbot (p. 319)",
  18: "St. Peter’s Chair at Rome (p. 330)",
  19: "St. Canute (p. 351). The 1954 calendar commemorates him with SS. Marius, Martha, Audifax and Abachum",
  20: "St. Fabian and St. Sebastian (p. 356)",
  21: "St. Agnes (p. 368)",
  22: "SS. Vincent and Anastasius (p. 387)",
  23: "St. Raymund of Pegnafort and St. Ildephonsus (pp. 403, 412). The 1954 calendar commemorates St. Emerentiana with St. Raymund",
  24: "St. Timothy (p. 418)",
  25: "Conversion of St. Paul (p. 423)",
  26: "St. Polycarp and St. Paula (pp. 435, 441)",
  27: "St. John Chrysostom (p. 449)",
  28: "Second feast of St. Agnes and Blessed Charlemagne (pp. 465, 467). The 1954 calendar gives St. Peter Nolasco with a commemoration of St. Agnes",
  29: "St. Francis de Sales (p. 484)",
  30: "St. Martina (p. 496)",
  31: "St. Peter Nolasco (p. 502). The 1954 calendar gives St. John Bosco. Guéranger leaves St. Titus to the first vacant day, often in February (p. 508)"
};

// Gregorian computus (Meeus/Jones/Butcher), UTC like prayerDay.
export function septuagesima(year) {
  const a = year % 19, b = Math.floor(year / 100), c = year % 100;
  const d = Math.floor(b / 4), e = b % 4;
  const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19*a + b - d - g + 15) % 30;
  const l = (32 + 2*e + 2*Math.floor(c / 4) - h - c % 4) % 7;
  const m = Math.floor((a + 11*h + 22*l) / 451);
  const n = h + l - 7*m + 114;
  return Date.UTC(year, Math.floor(n / 31) - 1, n % 31 + 1 - 63);
}

export function epiphanyDay(date) {
  const jan = date.getUTCMonth() === 0;
  const d = date.getUTCDate();
  const last = !jan && d === 2;
  let entry = jan ? january[d] : last
    ? "Purification of the Blessed Virgin (p. 520)" : "St. Ignatius (p. 513)";
  const sinceSept = (+date - septuagesima(date.getUTCFullYear())) / 86400000;
  const notes = [];
  if (sinceSept >= 0) {
    notes.push("Septuagesima has begun. Guéranger’s forty days of Christmas continue through February 2. These private prayers retain the text of Chapter IV (pp. 1, 34–50).");
  }
  if (date.getUTCDay() === 0) {
    const sunday = Math.floor(((jan ? d : 31 + d) - 7) / 7) + 1;
    if (sinceSept >= 0) {
      const name = ["Septuagesima Sunday (p. 584)", "Sexagesima Sunday (p. 590)", "Quinquagesima Sunday (p. 597)"][sinceSept / 7];
      entry = last ? name : name + ". Also in this volume for today, " + entry;
      if (sunday === 2) notes.push("Septuagesima takes precedence over the Most Holy Name of Jesus, assigned here to the Second Sunday after the Epiphany (pp. 256, 569). The 1954 calendar places the Holy Name before Epiphany.");
      if (last) notes.push("Guéranger defers the Purification to February 3. The blessing of candles and procession remain today (pp. 532, 569).");
    } else if (sunday === 1) {
      if (d < 13) entry = "Sunday within the Octave of the Epiphany (p. 156). " + entry;
      notes.push("The 1954 calendar observes the Holy Family. Guéranger follows the Epiphany octave (pp. 156, 236).");
    } else if (sunday === 2) {
      notes.push("Second Sunday after the Epiphany · Guéranger keeps the Most Holy Name of Jesus today (pp. 256, 263). The 1954 calendar places it before Epiphany.");
    } else if (sunday >= 3) {
      entry += ". " + (sunday === 3 ? "Third Sunday after the Epiphany (p. 569)" : "Fourth Sunday after the Epiphany (p. 579)") + " may be commemorated when a Double feast takes precedence (p. 569)";
    }
  }
  return { volume: "III", commemoration: entry, notes, concludingPrayer: last };
}
