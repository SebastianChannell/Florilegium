import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { prayerDay, prayerText } from "../assets/liturgical-year.mjs";

globalThis.fetch = async url => new Response(await readFile(url));
for (let year = 2000; year < 2400; year++) {
  assert.equal(prayerDay(year + "-01-05").volume, "II");
  let names = 0, family = 0;
  for (let i = 6; i <= 33; i++) {
    const date = new Date(Date.UTC(year, 0, i));
    const day = prayerDay(date.toISOString().slice(0,10));
    assert.equal(day.volume, "III");
    assert.equal(day.concludingPrayer, i === 33);
    assert.match(day.commemoration, /p+\. \d+/);
    assert.doesNotMatch(JSON.stringify(day), /undefined/);
    if (day.notes.join(" ").includes("Holy Name")) {
      assert.equal(date.getUTCDay(), 0);
      assert.ok(i >= 14 && i <= 20);
      names++;
    }
    if (day.notes.join(" ").includes("Holy Family")) {
      assert.equal(date.getUTCDay(), 0);
      assert.ok(i >= 7 && i <= 13);
      family++;
    }
  }
  assert.equal(family, 1);
  assert.equal(names, 1);
  assert.equal(prayerDay(year + "-02-03").volume, "IV");
}
assert.match(prayerDay("2008-01-20").notes.join(" "), /Septuagesima takes precedence/);
assert.match(prayerDay("2027-01-17").notes.join(" "), /Most Holy Name/);
assert.match(prayerDay("2029-01-13").commemoration, /^Octave/);
assert.match(prayerDay("2027-01-23").commemoration, /Ildephonsus/);
assert.match(prayerDay("2027-01-24").commemoration, /^Septuagesima Sunday/);
assert.match(prayerDay("2027-01-31").commemoration, /^Sexagesima Sunday.*Peter Nolasco.*John Bosco.*Titus/);
assert.match(prayerDay("2025-02-02").commemoration, /^Purification.*Fourth Sunday/);
assert.match(prayerDay("2042-02-02").notes.join(" "), /February 3.*candles/);
assert.match(prayerDay("2026-02-01").commemoration, /^Septuagesima Sunday/);
assert.equal(prayerDay("2027-01-32"), null);
for (const hour of ["morning","evening"]) {
  for (let i = 6; i <= 33; i++) {
    const day = prayerDay(new Date(Date.UTC(2027,0,i)).toISOString().slice(0,10));
    const text = await prayerText(hour,day);
    assert.doesNotMatch(text,/\{\{|Volume II\b|undefined/);
    for (const phrase of ["Pater noster","Ave Maria","Credo in Deum","Confiteor Deo"]) {
      assert.equal(text.split(phrase).length,2);
    }
    assert.equal(text.includes("Eternal thanks be to thee"),hour === "evening" && i === 33);
    if (hour === "morning") {
      assert.match(text,/Christus natus.*O admirabile.*St. Luke, i. 19 and 51.*Verbum caro.*Da nobis/s);
    } else {
      assert.ok(text.includes("Volume III · " + day.commemoration));
      assert.match(text,/deserve Hell.*Post partum.*Regina sine labe.*O Lord, Lord, who.*Notum fecit.*Deus, qui sacratissimam/s);
    }
  }
}
