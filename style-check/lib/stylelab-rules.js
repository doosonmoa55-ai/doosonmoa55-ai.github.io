/* 스타일랩 공통 색 조합 규칙 (2026-12-21 · 102-R-V10 · v01)
   점수의 기준은 하나: 공개 중인 「컬러 체크」(silverrookie-color-test)의 계산식.
   아래 [원본] 구간은 컬러 체크 코드를 글자 그대로 옮긴 것 — 여기서만 고치지 말 것(고치면 컬러 체크와 결과가 달라짐).
   [연결] 구간만 아빠 코디용: 이름표 · 청바지(컬러 체크에 없는 바지) 규칙. */
window.SRRules=(()=>{
/* ===== [원본] 시작 ===== */
const COLOR_PROFILE = {
  블랙:{L:8,temp:0,sat:0,family:"neutral"}, 네이비:{L:22,temp:-2,sat:2,family:"blue"},
  차콜:{L:28,temp:0,sat:0,family:"neutral"}, 브라운:{L:32,temp:2,sat:2,family:"brown"},
  다크브라운:{L:18,temp:2,sat:2,family:"brown"}, 카멜:{L:60,temp:2,sat:2,family:"brown"},
  화이트:{L:95,temp:0,sat:0,family:"neutral"}, 오프화이트:{L:90,temp:1,sat:1,family:"warm"},
  그레이:{L:58,temp:0,sat:0,family:"neutral"}, 베이지:{L:75,temp:2,sat:2,family:"warm"},
  크림:{L:88,temp:2,sat:1,family:"warm"}, 버건디:{L:24,temp:1,sat:3,family:"wine"},
  스카이블루:{L:62,temp:-1,sat:2,family:"blue"}, 올리브그린:{L:38,temp:1,sat:2,family:"olive"},
  카키:{L:55,temp:1,sat:1,family:"olive"}
};
const FAMILY_HARMONY_TABLE = {
  "neutral|neutral":18,"neutral|warm":20,"neutral|brown":19,"neutral|olive":18,
  "neutral|blue":20,"neutral|wine":18,"blue|warm":20,"blue|brown":20,"blue|olive":19,
  "blue|wine":19,"warm|brown":20,"warm|olive":18,"warm|wine":16,"brown|olive":17,
  "brown|wine":15,"olive|wine":14
};
function familyHarmony(f1,f2){
  if(f1===f2) return 18;
  return FAMILY_HARMONY_TABLE[f1+"|"+f2] ?? FAMILY_HARMONY_TABLE[f2+"|"+f1] ?? 16;
}
function topBottomScore(diff){
  if(diff>=25) return 30;
  if(diff>=15) return 25;
  if(diff>=8) return 19;
  return 14;
}
const PANTS_SHOE_TABLE = {
  화이트:{ideal:["브라운","다크브라운","베이지"],good:["화이트","블랙"],conditional:[]},
  크림:{ideal:["브라운","다크브라운","베이지"],good:["화이트","블랙"],conditional:[]},
  베이지:{ideal:["브라운","다크브라운","화이트"],good:["베이지","블랙"],conditional:[]},
  그레이:{ideal:["블랙","다크브라운"],good:["화이트","브라운"],conditional:["베이지"]},
  차콜:{ideal:["블랙","다크브라운"],good:["화이트"],conditional:["브라운"]},
  네이비:{ideal:["브라운","다크브라운","화이트"],good:["블랙"],conditional:["베이지"]},
  브라운:{ideal:["다크브라운","블랙"],good:["화이트","오프화이트"],conditional:["베이지"]},
  블랙:{ideal:["블랙","화이트"],good:["다크브라운"],conditional:["베이지"]},
  올리브그린:{ideal:["다크브라운","브라운"],good:["화이트","베이지"],conditional:["블랙"]},
  카키:{ideal:["다크브라운","브라운"],good:["화이트","베이지"],conditional:["블랙"]},
  카멜:{ideal:["다크브라운","블랙"],good:["화이트","오프화이트"],conditional:["베이지"]},
  버건디:{ideal:["블랙","다크브라운"],good:["화이트"],conditional:["브라운"]}
};
function pantsShoeScore(bottom, shoeColor, shoeType){
  const t = PANTS_SHOE_TABLE[bottom];
  let score = 16;
  if(t){
    if(t.ideal.includes(shoeColor)) score = 35;
    else if(t.good.includes(shoeColor)) score = 28;
    else if(t.conditional.includes(shoeColor)) score = 18;
  }
  if((shoeColor==="그레이"||shoeColor==="네이비") && score === 16) score = 28;
  if(score === 16 && POINT_SHOES.includes(shoeColor)) score = CALM_BOTTOMS.includes(bottom) ? 28 : 18;
  if(shoeColor==="화이트"||shoeColor==="오프화이트"){
    if(shoeType==="dress") score -= 8; else score += 3;
  }
  return Math.max(0, Math.min(35, score));
}
const CLASSIC_COMBOS = {
  "네이비|크림|브라운":10,"네이비|크림|다크브라운":10,"네이비|베이지|브라운":10,
  "네이비|그레이|브라운":9,"네이비|그레이|블랙":9,"화이트|네이비|브라운":10,
  "화이트|그레이|블랙":10,"화이트|베이지|브라운":9,"크림|브라운|다크브라운":9,
  "크림|차콜|블랙":10,"그레이|네이비|브라운":9,"그레이|차콜|블랙":9,
  "차콜|그레이|블랙":9,"차콜|크림|블랙":9,"브라운|크림|다크브라운":10,
  "브라운|그레이|다크브라운":8,"올리브그린|베이지|브라운":9,"올리브그린|크림|브라운":9,
  "올리브그린|블랙|블랙":8,
  "네이비|화이트|브라운":10,"네이비|화이트|다크브라운":10,"네이비|크림|카멜":8,
  "네이비|버건디|다크브라운":8,"네이비|버건디|블랙":8,"버건디|네이비|다크브라운":8,"버건디|네이비|블랙":8,"네이비|카키|브라운":9,
  "스카이블루|네이비|브라운":9,"차콜|베이지|다크브라운":9,
  "네이비|크림|그레이":9,"네이비|베이지|그레이":9,"차콜|그레이|그레이":8,
  "블랙|그레이|그레이":8,"화이트|그레이|그레이":9,"스카이블루|화이트|그레이":8,
  "화이트|네이비|네이비":9,"화이트|크림|네이비":9,"네이비|크림|네이비":8,
  "스카이블루|크림|네이비":9,"블랙|베이지|그레이":8,"올리브그린|크림|그레이":8
};
const TOP_OPTIONS = ["화이트","베이지","스카이블루","차콜","브라운","올리브그린","네이비","버건디","블랙"];
const BOTTOM_OPTIONS = ["화이트","크림","베이지","카멜","그레이","카키","올리브그린","브라운","차콜","버건디","네이비","블랙"];
const DRESS_SHOES = ["블랙","다크브라운","브라운","카멜","버건디","베이지"];
const SNEAKER_SHOES = ["화이트","베이지","그레이","브라운","네이비","블랙","블루","레드","옐로우"];
const POINT_SHOES = ["블루","레드","옐로우","버건디","카멜"];
const CALM_BOTTOMS = ["그레이","차콜","네이비","블랙","화이트","크림","베이지"];
function baseScore(top, bottom, shoeColor, shoeType){
  const p1 = COLOR_PROFILE[top], p2 = COLOR_PROFILE[bottom];
  if(!p1||!p2) return 0;
  const s1 = topBottomScore(Math.abs(p1.L - p2.L));
  const s2 = familyHarmony(p1.family, p2.family);
  const s3 = pantsShoeScore(bottom, shoeColor, shoeType);
  const overall = Math.round(15 * ((s1/30)+(s2/20)+(s3/35)) / 3);
  const bonus = CLASSIC_COMBOS[top+"|"+bottom+"|"+shoeColor] || 0;
  return Math.max(0, Math.min(100, s1+s2+s3+overall+bonus));
}
/* 신발 차이 크게: 같은 종류(로퍼 · 스니커즈)에서 1등은 하나만, 다음 신발은 8점 이상 아래로. 점수가 같으면 앞에 적은 색이 1등 */
const DARK_PANTS = ["블랙","차콜","그레이"];
function shoeRef(bottom, type){ return type === "sneaker" ? ["화이트","브라운","블랙"] : DARK_PANTS.includes(bottom) ? ["블랙","다크브라운"] : ["다크브라운","블랙"]; }
function computeScore(top, bottom, shoeColor, shoeType){
  const b = baseScore(top, bottom, shoeColor, shoeType);
  const L = shoeRef(bottom, shoeType).map(c => [c, baseScore(top, bottom, c, shoeType)]).sort((x,y) => y[1]-x[1]);
  const m = L[0][1]; let v = m;
  for(let i=0;i<L.length;i++){ if(i) v = Math.min(L[i][1], v-8); if(L[i][0] === shoeColor) return Math.max(30, Math.min(L[i][1], v)); }
  return Math.max(30, Math.min(b, m-8));
}
function tierInfo(total){
  if(total>=90) return {label:"아주 자연스러운 조합", pool:"great", desc:"밝기와 색 계열이 자연스럽게 이어집니다."};
  if(total>=80) return {label:"안정적인 조합", pool:"good", desc:"균형이 잘 잡혀 정돈된 인상입니다."};
  if(total>=70) return {label:"충분히 괜찮은 조합", pool:"ok", desc:"한 군데만 손보면 더 또렷해집니다."};
  if(total>=60) return {label:"하나만 바꿔보면 좋을 조합", pool:"fixable", desc:"한 군데가 균형을 살짝 깨뜨립니다."};
  return {label:"다른 조합도 비교해볼 만한 조합", pool:"bold", desc:"셋이 서로 다른 방향을 보고 있어요."};
}
/* suggestion() 원본: 하나만 바꿔서 지금보다 6점 넘게 오르는 것 중 가장 높은 것 */
function suggestion(s){
    const cur = computeScore(s.top, s.bottom, s.shoecolor, s.shoetype);
    let best = null;
    const test = (field, label, value, sc) => {
      if(sc > cur + 6 && (!best || sc > best.score)) best = { field, label, value, score: sc };
    };
    TOP_OPTIONS.forEach(v => { if(v!==s.top) test("top","상의",v, computeScore(v,s.bottom,s.shoecolor,s.shoetype)); });
    BOTTOM_OPTIONS.forEach(v => { if(v!==s.bottom) test("bottom","하의",v, computeScore(s.top,v,s.shoecolor,s.shoetype)); });
    const shoeList = s.shoetype === "dress" ? DRESS_SHOES : SNEAKER_SHOES;
    shoeList.forEach(v => { if(v!==s.shoecolor) test("shoecolor","신발",v, computeScore(s.top,s.bottom,v,s.shoetype)); });
    return best;
}
/* ===== [원본] 끝 ===== */
/* ===== [연결] 청바지 — 컬러 체크에는 청바지가 없음 =====
   추천 색: 공개 중인 「컬러 추천」 미드블루 청바지의 상의 6색 가운데 여기 있는 5색(화이트 강력추천 · 네이비 안정적 · 베이지 부드러운 · 그레이 세련된 · 올리브 포인트)
   점수: 밝기 42(그림 색 #4a6688 의 밝기) · 파랑 계열 · 신발은 네이비 바지 줄과 같게 — 실버루키가 정한 가정값 */
COLOR_PROFILE["청바지"]={L:42,temp:-1,sat:2,family:"blue"};
PANTS_SHOE_TABLE["청바지"]=PANTS_SHOE_TABLE["네이비"];
const JEAN_TOPS=["화이트","네이비","베이지","그레이","올리브그린"];
function advise(s){if(s.bottom!=="청바지")return suggestion(s);
  const cur=computeScore(s.top,s.bottom,s.shoecolor,s.shoetype);let best=null;
  JEAN_TOPS.forEach(v=>{const sc=computeScore(v,s.bottom,s.shoecolor,s.shoetype);if(v!==s.top&&sc>cur+6&&(!best||sc>best.score))best={field:"top",label:"상의",value:v,score:sc}});return best}
/* 두 번째 후보: 상의만 바꾸는 가장 높은 것(같은 6점 기준) · light 를 주면 그 밝기 쪽만 */
function adviseTop(s,skip,light){const cur=computeScore(s.top,s.bottom,s.shoecolor,s.shoetype);let best=null;
  (s.bottom==="청바지"?JEAN_TOPS:TOP_OPTIONS).forEach(v=>{if(v===s.top||v===skip||(light!=null&&(COLOR_PROFILE[v].L>=60)!==light))return;
   const sc=computeScore(v,s.bottom,s.shoecolor,s.shoetype);if(sc>cur+6&&(!best||sc>best.score))best={field:"top",label:"상의",value:v,score:sc}});return best}
function parts(t,b,c,k){const p=COLOR_PROFILE[t],q=COLOR_PROFILE[b],a=topBottomScore(Math.abs(p.L-q.L)),f=familyHarmony(p.family,q.family),s=pantsShoeScore(b,c,k);
  return {light:a,family:f,shoe:s,balance:Math.round(15*((a/30)+(f/20)+(s/35))/3),classic:CLASSIC_COMBOS[t+"|"+b+"|"+c]||0}}
return {computeScore,baseScore,tierInfo,suggestion,advise,adviseTop,parts,COLOR_PROFILE,TOP_OPTIONS,BOTTOM_OPTIONS,DRESS_SHOES,SNEAKER_SHOES}
})();
