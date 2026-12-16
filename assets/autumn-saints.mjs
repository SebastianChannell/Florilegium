// Proper of Saints, XIV pp. v–viii and XV pp. v–vii. Use printed pages.
// XV's scan skips pp. 54–55 and several leaves near the end of November.
// The contents supply pp. 55, 394 and 396. Keep the seasonal prayer chapter.
const fixed = {
  "08-23": "St. Philip Benizi (p. 57)",
  "08-24": "St. Bartholomew, Apostle (p. 63)",
  "08-25": "St. Louis, King of France (p. 69)",
  "08-26": "St. Zephyrinus, Pope and Martyr (p. 82)",
  "08-27": "St. Joseph Calasanctius (p. 84)",
  "08-28": "St. Augustine (p. 92) and St. Hermes (p. 107)",
  "08-29": "The Decollation of St. John the Baptist (p. 108) and St. Sabina (p. 113)",
  "08-30": "St. Rose of Lima (p. 116) and SS. Felix and Adauctus (p. 122)",
  "08-31": "St. Raymund Nonnatus (p. 123)",
  "09-01": "St. Giles (p. 128) and the Twelve Brothers (p. 132)",
  "09-02": "St. Stephen, King of Hungary (p. 133)",
  "09-05": "St. Laurence Justinian (p. 139)",
  "09-08": "The Nativity of the Blessed Virgin Mary (p. 146)",
  "09-09": "Second Day within the Octave of the Nativity (p. 181) and St. Gorgonius (p. 167)",
  "09-10": "St. Nicholas of Tolentino (p. 184)",
  "09-11": "Fourth Day within the Octave of the Nativity (p. 187) and SS. Protus and Hyacinth (p. 188)",
  "09-12": "Fifth Day within the Octave of the Nativity (p. 191)",
  "09-13": "Sixth Day within the Octave of the Nativity (p. 193)",
  "09-14": "The Exaltation of the Holy Cross (p. 196)",
  "09-15": "Octave Day of the Nativity (p. 203) and St. Nicomedes (p. 205)",
  "09-16": "SS. Cornelius and Cyprian (p. 221) and SS. Euphemia, Lucy and Geminian (p. 228)",
  "09-17": "The Stigmata of St. Francis (p. 229) and, at Bingen, St. Hildegarde (p. 234)",
  "09-18": "St. Joseph of Cupertino (p. 236)",
  "09-19": "St. Januarius and his Companions (p. 241)",
  "09-20": "St. Eustace and his Companions (p. 244)",
  "09-21": "St. Matthew, Apostle and Evangelist (p. 248)",
  "09-22": "St. Thomas of Villanova (p. 252) and St. Maurice and his Companions (p. 256)",
  "09-23": "St. Linus (p. 257) and St. Thecla (p. 258)",
  "09-24": "Our Lady of Ransom (p. 261)",
  "09-26": "St. Cyprian and St. Justina (p. 266)",
  "09-27": "SS. Cosmas and Damian (p. 268)",
  "09-28": "St. Wenceslas (p. 273)",
  "09-29": "Dedication of St. Michael the Archangel (p. 277)",
  "09-30": "St. Jerome (p. 284)",
  "10-01": "St. Remigius, Apostle of the Franks (p. 306)",
  "10-02": "The Holy Guardian Angels (p. 316)",
  "10-04": "St. Francis of Assisi (p. 324)",
  "10-05": "St. Placid and his Companions (p. 338)",
  "10-06": "St. Bruno (p. 348)",
  "10-07": "St. Mark and SS. Sergius, Bacchus, Marcellus and Apuleius (p. 354), St. Justina (p. 356) and Our Lady of Victory (p. 357)",
  "10-08": "St. Bridget (p. 360)",
  "10-09": "SS. Dionysius, Rusticus and Eleutherius (p. 368)",
  "10-10": "St. Francis Borgia (p. 377)",
  "10-13": "St. Edward the Confessor, King of England (p. 382)",
  "10-14": "St. Callixtus I (p. 387)",
  "10-15": "St. Teresa (p. 394)",
  "10-17": "St. Hedwige (p. 409)",
  "10-18": "St. Luke, Evangelist (p. 414)",
  "10-19": "St. Peter of Alcantara (p. 422)",
  "10-20": "St. John Cantius (p. 428)",
  "10-21": "St. Hilarion (p. 433) and St. Ursula and her Companions (p. 437)",
  "10-24": "St. Raphael, Archangel (p. 439)",
  "10-25": "SS. Chrysanthus and Daria (p. 442)",
  "10-26": "St. Evaristus (p. 445)",
  "10-28": "SS. Simon and Jude, Apostles (p. 447)",
  "10-31": "Vigil of All Saints (p. 451)",
  "11-01": "All Saints (p. 55)",
  "11-03": "Third Day within the Octave of All Saints (p. 162), the Holy Relics (Mass, p. 165, and Vespers, p. 172) and St. Hubert (p. 180)",
  "11-04": "St. Charles (p. 182) and SS. Vitalis and Agricola (p. 193)",
  "11-05": "Fifth Day within the Octave of All Saints (p. 197)",
  "11-06": "Sixth Day within the Octave of All Saints (p. 203)",
  "11-07": "Seventh Day within the Octave of All Saints (p. 210)",
  "11-08": "Octave Day of All Saints (p. 219) and the Four Crowned Martyrs (p. 221)",
  "11-09": "Dedication of the Basilica of Saint Saviour (p. 255) and St. Theodore (p. 263)",
  "11-10": "St. Andrew Avellino (p. 264) and SS. Tryphon, Respicius and Nympha (p. 270)",
  "11-11": "St. Martin, Bishop (p. 271) and St. Mennas (p. 286)",
  "11-12": "St. Martin I (p. 287)",
  "11-13": "St. Didacus (p. 293)",
  "11-14": "St. Josaphat (p. 298)",
  "11-15": "St. Gertrude (p. 307)",
  "11-17": "St. Gregory Thaumaturgus (p. 317)",
  "11-18": "Dedication of the Basilicas of SS. Peter and Paul (p. 323)",
  "11-19": "St. Elizabeth of Hungary (p. 332) and St. Pontian (p. 339)",
  "11-20": "St. Felix of Valois (p. 341)",
  "11-21": "Presentation of the Blessed Virgin Mary (p. 345)",
  "11-22": "St. Cæcilia (p. 356)",
  "11-23": "St. Clement I (p. 373) and St. Felicitas (p. 383)",
  "11-24": "St. John of the Cross (p. 385) and St. Chrysogonus (p. 394)",
  "11-25": "St. Catharine (p. 396)",
  "11-26": "St. Sylvester, Abbot (p. 404) and St. Peter of Alexandria (p. 407)",
  "11-29": "Vigil of St. Andrew and St. Saturninus (p. 409)",
  "11-30": "St. Andrew, Apostle (p. 411)"
};

const differences = {
  "08-23": "The 1954 calendar also marks the Vigil of St. Bartholomew.",
  "09-03": "The 1954 calendar gives St. Pius X. Volume XIV has no separate reading for him.",
  "09-20": "The 1954 calendar also marks the Vigil of St. Matthew.",
  "10-03": "The 1954 calendar gives St. Thérèse of the Child Jesus. Volume XIV has no separate reading for her.",
  "10-09": "The 1954 calendar also gives St. John Leonardi.",
  "10-11": "The 1954 calendar gives the Maternity of the Blessed Virgin Mary. Volume XIV has no separate reading for it.",
  "10-16": "For St. Hedwige on the 1954 calendar, see October 17 (XIV, p. 409).",
  "10-17": "Volume XIV gives St. Hedwige. The 1954 calendar gives St. Margaret Mary Alacoque.",
  "10-27": "The 1954 calendar marks the Vigil of SS. Simon and Jude. Volume XIV gives the feast on October 28.",
  "11-15": "Volume XV gives St. Gertrude. The 1954 calendar gives St. Albert the Great and keeps St. Gertrude on November 16.",
  "11-16": "For St. Gertrude on the 1954 calendar, see November 15 (XV, p. 307)."
};

// Reading dates in the book, independent of precedence at Mass or Office.
export function withAutumnSaints(day, date, hour) {
  const key = date.toISOString().slice(5, 10);
  if (key < "08-23" || key > "11-30") return day;
  const readingVolume = key < "11-01" ? "XIV" : "XV";
  const notes = [...day.notes];
  const weekday = date.getUTCDay();
  const evening = hour === "evening";
  const entries = [];
  if (differences[key]) notes.push(differences[key]);
  if (["09-09","09-11","09-12","09-13","09-15"].includes(key)) {
    notes.push("Volume XIV retains the octave of Our Lady’s Nativity, absent from the 1954 general calendar.");
  }
  const mary = !weekday && key >= "09-09" && key <= "09-15";
  const sorrows = !weekday && key >= "09-15" && key <= "09-21";
  const rosary = !weekday && key >= "10-01" && key <= "10-07";
  if (mary) entries.push("The Most Holy Name of Mary (p. 171)");
  if (sorrows) entries.push("The Seven Dolours of the Blessed Virgin Mary (p. 208)");
  if (rosary) entries.push("The Most Holy Rosary (p. 295)");
  if (mary !== (key === "09-12")) notes.push("Volume XIV gives the Holy Name of Mary on the Sunday after her Nativity (p. 171). The 1954 calendar gives September 12.");
  if (sorrows !== (key === "09-15")) notes.push("Volume XIV gives the Seven Dolours on the third Sunday of September (p. 208). The 1954 calendar gives September 15.");
  if (rosary !== (key === "10-07")) notes.push("Volume XIV gives the Holy Rosary on the first Sunday of October (p. 295). The 1954 calendar gives October 7.");

  // XV p. 84, n. 1. Vespers of the Dead precede the commemoration.
  const transfer = date.getUTCMonth() === 10 && new Date(Date.UTC(date.getUTCFullYear(),10,2)).getUTCDay() === 0;
  if (transfer && key <= "11-03") notes.push("All Souls is transferred from Sunday to Monday, November 3 (XV, p. 84, note 1).");
  if (key === (transfer ? "11-03" : "11-02")) entries.push("All Souls’ Day (p. 98), Matins (p. 103), Lauds (p. 133) and Mass (p. 147)");
  // XV p. vii expressly corrects the heading on p. 226.
  if (!weekday && key >= "11-09" && key <= "11-15") {
    entries.push("The Dedication of Churches in France (p. 226)");
    notes.push("Volume XV places this French observance on the Sunday after the octave of All Saints (erratum, p. vii). The translator notes the October observance in Ireland and individual anniversaries in England.");
  }
  if (fixed[key]) entries.push(fixed[key]);
  const reading = [day.reading, entries.length && "Volume " + readingVolume + " · " + entries.join(". ") + "."].filter(Boolean).join(" ");
  if (evening) {
    if (key === "09-07") entries.push("First Vespers of the Nativity of the Blessed Virgin Mary (p. 151)");
    if (key === "09-08") entries.push("Second Vespers (p. 166) and commemoration of St. Gorgonius (p. 167)");
    if (key === "10-31") entries.push("First Vespers of All Saints (Volume XV, p. 57)");
    if (key === "11-01") entries.push("Second Vespers (p. 82)");
    if (key === (transfer ? "11-02" : "11-01")) entries.push("Vespers of the Dead (p. 84)");
    if (weekday === 6 && key >= "11-08" && key <= "11-14") entries.push("First Vespers of the Dedication of Churches in France (p. 229)");
  }
  if (!entries.length) return { ...day, notes };
  if (day.volume === "I") return { ...day, readingVolume, reading, saints: reading };
  return { ...day, notes, readingVolume, reading, commemoration: entries.join(". ") };
}
