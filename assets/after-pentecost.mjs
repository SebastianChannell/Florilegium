import { septuagesima } from "./epiphany.mjs?v=2";
import { proper, calendarNotes } from "./paschal.mjs?v=3";

const day = 86400000;
// X, contents vii–viii. Daily entries end with the Sacred Heart.
const early = [
  "Feast of the Most Holy Trinity (p. 108)",
  "Monday after Trinity Sunday (p. 150)",
  "Tuesday after Trinity Sunday (p. 167)",
  "Wednesday after Trinity Sunday (p. 183) and First Vespers of Corpus Christi (p. 198)",
  "Corpus Christi (p. 203)",
  "Friday within the Octave of Corpus Christi (p. 307)",
  "Saturday within the Octave of Corpus Christi (p. 323)",
  "Sunday within the Octave of Corpus Christi (p. 341)",
  "Monday within the Octave of Corpus Christi (p. 367)",
  "Tuesday within the Octave of Corpus Christi (p. 386)",
  "Wednesday within the Octave of Corpus Christi (p. 402)",
  "Octave of Corpus Christi (p. 420)",
  "Feast of the Sacred Heart of Jesus (p. 436)"
];
// XI, contents viii–xxii, beginning with the fourth Sunday.
const sundays = [121,138,156,178,198,222,257,280,297,317,337,355,368,384,407,425,438,454,472,486];
const resumed = [515,520,524,529];

export function afterPentecostDay(date, hour) {
  const year = date.getUTCFullYear();
  const pentecost = septuagesima(year) + 112 * day;
  const offset = (date - pentecost) / day;
  const dec3 = new Date(Date.UTC(year, 11, 3));
  const advent = +dec3 - dec3.getUTCDay() * day;
  if (offset < 7 || date >= advent) return null;

  const week = Math.floor(offset / 7);
  const last = (advent - pentecost) / (7 * day) - 1;
  const volume = week < 4 ? "X" : "XI";
  const notes = [];
  if (hour === "evening" && +date === advent - day) {
    notes.push("The 1954 Office begins Advent at First Vespers. These private prayers keep the Salve Regina through Saturday and change on Advent Sunday (XI, pp. 22–23).");
  }
  let entry = early[offset - 7];
  if (!entry) {
    // XI, pp. 486, 501. Always reserve the last formulary for the final Sunday.
    if (week === last) entry = "Twenty-fourth and Last Sunday after Pentecost (p. 501)";
    else if (week > 23) {
      const n = 7 - (last - week);
      entry = ["Third","Fourth","Fifth","Sixth"][n - 3] + " Sunday after the Epiphany, resumed (p. " + resumed[n - 3] + ")";
    } else if (week === 2) entry = early[7];
    else if (week === 3) entry = "Third Sunday after Pentecost (p. 467)";
    else entry = "Sunday " + week + " after Pentecost (p. " + sundays[week - 4] + ")";
    if (date.getUTCDay()) entry = "This week’s Sunday reading · " + entry;
  }
  if (last === 23 && week === 22) {
    notes.push("Guéranger anticipates the Mass of the Twenty-third Sunday on Saturday or the nearest earlier day of this week free of a double or semi-double feast (XI, p. 486).");
  }
  if (offset >= 20 && offset <= 26) {
    notes.push("The 1954 calendar keeps the octave of the Sacred Heart. Volume X gives the feast and the Third Sunday separately (pp. 436, 467).");
  }
  if (date.getUTCMonth() === 9 && date.getUTCDate() >= 25 && !date.getUTCDay()) {
    notes.push("The 1954 calendar keeps Christ the King today. This reading follows the Sunday in Volume XI.");
  }
  // VIII supplies the May saints even when Easter is early. XI, preface v,
  // separates the later Proper of Saints from the Sunday cycle.
  const key = date.toISOString().slice(5, 10);
  const saint = proper[key];
  const reading = "Volume " + volume + " · " + entry + "." + (saint ? " Volume VIII · " + saint + "." : "");
  const commemoration = [saint && "Where kept, " + saint, calendarNotes[key]].filter(Boolean).join(". ");
  return { volume, reading, commemoration, readingVolume: "VIII", notes };
}
