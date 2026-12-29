// 실행: node test.mjs   (stores.tsv를 고친 뒤에도 실행해 형식을 확인한다)
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseStores, inBand, priceText, BANDS } from "./data.js";

const raw = readFileSync(new URL("./stores.tsv", import.meta.url), "utf8");
const stores = parseStores(raw);
const page = readFileSync(new URL("./index.html", import.meta.url), "utf8");
const names = new Set();
for (const s of stores) {
  assert.ok(s.매장명 && s.주소, `이름이나 주소 없음: ${JSON.stringify(s)}`);
  assert.ok(page.includes(`"${s.브랜드}"`), `index.html에 없는 브랜드: ${s.브랜드}`);
  assert.ok(!names.has(s.매장명), `중복: ${s.매장명}`);
  names.add(s.매장명);
  assert.equal(!s.최소가격, !s.최대가격, `가격 한쪽만 있음: ${s.매장명}`);
  if (s.최소가격) assert.ok(+s.최소가격 >= 10000 && +s.최소가격 <= +s.최대가격, `가격 이상: ${s.매장명}`);
}
for (const l of raw.trim().split("\n")) assert.equal(l.split("\t").length, 11, `칸 수가 다름: ${l}`);

const s = { 최소가격: "28900", 최대가격: "37900" };
assert.deepEqual(BANDS.map((b) => inBand(s, b)), [true, true, false, false, false]);
assert.equal(inBand({ 최소가격: "30000", 최대가격: "30000" }, BANDS[0]), false);
assert.equal(inBand({ 최소가격: "" }, null), true);
assert.equal(inBand({ 최소가격: "" }, BANDS[0]), false);
assert.equal(priceText("19900", "27900"), "19,900~27,900원");
assert.equal(priceText("43000", "43000"), "43,000원");
console.log(`ok (${stores.length}곳)`);
