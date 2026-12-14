// Volume I, pp. 29, 51–52 and 61. Use the civil date in the reader’s
// timezone, then count calendar days in UTC to avoid DST rounding.
export function adventDay(iso) {
  const date = new Date(iso + "T00:00:00Z");
  if (!Number.isFinite(+date) || date.toISOString().slice(0, 10) !== iso) return null;
  const eve = new Date(Date.UTC(date.getUTCFullYear(), 11, 24));
  const offset = 21 + eve.getUTCDay() - (eve - date) / 86400000;
  if (offset < 0 || date > eve) return null;
  const week = 1 + Math.floor(offset / 7);
  const weekday = date.getUTCDay();
  const notes = [];
  if (iso.endsWith("-12-08")) {
    notes.push("The Immaculate Conception has its own Mass. Guéranger retains the Advent collect for the week here (pp. 51–52, 416).");
  }
  if (week === 3 && [3, 5, 6].includes(weekday)) {
    notes.push("Ember Day. The Mass has its own prayers. Chapter IV keeps this week’s Advent collect.");
  }
  if (+date === +eve) {
    notes.push((weekday === 0
      ? "Guéranger omits the Fourth Sunday in favour of the Vigil at Mass and Office (pp. 243, 534)."
      : "Christmas Eve has its own Vigil Mass (p. 534).") +
      " For these private prayers the fourth week’s collect is retained (pp. 51–52, 61).");
  }
  const saints = iso.endsWith("-12-18")
    ? "Guéranger includes the Expectation of the Blessed Virgin Mary today (p. 513). You may remember it here even if it is absent from the 1954 calendar."
    : "";
  return { week, notes, saints };
}

export async function adventText(hour, day) {
  async function read(name) {
    const url = new URL("../prayers/advent/" + name + ".md", import.meta.url);
    const response = await fetch(url);
    const text = await response.text();
    if (!response.ok || !text.includes(":::parallel")) throw new Error("Missing Advent text");
    return text.trim();
  }
  const [text, collect] = await Promise.all([read(hour), read("week" + day.week)]);
  const guidance = day.notes.map(note => "> " + note).join("\n\n");
  let result = text.replace("{{weekly-collect}}", guidance + "\n\n" + collect);
  if (day.saints && hour === "evening") {
    result = result.replace("> This done, remember", "> " + day.saints + "\n\n> This done, remember");
  }
  return result;
}
