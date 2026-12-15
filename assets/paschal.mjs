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
  if (offset < -14 || offset > (deferred ? 8 : 7)) return null;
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
