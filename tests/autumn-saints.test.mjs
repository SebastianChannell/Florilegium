import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { prayerDay, prayerText } from "../assets/liturgical-year.mjs";

globalThis.fetch = async url => new Response(await readFile(url));
// Printed opening pages. All Souls is tested independently of fixed entries.
const months = [
  [57,63,69,82,84,92,108,116,123],
  [128,133,0,0,139,0,0,146,181,184,187,191,193,196,203,221,229,236,241,244,248,252,257,261,0,266,268,273,277,284],
  [306,316,0,324,338,348,354,360,368,377,0,0,382,387,394,0,409,414,422,428,433,0,0,439,442,445,0,447,0,0,451],
  [55,0,162,182,197,203,210,219,255,264,271,287,293,298,307,0,317,323,332,341,345,356,373,385,396,404,0,0,409,411]
];
for (let year = 2000; year < 2400; year++) {
  const sunday = (m,start) => start + (7-new Date(Date.UTC(year,m-1,start)).getUTCDay())%7;
  const souls = sunday(11,2) === 2 ? 3 : 2;
  for (const [index,pages] of months.entries()) {
    const m = index+8;
    for (const [i,page] of pages.entries()) {
      const d = i+(m === 8 ? 23 : 1);
      const iso = new Date(Date.UTC(year,m-1,d)).toISOString().slice(0,10);
      const am = prayerDay(iso);
      const pm = prayerDay(iso,"evening");
      assert.equal(am.volume,pm.volume,iso);
      assert.equal(am.reading,pm.reading,iso);
      const reading = am.reading || "";
      const night = pm.saints || pm.commemoration || "";
      const moving = [
        ["Most Holy Name of Mary",m===9 && d===sunday(9,9)],
        ["Seven Dolours",m===9 && d===sunday(9,15)],
        ["Most Holy Rosary",m===10 && d===sunday(10,1)],
        ["All Souls’ Day",m===11 && d===souls],
        ["Dedication of Churches",m===11 && d===sunday(11,9)]
      ];
      for (const [name,expected] of moving) assert.equal(reading.includes(name),expected,iso);
      assert.equal(night.includes("Vespers of the Dead"),m===11 && d===souls-1,iso);
      assert.equal(night.includes("First Vespers of the Dedication"),m===11 && d===sunday(11,9)-1,iso);
      const volume = m===11 ? "XV" : "XIV";
      assert.equal(reading.includes("Volume "+volume+" ·"),!!page || moving.some(([,v])=>v),iso);
      if (page) for (const value of [reading,night]) assert.ok(value.includes("(p. "+page+")"),iso);
    }
  }
}
const render = (date,hour) => prayerText(hour,prayerDay(date,hour));
assert.match(await render("2027-09-07","evening"),/First Vespers.*151/);
assert.match(await render("2027-10-03","morning"),/Volume XI · .*Volume XIV · The Most Holy Rosary.*295/);
assert.match(await render("2027-10-31","evening"),/Christ the King.*Vigil of All Saints.*451.*First Vespers.*XV, p. 57/s);
assert.match(await render("2027-11-01","evening"),/Sancti Dei omnes.*Volume XV · All Saints.*82.*Vespers of the Dead.*84.*De profundis/s);
assert.match(await render("2025-11-03","morning"),/All Souls’ Day.*98.*103.*133.*147.*162.*165.*172.*180/);
assert.match(await render("2025-11-09","morning"),/after the octave.*Dedication of Churches.*226.*255.*263/s);
for (const date of ["2026-11-29","2026-11-30","2028-11-29","2028-11-30"]) {
  for (const hour of ["morning","evening"]) {
    const day = prayerDay(date,hour);
    assert.equal(day.volume,date.startsWith("2026") ? "I" : "XI");
    const result = await prayerText(hour,day);
    assert.equal(result.match(/Volume XV · /g)?.length,1);
    assert.match(result,/St. Andrew/);
    assert.doesNotMatch(result,/undefined|\{\{/);
    if (day.volume === "I") assert.ok(result.includes((await readFile("prayers/advent/week1.md","utf8")).trim()));
  }
}
