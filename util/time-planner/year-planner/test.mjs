// 실행: node test.mjs   (index.html 의 <data> 부분, 즉 파일·저장소 값 검사 로직만 확인한다)
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const src = readFileSync(new URL("./index.html", import.meta.url), "utf8").match(/\/\/ <data>[^\n]*\n([\s\S]*?)\/\/ <\/data>/)[1];
const normalize = new Function(src + "return normalize")();
const wrap = (years) => ({ app: "year-planner", years });

for (const bad of [null, 1, [], {}, { app: "timetable", years: {} }, { app: "year-planner" }]) assert.equal(normalize(bad), null);
assert.deepEqual(normalize(wrap({ 2027: {}, abc: { theme: "x" }, 2028: null })), {});
const p = normalize(wrap({ 2027: { theme: 3, goals: [{ name: "건강", items: [{ t: "걷기", m: 14, d: "yes" }, { t: "검진", m: 4, d: true }, { t: " ", m: 5, d: true }] }] } }))[2027];
assert.equal(p.theme, "");
assert.equal(p.goals.length, 8);
assert.equal(p.goals[7].items.length, 8);
assert.deepEqual(p.goals[0].items.slice(0, 3), [{ t: "걷기", m: 0, d: false }, { t: "검진", m: 4, d: true }, { t: "", m: 0, d: false }]);
assert.deepEqual(normalize(JSON.parse(JSON.stringify(wrap({ 2027: p })))), { 2027: p });
// 미리 적어 둔 주제: 새 계획에는 채우고, 사용자가 지우거나 고친 이름은 그대로 둔다
assert.equal(normalize(wrap({ 2027: { goals: [{ items: [{ t: "주 2회 운동", m: 13 }] }] } }))[2027].goals[0].items[0].m, 13); // 13 = 연중
assert.equal(p.goals[1].name, "자산");
const q = normalize(wrap({ 2027: { goals: [{ name: "" }, { name: "저축" }] } }))[2027];
assert.deepEqual(q.goals.slice(0, 3).map((g) => g.name), ["", "저축", "커리어"]);
// 색 번호: 없거나 이상하면 자리 번호, 옮긴 목표는 저장된 값
assert.deepEqual(normalize(wrap({ 2027: { theme: "x", goals: [{ c: 7 }, { c: 8 }, { c: "1" }] } }))[2027].goals.map((g) => g.c), [7, 1, 2, 3, 4, 5, 6, 7]);
console.log("ok");
