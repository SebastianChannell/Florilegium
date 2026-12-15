import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { prayerDay, prayerText } from "../assets/liturgical-year.mjs";

globalThis.fetch = async url => new Response(await readFile(url));
for (let y = 2000; y < 2400; y++) {
  let holyName = 0;
  for (let i = 0; i < 12; i++) {
    const date = new Date(Date.UTC(y,11,25+i));
    const day = prayerDay(date.toISOString().slice(0,10));
    assert.equal(day.volume, "II");
    if (day.commemoration.includes("Holy Name")) holyName++;
    if (i === 5) assert.equal(day.commemoration.includes("Sunday"),date.getUTCDay() === 0);
    if (i === 11) assert.equal(day.commemoration.includes("Sunday itself"),date.getUTCDay() === 0);
  }
  assert.equal(holyName, 1);
  assert.equal(prayerDay(y+"-12-24").week, 4);
  assert.equal(prayerDay(y+"-01-06").volume,"III");
}
assert.match(prayerDay("2027-01-03").commemoration,/St. John.*Holy Name/);
assert.match(prayerDay("2024-01-02").commemoration,/Stephen.*Holy Name/);
for (const hour of ["morning","evening"]) {
  for (let i = 0; i < 12; i++) {
    const day = prayerDay(new Date(Date.UTC(2026,11,25+i)).toISOString().slice(0,10));
    const text = await prayerText(hour,day);
    assert.doesNotMatch(text,/\{\{|Advent|Rorate|Angelus Domini| Week\./);
    for (const phrase of ["Pater noster","Ave Maria","Credo in Deum","Confiteor Deo"]) {
      assert.equal(text.split(phrase).length,2);
    }
    for (const block of text.split(":::parallel").slice(1)) {
      const cols = block.split(":::")[0].split("|||");
      assert.equal(cols.length,2);
      assert.equal(cols[0].trim().split("\n\n").length,cols[1].trim().split("\n\n").length);
    }
    if (hour === "morning") {
      assert.match(text,/Christus natus est nobis.*O admirabile commercium.*St. Luke, i. 19 and 51.*Verbum caro.*Da nobis/s);
      assert.equal(text.split("Deus, in adjutorium").length,4);
    } else {
      assert.match(text,/Jesu, Redemptor.*Post partum.*Regina sine labe.*Sancti Dei omnes.*Psalm 129.*Notum fecit.*Deus, qui sacratissimam/s);
      assert.ok(text.includes(day.commemoration));
    }
  }
  assert.match(await prayerText(hour,prayerDay("2026-12-24")),/Fourth Week/);
}
