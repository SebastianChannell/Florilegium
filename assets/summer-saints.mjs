// Proper of the Saints, XII (contents v–viii) and XIII (iii–vi).
// Printed page numbers, independent of the PDF leaf and the seasonal volume.
// XII's June 25 and July 4 headings correct the contents' 413 and 553.
const fixed = {
  "06-02": "SS. Marcellinus, Peter and Erasmus (p. 71)",
  "06-03": "St. Clotilde, Queen of the Franks (p. 82)",
  "06-04": "St. Francis Caracciolo (p. 97)",
  "06-05": "St. Boniface, Apostle of Germany (p. 106)",
  "06-06": "St. Norbert (p. 120)",
  "06-08": "St. William, Bishop (p. 127)",
  "06-09": "SS. Primus and Felician (p. 135)",
  "06-10": "St. Margaret, Queen of Scotland (p. 139)",
  "06-11": "St. Barnabas, Apostle (p. 147)",
  "06-12": "St. John of Sahagun (p. 154), St. Basilides and Companions (p. 162) and St. Leo III (p. 165)",
  "06-13": "St. Anthony of Padua (p. 177)",
  "06-14": "St. Basil the Great (p. 187)",
  "06-15": "SS. Vitus, Modestus and Crescentia (p. 208)",
  "06-16": "SS. Cyr and Julitta (p. 213)",
  "06-18": "SS. Mark and Marcellian (p. 224)",
  "06-19": "St. Juliana Falconieri (p. 228) and SS. Gervase and Protase (p. 239)",
  "06-20": "St. Silverius (p. 248)",
  "06-21": "St. Aloysius Gonzaga (p. 252)",
  "06-22": "St. Alban, Proto-Martyr of England (p. 262) and St. Paulinus (p. 270)",
  "06-23": "Vigil of St. John the Baptist (p. 285)",
  "06-24": "Nativity of St. John the Baptist (p. 290)",
  "06-25": "St. William, Abbot (p. 341)",
  "06-26": "SS. John and Paul (p. 348)",
  "06-27": "Fourth Day within the Octave of St. John the Baptist (p. 358)",
  "06-28": "Vigil of SS. Peter and Paul (p. 365), St. Leo II (p. 368) and St. Irenæus (p. 379)",
  "06-29": "SS. Peter and Paul, Apostles (p. 393)",
  "06-30": "Commemoration of St. Paul, Apostle (p. 448)",
  "07-01": "Octave Day of St. John the Baptist (p. 487)",
  "07-02": "Visitation of the Blessed Virgin Mary (p. 497) and SS. Processus and Martinianus (pp. 509–510)",
  "07-03": "Fifth Day within the Octave of SS. Peter and Paul (p. 528)",
  "07-04": "Sixth Day within the Octave of SS. Peter and Paul (p. 535)",
  "07-05": "SS. Cyril and Methodius (p. 542)",
  "07-06": "Octave Day of SS. Peter and Paul (p. 554)",

  "07-08": "St. Elizabeth, Queen of Portugal (p. 55)",
  "07-10": "The Seven Brothers and SS. Rufina and Secunda (p. 63)",
  "07-11": "St. Pius I (p. 72)",
  "07-12": "St. John Gualbert (p. 75) and SS. Nabor and Felix (p. 85)",
  "07-13": "St. Anacletus (p. 86)",
  "07-14": "St. Bonaventure (p. 89)",
  "07-15": "St. Henry, Emperor (p. 105)",
  "07-16": "Our Lady of Mount Carmel (p. 113)",
  "07-17": "St. Alexius (p. 125)",
  "07-18": "St. Camillus of Lellis (p. 130) and St. Symphorosa and her seven sons (p. 138)",
  "07-19": "St. Vincent de Paul (p. 142)",
  "07-20": "St. Jerome Æmilian (p. 154) and St. Margaret, Virgin and Martyr (p. 161)",
  "07-21": "St. Praxedes (p. 165)",
  "07-22": "St. Mary Magdalene (p. 168)",
  "07-23": "St. Apollinaris (p. 182) and St. Liborius (p. 186)",
  "07-24": "St. Christina (p. 188)",
  "07-25": "St. James the Great (p. 190) and St. Christopher (p. 197)",
  "07-26": "St. Anne, Mother of the Blessed Virgin Mary (p. 199)",
  "07-27": "St. Pantaleon (p. 214)",
  "07-28": "SS. Nazarius, Celsus and Victor and St. Innocent (p. 216)",
  "07-29": "St. Martha (p. 223) and SS. Felix, Simplicius, Faustinus and Beatrice (p. 232)",
  "07-30": "SS. Abdon and Sennen (p. 234)",
  "07-31": "St. Ignatius (p. 236)",
  "08-01": "St. Peter’s Chains (p. 246) and the Seven Brothers Machabees (p. 251)",
  "08-02": "St. Alphonsus Mary Liguori (p. 255) and St. Stephen I (p. 265)",
  "08-03": "Invention of St. Stephen, Protomartyr (p. 267)",
  "08-04": "St. Dominic (p. 273)",
  "08-05": "Our Lady of the Snow (p. 284)",
  "08-06": "Transfiguration of Our Lord (p. 293) and SS. Sixtus II, Felicissimus and Agapitus (p. 310)",
  "08-07": "St. Cajetan (p. 314) and St. Donatus (p. 320)",
  "08-08": "SS. Cyriacus, Largus and Smaragdus (p. 321)",
  "08-09": "Vigil of St. Laurence and St. Romanus (p. 324)",
  "08-10": "St. Laurence, Deacon and Martyr (p. 327)",
  "08-11": "Second Day within the Octave of St. Laurence and SS. Tiburtius and Susanna (p. 357)",
  "08-12": "St. Clare (p. 361)",
  "08-13": "St. Radegonde, Queen of France (p. 370) and SS. Hippolytus and Cassian (p. 379)",
  "08-14": "Vigil of the Assumption (p. 381) and St. Eusebius (p. 386)",
  "08-15": "Assumption of the Blessed Virgin Mary (p. 387)",
  "08-16": "St. Hyacinth (p. 448) and St. Roch (p. 455)",
  "08-17": "Octave Day of St. Laurence (p. 458)",
  "08-18": "Fourth Day within the Octave of the Assumption (p. 463) and St. Agapitus (p. 467)",
  "08-19": "Fifth Day within the Octave of the Assumption (p. 471)",
  "08-20": "St. Bernard (p. 477)",
  "08-21": "St. Jane Frances Fremiot de Chantal (p. 490)",
  "08-22": "Octave Day of the Assumption (p. 501) and SS. Timothy, Hippolytus and Symphorian (p. 504)"
};

const firstVespers = {
  "06-23": "the Nativity of St. John the Baptist (p. 295)",
  "06-28": "SS. Peter and Paul (p. 399)",
  "07-01": "the Visitation (p. 504)",
  "08-09": "St. Laurence (p. 330)",
  "08-14": "the Assumption (p. 391)"
};

const differences = {
  "06-03": "St. Clotilde is outside the 1954 general calendar.",
  "06-08": "St. William is outside the 1954 general calendar.",
  "06-12": "Volume XII also includes St. Leo III, absent from the 1954 general calendar.",
  "06-16": "SS. Cyr and Julitta are outside the 1954 general calendar.",
  "06-18": "The 1954 calendar also lists St. Ephraem. Volume XII gives SS. Mark and Marcellian.",
  "06-22": "Volume XII includes St. Alban alongside St. Paulinus of the 1954 general calendar.",
  "06-28": "Volume XII includes St. Leo II today. The 1954 calendar places him on July 3.",
  "07-03": "For St. Leo II on the 1954 calendar, see June 28 (XII, p. 368).",
  "07-05": "The 1954 calendar gives St. Anthony Mary Zaccaria and places SS. Cyril and Methodius on July 7.",
  "07-07": "For SS. Cyril and Methodius on the 1954 calendar, see July 5 (XII, p. 542).",
  "07-24": "The 1954 calendar lists the Vigil of St. James. Volume XIII gives St. Christina.",
  "08-09": "The 1954 calendar also lists St. John Vianney. Volume XIII gives the Vigil and St. Romanus.",
  "08-13": "Volume XIII also includes St. Radegonde, absent from the 1954 general calendar.",
  "08-16": "Volume XIII gives St. Hyacinth and St. Roch. The 1954 calendar places St. Hyacinth on August 17.",
  "08-17": "For St. Hyacinth on the 1954 calendar, see August 16 (XIII, p. 448).",
  "08-19": "The 1954 calendar also lists St. John Eudes. Volume XIII gives the fifth day of the octave.",
  "08-22": "Volume XIII keeps the Octave Day of the Assumption. The 1954 calendar gives the Immaculate Heart of Mary."
};

// The readings accompany the seasonal prayers even if June falls in
// Paschal Time. Never replace a fixed reading when a movable feast coincides.
export function withSummerSaints(day, date, hour) {
  const key = date.toISOString().slice(5, 10);
  if (key < "06-02" || key > "08-22") return day;
  const readingVolume = key <= "07-07" ? "XII" : "XIII";
  const notes = [...day.notes];
  if (differences[key]) notes.push(differences[key]);
  const sunday = date.getUTCDay() === 0;
  const blood = sunday && key >= "07-01" && key <= "07-07";
  const joachim = sunday && key >= "08-16" && key <= "08-22";
  if (blood !== (key === "07-01")) {
    notes.push("Volume XII keeps the Most Precious Blood on the first Sunday of July (p. 467). The 1954 calendar keeps it on July 1.");
  }
  if (joachim !== (key === "08-16")) {
    notes.push("Volume XIII keeps St. Joachim on the Sunday after the Assumption (pp. 434–435). The 1954 calendar keeps him on August 16.");
  }
  const entry = [
    blood && "Most Precious Blood of Our Lord Jesus Christ (p. 467)",
    joachim && "St. Joachim, Father of the Blessed Virgin Mary (p. 434)",
    fixed[key]
  ].filter(Boolean).join(". ");
  if (!entry) return { ...day, notes };
  const vespers = hour === "evening" && firstVespers[key];
  return {
    ...day, notes, readingVolume,
    reading: day.reading + " Volume " + readingVolume + " · " + entry + ".",
    commemoration: entry + (vespers ? ". First Vespers of " + vespers : "")
  };
}
