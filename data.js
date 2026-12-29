// stores.tsv를 읽는 로직. 첫 줄이 열 이름이고 칸은 탭으로 나눈다.
export function parseStores(text) {
  const [head, ...lines] = text.replace(/^\uFEFF/, "").split(/\r?\n/).filter((l) => l.trim());
  const keys = head.split("\t");
  return lines.map((l) => {
    const cells = l.split("\t");
    return Object.fromEntries(keys.map((k, i) => [k, (cells[i] ?? "").trim()]));
  });
}

// 가격대: 성인 1명 기준 [이상, 미만)
export const BANDS = [
  ["3만원 미만", 0, 30000], ["3만~5만원", 30000, 50000], ["5만~10만원", 50000, 100000],
  ["10만~15만원", 100000, 150000], ["15만원 이상", 150000, Infinity],
];

// 최소~최대 가격이 그 가격대에 걸치면 해당한다. 가격을 모르면 가격대를 골랐을 때 빠진다.
export function inBand(store, band) {
  if (!band) return true;
  if (!store.최소가격) return false;
  return +store.최소가격 < band[2] && +store.최대가격 >= band[1];
}

export function priceText(lo, hi) {
  if (!lo) return "가격 미확인";
  const won = (n) => (+n).toLocaleString("ko-KR");
  return +lo === +hi ? `${won(lo)}원` : `${won(lo)}~${won(hi)}원`;
}
