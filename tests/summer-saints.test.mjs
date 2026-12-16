import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { prayerDay, prayerText } from "../assets/liturgical-year.mjs";

globalThis.fetch = async url => new Response(await readFile(url));
// Printed opening pages by civil date. Zero means no fixed entry in the book.
const months = [
  [0,71,82,97,106,120,0,127,135,139,147,154,177,187,208,213,0,224,228,248,252,262,285,290,341,348,358,365,393,448],
  [487,497,528,535,542,554,0,55,0,63,72,75,86,89,105,113,125,130,142,154,165,168,182,188,190,199,214,216,223,234,236],
  [246,255,267,273,284,293,314,321,324,327,357,361,370,381,387,448,458,463,471,477,490,501]
];
for (let year = 2000; year < 2400; year++) {
  const blood = 1 + (7 - new Date(Date.UTC(year,6,1)).getUTCDay()) % 7;
  const joachim = 16 + (7 - new Date(Date.UTC(year,7,16)).getUTCDay()) % 7;
  for (const [index,pages] of months.entries()) {
    for (const [i,page] of pages.entries()) {
      const date = new Date(Date.UTC(year,index+5,i+1)).toISOString().slice(0,10);
      const am = prayerDay(date);
      const pm = prayerDay(date,"evening");
      assert.equal(am.volume,pm.volume);
      assert.equal(am.reading,pm.reading);
      assert.doesNotMatch(JSON.stringify(pm),/undefined|null/);
      const july = index === 1 && i+1 === blood;
      const august = index === 2 && i+1 === joachim;
      assert.equal(pm.commemoration.includes("Most Precious Blood"),july,date);
      assert.equal(pm.commemoration.includes("St. Joachim"),august,date);
      if (!page && !july && !august) {
        assert.doesNotMatch(am.reading,/Volume XII/);
        continue;
      }
      const vol = index === 0 || (index === 1 && i < 7) ? "XII" : "XIII";
      assert.equal(am.readingVolume,vol,date);
      assert.ok(am.reading.endsWith("Volume "+vol+" · "+am.commemoration+"."),date);
      assert.ok(pm.commemoration.startsWith(am.commemoration),date);
      if (page) assert.ok(am.commemoration.includes("(p. "+page+")"),date);
      assert.equal(pm.commemoration.includes("First Vespers"),["06-23","06-28","07-01","08-09","08-14"].includes(date.slice(5)));
    }
  }
}
const render = (date,hour) => prayerText(hour,prayerDay(date,hour));
assert.match(await render("2038-06-13","morning"),/Volume IX · Whit Sunday.*Volume XII · St. Anthony of Padua/);
assert.match(await render("2038-06-13","evening"),/Regina cœli.*Sancti Dei omnes.*Volume XII · St. Anthony of Padua.*De profundis/s);
assert.match(await render("2027-07-04","morning"),/Volume XI · .*Volume XII · Most Precious Blood.*467.*535/);
assert.match(await render("2027-08-22","evening"),/Salve, Regina.*Sancti Dei omnes.*Volume XIII · St. Joachim.*434.*501.*504.*De profundis/s);
assert.match(await render("2027-06-28","evening"),/Vigil.*365.*Leo II.*368.*Irenæus.*379.*First Vespers.*399/);
assert.match(await render("2027-08-14","evening"),/Vigil.*381.*Eusebius.*386.*First Vespers.*391/);
assert.match(await render("2027-07-07","evening"),/1954.*July 5.*542/);
assert.doesNotMatch(await render("2027-08-23","morning"),/Volume XII/);
