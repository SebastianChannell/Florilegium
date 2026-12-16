import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { prayerDay, prayerText } from "../assets/liturgical-year.mjs";
import { septuagesima } from "../assets/epiphany.mjs";

globalThis.fetch = async url => new Response(await readFile(url));
const ms = 86400000;
const iso = t => new Date(t).toISOString().slice(0, 10);
const lengths = new Set();
for (let year = 2000; year < 2400; year++) {
  const trinity = septuagesima(year) + 119 * ms;
  const christmas = new Date(Date.UTC(year, 11, 25));
  const advent = +christmas - (22 + (christmas.getUTCDay() + 6) % 7) * ms;
  const count = (advent - trinity) / (7 * ms);
  lengths.add(count);
  for (const hour of ["morning","evening"]) {
    assert.equal(prayerDay(iso(trinity - ms), hour).volume, "IX");
    assert.equal(prayerDay(iso(advent), hour).volume, "I");
    const pages = [];
    for (let t = trinity; t < advent; t += ms) {
      const date = iso(t);
      const result = prayerDay(date, hour);
      assert.equal(result.volume, t < trinity + 21 * ms ? "X" : "XI", date);
      assert.doesNotMatch(result.reading, /undefined|null/);
      if (t >= advent - 7 * ms) assert.match(result.reading, /Last Sunday.*501/);
      if (result.reading.includes("resumed") && !new Date(t).getUTCDay()) {
        pages.push(Number(result.reading.match(/p\. (\d+)/)[1]));
      }
    }
    assert.deepEqual(pages, [515,520,524,529].slice(Math.min(4,28-count)));
  }
}
assert.deepEqual([...lengths].sort(), [23,24,25,26,27,28]);
for (const [date, pattern] of [
  ["2027-05-23", /Trinity .*108/], ["2027-05-26", /First Vespers.*198/],
  ["2027-05-27", /Corpus Christi .*203/], ["2027-05-30", /Octave .*341/],
  ["2027-06-03", /Octave .*420/], ["2027-06-04", /Sacred Heart .*436/],
  ["2027-06-05", /Sunday within the Octave .*341/],
  ["2027-06-06", /Third Sunday .*467/], ["2027-06-13", /Sunday 4 .*121/],
  ["2011-11-20", /Last Sunday .*501/], ["2001-11-18", /Sixth Sunday .*529/]
]) assert.match(prayerDay(date).reading, pattern);
assert.match(prayerDay("2011-11-19").notes.join(" "), /nearest earlier day.*486/);
assert.match(prayerDay("2027-06-06").notes.join(" "), /1954.*Sacred Heart/);
assert.match(prayerDay("2027-10-31").notes.join(" "), /1954.*Christ the King/);
for (const date of ["2027-05-27","2027-06-13","2027-11-27"]) {
  for (const hour of ["morning","evening"]) {
    const result = prayerDay(date, hour);
    const text = await prayerText(hour, result);
    assert.doesNotMatch(text, /\{\{|undefined|Paschal Time|Regina cœli/i);
    assert.match(text, /Pater noster.*Ave Maria.*Credo in Deum.*Confiteor Deo/s);
    const blocks = [...text.matchAll(/^:::parallel\n([\s\S]*?)\n\|\|\|\n([\s\S]*?)\n:::$/gm)];
    assert.equal(blocks.length, text.match(/^:::parallel$/gm).length);
    for (const [,la,en] of blocks) assert.equal(la.split("\n\n").length,en.split("\n\n").length,la);
    if (hour === "morning") {
      assert.match(text, /John,? viii. 12.*Splendor Paternæ.*1 Cor. xv. 47.*Domine, Deus omnipotens/s);
      assert.equal(text.includes("for this purpose, the words"),result.volume === "X");
    } else {
      assert.match(text,/Confessions, Bk. ix. ch. 12.*Deus, Creator.*seven quarantines.*Salve, Regina.*three hundred days.*Sancti Angeli.*De profundis.*Into thy hands/s);
      if (date === "2027-05-27") assert.match(text,/Volume VIII.*Magdalene de Pazzi.*1954.*Bede/);
    }
  }
}
for (const date of ["2027-05-22","2027-11-27"]) {
  assert.match(prayerDay(date, "evening").notes.join(" "), /First Vespers/);
  assert.doesNotMatch(prayerDay(date, "morning").notes.join(" "), /First Vespers/);
}
