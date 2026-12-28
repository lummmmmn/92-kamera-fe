// Phòng Tết nhiều lớp phía ngoài màn hình (chỉ trang trí, không bấm được).
const R = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
const F = (x, y, p, c) => R(x-1,y-2,3,1,p)+R(x-2,y-1,5,3,p)+R(x-1,y+2,1,1,p)+R(x+1,y+2,1,1,p)+R(x,y,1,1,c);
const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges">${body}</svg>`;
// Đầu và thân vẽ rời để mỗi con có cỡ đầu khác nhau
const HEAD = [".......HHH.H","......HH..HH","..KKK.HKK.H.",".KWWWKWWWK..",".KWWKKWWKKKK",".KWWWKWWWKBB","..KKKBKKKBBB","KMMMMMMMBBBB","KMKMMKMMBBBK","KMMMMMMMBBK.",".KKPPKKKKK..","...PP......."];
const BODY = ["KKKKKKKKK..KBK","KBBBBBBBBKKBBK","KBBSSBBBBBBBK.","KBBSSBBBBSSBK.","KBBBBBBBBSSBK.",".KBBBBBBBBBK..",".KBKKKKKKKBK..",".FF.......FF.."];
export function goatSvg([body, spot], head = 1, chew = false) {
  const col = { H:"#6b4226", K:"#24140f", W:"#fff", M:"#f6d9bd", P:"#c8636b", B:body, S:spot || body, F:"#2b3340" };
  const draw = (rows) => rows.map((row, y) => { let s = ""; for (let x = 0; x < row.length;) { const c = row[x]; let e = x+1; while (row[e] === c) e++; if (col[c]) s += R(x, y, e-x, 1, col[c]); x = e; } return s; }).join("");
  const crumbs = chew ? `<g class="crumb">${R(1,15,1,1,"#c5cfdc")}${R(3,19,1,1,"#c5cfdc")}${R(0,20,1,1,"#8b95a5")}${R(6,21,1,1,"#c5cfdc")}</g>` : "";
  return `<svg viewBox="0 0 30 26" shape-rendering="crispEdges" overflow="visible"><g class="goat"><g transform="translate(12,14)">${draw(BODY)}</g><g class="${chew ? "chew" : ""}"><g transform="translate(14,16) scale(${head}) translate(-11,-11)">${draw(HEAD)}</g></g></g>${crumbs}</svg>`;
}
const vase = (flower, mid) => svg(40, 56,
  R(19,18,2,28,"#5a3423")+R(10,24,10,2,"#5a3423")+R(9,14,2,11,"#5a3423")+R(20,30,11,2,"#5a3423")+R(30,18,2,13,"#5a3423")+R(15,8,2,11,"#5a3423")+R(16,18,4,2,"#5a3423")+
  [[9,13],[14,7],[20,17],[31,17],[26,29],[5,24],[34,27],[13,31],[24,9]].map(([x,y])=>F(x,y,flower,mid)).join("")+
  R(14,42,12,3,"#1e2a47")+R(11,45,18,8,"#1e2a47")+R(14,53,12,3,"#1e2a47")+R(13,47,2,5,"#d4ad55"));
const chung = svg(30, 20, [[1,9],[16,9],[8,1]].map(([x,y])=>R(x,y,13,10,"#24140f")+R(x+1,y+1,11,8,"#1f4d42")+R(x+6,y+1,1,8,"#f2e3a0")+R(x+1,y+4,11,1,"#f2e3a0")).join(""));
const mut = svg(30, 14, R(2,7,26,5,"#5e0f12")+R(0,6,30,2,"#d4ad55")+[["#d98c8c",4],["#d4ad55",9],["#4f7d68",14],["#fff",19],["#ff8c1a",23]].map(([c,x])=>R(x,2,4,4,c)).join(""));

const item = (cls, html) => `<i class="px92-it ${cls}">${html}</i>`;
export const TET_ROOM =
  `<div class="px92-wall"></div>` +
  `<div class="px92-table"></div>` +
  item("vs l", vase("#dc8f94","#d4ad55")) + item("vs r", vase("#d4ad55","#a97f2c")) + item("bc", chung) + item("mt", mut) +
  [["g1",["#e9dfc4"],.8],["g2",["#4a4f59"],1.5],["g3",["#f3ead8","#c58a4e"],1],["g5",["#f7f5ef"],1.45],["g6",["#a8693a"],.75],["g7",["#9aa0a8"],1.2]].map(([c,color,h])=>item(`gt ${c}`, goatSvg(color,h))).join("");
