import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { prayerDay, prayerText } from "../assets/liturgical-year.mjs";

globalThis.fetch = async url => new Response(await readFile(url));
const psalms = [6, 31, 37, 50, 101, 129, 142];
const counts = [10, 14, 23, 20, 29, 8, 15];
const iso = date => date.toISOString().slice(0, 10);
const render = (date,hour) => prayerText(hour, prayerDay(date,hour));

for (let y = 2000; y < 2400; y++) {
  let sundays = 0, first, last;
  for (let i = 3; i <= 71; i++) {
    const date = new Date(Date.UTC(y,1,i));
    const am = prayerDay(iso(date),"morning"), pm = prayerDay(iso(date),"evening");
    if (["VI","VII","VIII"].includes(am?.volume)) {
      assert.equal(pm.volume,am.volume);
      assert.ok(last);
      continue;
    }
    if (!am) {
      assert.equal(pm,null);
      assert.ok(last);
      continue;
    }
    assert.ok(pm);
    if (am.volume === "IV") {
      assert.ok(!first);
      assert.equal(am.psalm,psalms[date.getUTCDay()]);
    } else {
      assert.equal(am.psalm,null);
      if (!first) first = date;
      if (!date.getUTCDay()) sundays++;
      last = date;
    }
    assert.equal(am.volume !== pm.volume, pm.closingSequence);
    if (pm.closingSequence) assert.equal(date.getUTCDay(),6);
    assert.doesNotMatch(pm.commemoration,/undefined|null/);
    if (pm.commemoration.includes("St. Matthias")) {
      assert.equal(date.getUTCDate(),new Date(Date.UTC(y,1,29)).getUTCMonth() === 1 ? 25 : 24);
    }
  }
  assert.equal(sundays,4);
  assert.equal(first.getUTCDay(),0);
  assert.equal(last.getUTCDay(),6);
  assert.equal((last-first)/86400000,27);
  assert.ok(prayerDay(iso(new Date(+first-86400000)), "evening").closingSequence);
}
for (const [start, end] of [["2026-02-22","2026-03-21"],["2027-02-14","2027-03-13"],["2038-03-14","2038-04-10"],["2285-02-08","2285-03-07"]]) {
  assert.equal(prayerDay(start).volume,"V");
  assert.equal(prayerDay(end).volume,"V");
  assert.equal(prayerDay(iso(new Date(Date.parse(end)+86400000))).volume,"VI");
}
assert.match(prayerDay("2042-02-03").notes.join(" "),/deferred/);
assert.match(prayerDay("2038-02-03").notes.join(" "),/yet to begin/);
assert.match(prayerDay("2028-02-25").commemoration,/Matthias/);
assert.doesNotMatch(prayerDay("2028-02-24").commemoration,/Matthias/);
assert.match(prayerDay("2026-03-18").commemoration,/Gabriel.*1954.*Cyril/);
assert.match(prayerDay("2027-02-10").notes.join(" "),/Ash Wednesday/);
for (let i=0; i<7; i++) {
  const text=await render("2027-02-"+String(7+i).padStart(2,"0"),"morning");
  assert.match(text,/Penitential Psalms.*## Psalm .*Confiteor Deo/s);
  const verses=text.split("## Psalm "+psalms[i]+".")[1].split("|||")[0].trim().split("\n\n");
  assert.equal(verses.length,counts[i]);
  assert.equal(text.includes("Ne reminiscaris"),i===6);
}
for (const hour of ["morning","evening"]) {
  for (let i=3; i<=41; i++) {
    const date=iso(new Date(Date.UTC(2027,1,i)));
    const day=prayerDay(date,hour);
    const text=await render(date,hour);
    assert.doesNotMatch(text,/\{\{|undefined|Alma Redemptoris|Notum fecit/);
    for (const prayer of ["Pater noster","Ave Maria","Credo in Deum","Confiteor Deo"]) {
      assert.equal(text.split(prayer).length,2);
    }
    for (const block of text.split(":::parallel").slice(1)) {
      const cols=block.split(":::")[0].split("|||");
      assert.equal(cols.length,2);
      assert.equal(cols[0].trim().split("\n\n").length,cols[1].trim().split("\n\n").length);
    }
    if(hour==="morning"){
      assert.equal(text.includes("O sol salutis"),day.volume==="V");
      assert.equal(text.split("Deus, in adjutorium").length,4);
    } else {
      assert.equal(text.includes("Jam sol recedit"),day.volume==="IV");
      assert.equal(text.includes("Protege, Domine"),day.volume==="IV");
      assert.equal(text.includes("Audi, benigne"),day.volume==="V");
      assert.match(text,/Ave Regina.*Regina sine labe.*Sancti Dei omnes.*From the depths.*Visita, quæsumus.*Miserere mei Deus/s);
      assert.equal(text.includes("Tibi cordis in altari"),date==="2027-02-13");
      assert.equal(text.includes("Our work of preparation"),date==="2027-02-13");
    }
  }
}
