import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { prayerDay, prayerText } from "../assets/liturgical-year.mjs";
import { septuagesima } from "../assets/epiphany.mjs";

globalThis.fetch = async url => new Response(await readFile(url));
const iso = ms => new Date(ms).toISOString().slice(0, 10);
const day = 86400000;
const hours = ["morning", "evening"];
for (let year = 2000; year < 2400; year++) {
  const easter = septuagesima(year) + 63 * day;
  const transfer = iso(easter) <= year + "-04-01";
  for (const hour of hours) {
    for (let i = -15; i <= 9; i++) {
      const date = iso(easter + i * day);
      const result = prayerDay(date, hour);
      const expected = i < -14 ? "V" : i < 0 ? "VI" : i <= 7 || (transfer && i === 8) ? "VII" : undefined;
      assert.equal(result?.volume, expected, date);
      if (!result || i < -14) continue;
      assert.equal(result.commemoration.includes("Seven Dolours"), i === -9);
      assert.equal(result.commemoration.includes("First Vespers"), transfer && hour === "evening" && i === 7);
      assert.equal(result.notes.join(" ").includes("defers"), transfer && date.endsWith("-03-25"));
      if (i >= -7 && i < 7) assert.equal(result.commemoration, "");
    }
  }
}
assert.match(prayerDay("2027-03-18").commemoration,/Gabriel.*1954.*Cyril/);
assert.match(prayerDay("2027-03-19").commemoration,/Seven Dolours.*Volume V.*Joseph/);
assert.match(prayerDay("2027-03-25").notes[0],/defers/);
assert.match(prayerDay("2027-04-05").commemoration,/Annunciation/);
assert.equal(prayerDay("2026-04-13"),null);
assert.equal(prayerDay("2038-05-02").volume,"VII");
assert.equal(prayerDay("2285-03-08").volume,"VI");
for (const hour of hours) {
  for (const date of ["2027-03-14","2027-03-19","2027-03-25","2027-03-27","2027-03-28","2027-04-04","2027-04-05"]) {
    const paschal = date >= "2027-03-28";
    const text = await prayerText(hour, prayerDay(date, hour));
    assert.doesNotMatch(text,/\{\{|undefined|^:[a-z]|\*,\s*,/m);
    for (const phrase of ["Pater noster","Ave Maria","Credo in Deum","Confiteor Deo"]) {
      assert.equal(text.split(phrase).length,2);
    }
    for (const block of text.split(":::parallel").slice(1)) {
      const [la,en] = block.split(":::")[0].split("|||").map(s => s.trim().split("\n\n"));
      assert.equal(la.length,en.length);
      if (la[0].startsWith("Stabat Mater")) assert.equal(la.length,20);
    }
    if (hour === "morning") {
      assert.equal(text.split("Deus, in adjutorium").length,4);
      assert.match(text,paschal ? /Surrexit Dominus vere.*In resurrectione tua.*Aurora cœlum.*Dirigere/s :
        /Christus factus est.*Gloria Patri.*Adoramus te.*O sol salutis.*Dirigere/s);
    } else {
      assert.match(text,/Act of Contrition.*seven quarantines.*Act of Charity.*Sancti Angeli.*Sancti Dei omnes.*De profundis.*Visita, quæsumus/s);
      assert.match(text,paschal ? /Ad regias Agni.*Regina cœli.*Regina sine labe.*Mane nobiscum/s :
        /Vexilla Regis.*Ave Regina.*Stabat Mater dolorosa.*Paradisi gloria.*Christus factus est/s);
      assert.equal(text.includes("Litany of the Blessed Virgin"),paschal);
      assert.equal(text.includes("First Vespers"),date === "2027-04-04");
    }
  }
}
