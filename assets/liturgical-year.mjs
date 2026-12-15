import { epiphanyDay } from "./epiphany.mjs?v=1";
import { adventDay, adventText } from "./advent.mjs?v=1";

// Vol. II, contents vi and pp. 34–50. Its final entry is the Vigil.
// Chapter IV assigns fixed prayers even when the Office differs.
export function prayerDay(iso) {
  const date = new Date(iso + "T00:00:00Z");
  if (!Number.isFinite(+date) || date.toISOString().slice(0, 10) !== iso) return null;
  const advent = adventDay(iso);
  if (advent) return { volume: "I", ...advent };
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();
  const sunday = date.getUTCDay() === 0;
  if (month === 12 && day >= 25) {
    const saints = {
      26: "St. Stephen, the First Martyr (p. 249)",
      27: "St. John, Apostle and Evangelist (p. 278)",
      28: "The Holy Innocents (p. 310)",
      29: "St. Thomas of Canterbury (p. 339)",
      30: sunday ? "Sunday within the Octave of Christmas (p. 374)" : "Sixth Day within the Octave of Christmas (p. 374)",
      31: "St. Sylvester, Pope and Confessor (p. 390)"
    };
    return { volume: "II", commemoration: saints[day] || "" };
  }
  if ((month === 1 && day >= 6) || (month === 2 && day <= 2)) return epiphanyDay(date);
  if (month !== 1) return null;
  const entries = [
    "", "The Circumcision of Our Lord (p. 409)",
    "Octave of St. Stephen (p. 434)",
    "Octave of St. John (p. 446)",
    "Octave of the Holy Innocents (p. 461)",
    "Vigil of the Epiphany, with a commemoration of St. Telesphorus (pp. 484–485). Guéranger also gives the English octave of St. Thomas of Canterbury (p. 473)"
  ];
  const firstSunday = 2 + (7 - new Date(Date.UTC(date.getUTCFullYear(), 0, 2)).getUTCDay()) % 7;
  const holyName = firstSunday <= 5 ? firstSunday : 2;
  let commemoration = entries[day];
  if (day === 5 && sunday) commemoration += ". Guéranger keeps the Vigil on Sunday itself";
  if (day === holyName) commemoration += ". The 1954 calendar gives the Holy Name of Jesus today. This reading follows Volume II";
  return { volume: "II", commemoration };
}

export async function prayerText(hour, day) {
  if (day.volume === "I") return adventText(hour, day);
  // Volumes II and III share Chapter IV, pp. 34–50.
  let text = await christmasFile(hour, ":::parallel");
  text = text.replace("{{commemoration}}", day.commemoration
    ? "> Volume " + day.volume + " · " + day.commemoration + "." : "");
  if (day.notes?.length) text = "> " + day.notes.join(" ") + "\n\n" + text;
  if (day.concludingPrayer && hour === "evening") {
    text += "\n\n" + await christmasFile("conclusion", "## Concluding Prayer.");
  }
  return text;
}

async function christmasFile(name, marker) {
  const url = new URL("../prayers/christmas/" + name + ".md?v=2", import.meta.url);
  const response = await fetch(url);
  const text = await response.text();
  if (!response.ok || !text.includes(marker)) throw new Error("Missing Christmas text");
  return text;
}
