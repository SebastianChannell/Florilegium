import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { adventDay, adventText } from "../assets/advent.mjs";

for (let year = 2000; year < 2400; year++) {
  const first = new Date(Date.UTC(year, 10, 27));
  while (first.getUTCDay()) first.setUTCDate(first.getUTCDate()+1);
  for (let i = -1; i <= 28; i++) {
    const iso = new Date(+first + i * 86400000).toISOString().slice(0,10);
    const expected = i < 0 || iso > year + "-12-24" ? null : 1 + Math.floor(i / 7);
    assert.equal(adventDay(iso)?.week ?? null, expected, iso);
  }
}
assert.match(adventDay("2023-12-24").notes[0], /omits the Fourth Sunday/);
assert.match(adventDay("2026-12-18").saints, /Expectation/);
assert.equal(adventDay("2026-01-01"), null);
globalThis.fetch = async url => new Response(await readFile(url));
for (const hour of ["morning","evening"]) {
  for (let week = 1; week <= 4; week++) {
    const text = await adventText(hour, {week, notes: []});
    assert.equal(text.match(/ Week\./g).length, 1);
    assert.ok(text.includes(["","imminent dangers","Stir up","Bend thine ear","great might"][week]));
    assert.doesNotMatch(text, /\{\{/);
    for (const phrase of ["Pater noster", "Ave Maria", "Credo in Deum", "Confiteor Deo"]) {
      assert.equal(text.split(phrase).length, 2);
    }
    assert.equal(text.split("Deus, in adjutorium").length, hour === "morning" ? 4 : 1);
    for (const block of text.split(":::parallel").slice(1)) {
      const cols = block.split(":::")[0].split("|||");
      assert.equal(cols.length, 2);
      assert.equal(cols[0].trim().split("\n\n").length, cols[1].trim().split("\n\n").length);
    }
  }
}
