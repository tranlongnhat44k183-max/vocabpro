// VocabPro – Vườn: XP kiếm được mỗi ngày phải vào thu hoạch để nuôi cây / bé Mochi
const PET_T = [0, 30, 120, 300, 600, 1100, 1900, 3000, 4500, 7000];
const PET_KINDS = {
  tree: {name: "Cây Bông", orb: "💧", unit: "giọt nước", verb: "Tưới",
    st: ["Hạt giống", "Nảy mầm", "Chồi non", "Cây con", "Ra nụ", "Nở hoa", "Kết trái", "Cây lớn", "Cổ thụ", "Cây thần"]},
  mochi: {name: "Mochi", orb: "🍓", unit: "quả dâu", verb: "Cho ăn",
    st: ["Quả trứng", "Mới nở", "Mochi bé", "Mochi tai mèo", "Mochi mầm lá", "Mochi khăn đỏ", "Mochi có cánh", "Mochi hoàng tử", "Mochi tinh tú", "Mochi cầu vồng"]}
};
Object.assign(PET_KINDS, {
  lulu: {name: "Bơ", orb: "🦴", unit: "khúc xương", verb: "Cho ăn",
    st: ["Ngủ trong giỏ", "Mở mắt", "Cún con", "Vẫy đuôi", "Vòng cổ", "Khăn quàng", "Mũ len", "Siêu cún", "Cún hoàng gia", "Cún cầu vồng"]},
  hippo: {name: "Cam", orb: "🍉", unit: "miếng dưa hấu", verb: "Cho ăn",
    st: ["Ngủ trong giỏ", "Mở mắt", "Hà mã sơ sinh", "Biết vẫy tay", "Quần yếm", "Khăn quàng", "Mũ lưỡi trai", "Áo choàng", "Vương miện", "Hà mã cầu vồng"]},
  hippa: {name: "Quýt", orb: "🍓", unit: "quả dâu", verb: "Cho ăn",
    st: ["Ngủ trong giỏ", "Mở mắt", "Hà mã sơ sinh", "Biết vẫy tay", "Váy chấm bi", "Vòng ngọc trai", "Mũ cói hoa", "Áo choàng", "Vương miện", "Hà mã cầu vồng"]},
  lumei: {name: "Mướp", orb: "🐟", unit: "chú cá", verb: "Cho ăn",
    st: ["Ngủ trong giỏ", "Mở mắt", "Mèo con", "Vờn đuôi", "Nơ hồng", "Chuông vàng", "Mũ phù thủy", "Mèo áo choàng", "Mèo nữ hoàng", "Mèo cầu vồng"]}
});
const PET_PICK = {
  tree: ["🌱 Trồng cây", "Từ hạt giống thành cây thần", "Bông", 1200],
  mochi: ["🍡 Bé Mochi", "Từ quả trứng thành Mochi cầu vồng", "Bánh Bao", 2000],
  hippo: ["🧡 Hà mã Cam", "Bé trai tròn ủm, quần yếm, mê dưa hấu", "Cam", 2000],
  hippa: ["🩷 Hà mã Quýt", "Bé gái má hồng, váy chấm bi, mê dâu", "Quýt", 2000],
  lulu: ["🐶 Cún con", "Cún lông kem, tai cụp, mê xương", "Bơ", 2000],
  lumei: ["🐱 Mèo con", "Mèo mướp xám, tai nhọn, mê cá", "Mướp", 2000]
};
const UNC_KEEP = 7; // XP chưa thu quá 7 ngày sẽ bay mất

function dayDiff(a, b){ return Math.round((new Date(b + "T00:00:00") - new Date(a + "T00:00:00")) / 864e5); }
function petState(){ XP.unc = XP.unc || {}; return XP.pet || null; }
function petStage(f){ let i = 0; while (i + 1 < PET_T.length && f >= PET_T[i + 1]) i++;
  const lo = PET_T[i], hi = PET_T[i + 1] || lo; return {s: i, p: hi > lo ? Math.min(1, (f - lo) / (hi - lo)) : 1, lo, hi}; }
function petMood(pet){
  if (!pet) return "happy";
  const d = dayDiff(pet.fed || pet.born || today(), today());
  return d <= 1 ? "happy" : d <= 3 ? "hungry" : "sad";
}
function uncTotal(){ petState(); return Object.values(XP.unc).reduce((a, b) => a + b, 0); }
function uncExpire(){
  petState(); let lost = 0;
  for (const k of Object.keys(XP.unc)) if (/^\d{4}-/.test(k) && dayDiff(k, today()) >= UNC_KEEP){ lost += XP.unc[k]; delete XP.unc[k]; }
  if (lost){ LS.set("xp", XP); setTimeout(() => toast(`${lost} XP chưa thu hoạch đã bay mất. Ghé Vườn thường xuyên nhé!`, "bad"), 1500); }
}
function petPublic(){ const p = XP.pet; if (!p) return null; return {k: p.k, n: p.n, f: p.f, s: petStage(p.f).s, fed: p.fed || ""}; }
function petMerge(sp){ if (!sp || !sp.k) return; if (!XP.pet || (sp.f || 0) > (XP.pet.f || 0)){ XP.pet = Object.assign({born: today()}, XP.pet || {}, {k: sp.k, n: sp.n, f: sp.f || 0, fed: sp.fed || (XP.pet && XP.pet.fed) || ""}); LS.set("xp", XP); gdBadge(); } }

// ---------- vẽ ----------
function face(x, y, k, mood, blush){
  const e = 7 * k, w = 2.6 * k;
  let eyes, mouth;
  if (mood === "happy"){ eyes = [-1, 1].map(s => `<path d="M${x + s * e * 1.6 - 4 * k} ${y} q${4 * k} ${-5 * k} ${8 * k} 0" stroke="#3b2f2f" stroke-width="${w}" fill="none" stroke-linecap="round"/>`).join("");
    mouth = `<path d="M${x - 4 * k} ${y + 7 * k} q${4 * k} ${5 * k} ${8 * k} 0" stroke="#3b2f2f" stroke-width="${w * .8}" fill="#f87171" stroke-linecap="round"/>`; }
  else if (mood === "hungry"){ eyes = [-1, 1].map(s => `<circle cx="${x + s * e * 1.6}" cy="${y}" r="${3.4 * k}" fill="#3b2f2f"/><circle cx="${x + s * e * 1.6 + 1.2 * k}" cy="${y - 1.2 * k}" r="${1.2 * k}" fill="#fff"/>`).join("");
    mouth = `<ellipse cx="${x}" cy="${y + 8 * k}" rx="${2.6 * k}" ry="${3.2 * k}" fill="#7f1d1d"/>`; }
  else { eyes = [-1, 1].map(s => `<path d="M${x + s * e * 1.6 - 4 * k} ${y - s * 1.5 * k} l${8 * k} ${s * 3 * k}" stroke="#3b2f2f" stroke-width="${w}" stroke-linecap="round"/>`).join("") +
      `<path d="M${x + e * 1.6 + 2 * k} ${y + 3 * k} q${2 * k} ${4 * k} 0 ${6 * k} q${-2 * k} ${-2 * k} 0 ${-6 * k}" fill="#60a5fa" class="pet-tear"/>`;
    mouth = `<path d="M${x - 4 * k} ${y + 10 * k} q${4 * k} ${-4 * k} ${8 * k} 0" stroke="#3b2f2f" stroke-width="${w * .8}" fill="none" stroke-linecap="round"/>`; }
  const ch = blush ? [-1, 1].map(s => `<ellipse cx="${x + s * e * 2.6}" cy="${y + 5 * k}" rx="${4 * k}" ry="${2.4 * k}" fill="#fb7185" opacity=".45"/>`).join("") : "";
  return eyes + mouth + ch;
}
function sparkles(n, seed){ let o = ""; for (let i = 0; i < n; i++){ const x = 20 + ((i * 53 + seed) % 160), y = 15 + ((i * 37 + seed * 3) % 120), r = 3 + (i % 3);
  o += `<path class="pet-spark" style="animation-delay:${(i * .37) % 2}s" d="M${x} ${y - r * 2} L${x + r * .6} ${y - r * .6} L${x + r * 2} ${y} L${x + r * .6} ${y + r * .6} L${x} ${y + r * 2} L${x - r * .6} ${y + r * .6} L${x - r * 2} ${y} L${x - r * .6} ${y - r * .6}Z" fill="#fde047"/>`; } return o; }
function rainbow(){ return ["#f87171", "#fb923c", "#facc15", "#4ade80", "#60a5fa", "#a78bfa"].map((c, i) => `<path d="M${10 + i * 7} 200 A${90 - i * 7} ${90 - i * 7} 0 0 1 ${190 - i * 7} 200" stroke="${c}" stroke-width="7" fill="none" opacity=".35"/>`).join(""); }

function plantSvg(s, p, mood){
  const sad = mood === "sad", hun = mood === "hungry";
  const lc = sad ? "#b5ad5c" : hun ? "#84cc16" : "#22c55e", ld = sad ? "#8f8840" : "#15803d";
  let g = "";
  if (s >= 9) g += rainbow();
  if (s < 7){
    const L = s === 0 ? 0 : [0, 22, 40, 58, 72, 84, 92][s] + p * ([0, 22, 40, 58, 72, 84, 92, 100][s + 1] - [0, 22, 40, 58, 72, 84, 92][s]);
    const top = 160 - L;
    if (s === 0){ g += `<ellipse cx="100" cy="156" rx="9" ry="6.5" fill="#92400e"/><path d="M96 154 q4 -3 8 0" stroke="#fcd34d" stroke-width="1.5" fill="none"/>` + (p > .5 ? `<path d="M100 150 q2 -6 6 -8" stroke="#22c55e" stroke-width="3" fill="none" stroke-linecap="round"/>` : ""); }
    else {
      g += `<g class="${sad ? "pet-droop" : "pet-sway"}" style="transform-origin:100px 160px"><path d="M100 160 Q${104} ${160 - L / 2} 100 ${top}" stroke="${ld}" stroke-width="${s >= 3 ? 5 : 4}" fill="none" stroke-linecap="round"/>`;
      const n = s === 1 ? 2 : Math.min(2 * s, 10), sz = .7 + s * .08;
      for (let i = 0; i < n; i++){
        const side = i % 2 ? 1 : -1, y = s === 1 ? top + 2 : 160 - L * (.3 + .62 * (i / n)), ang = sad ? side * 40 : side * -28;
        g += `<ellipse cx="${100 + side * 12 * sz}" cy="${y}" rx="${12 * sz}" ry="${5.5 * sz}" fill="${i % 3 ? lc : ld}" transform="rotate(${ang} ${100} ${y})"/>`;
      }
      if (s === 4) g += `<circle cx="100" cy="${top - 4}" r="${5 + p * 3}" fill="#f9a8d4"/><path d="M94 ${top} q6 -5 12 0" fill="${ld}"/>`;
      if (s >= 5){ const fc = sad ? "#d8b4c6" : "#f472b6";
        for (let k = 0; k < 6; k++){ const a = k * 60; g += `<ellipse cx="100" cy="${top - 11}" rx="5.5" ry="9" fill="${fc}" transform="rotate(${a} 100 ${top - 2})"/>`; }
        g += `<circle cx="100" cy="${top - 2}" r="6" fill="#fde047"/>`; }
      if (s === 6){ [[86, 160 - L * .55], [115, 160 - L * .75]].forEach(([x, y]) => g += `<circle cx="${x}" cy="${y + 8}" r="${5 + p * 3}" fill="#ef4444"/><path d="M${x} ${y + 2} v-3" stroke="#78350f" stroke-width="1.5"/>`); }
      g += `</g>`;
    }
    // chậu có mặt
    g = g + `<rect x="56" y="158" width="88" height="14" rx="6" fill="#f08a6c"/><path d="M62 170 L138 170 L130 214 L70 214 Z" fill="#e07a5f"/><ellipse cx="100" cy="160" rx="40" ry="4" fill="#6b4226"/>` + face(100, 188, 1, mood, true);
  } else {
    const k = s === 7 ? .72 + .28 * p : 1, cc = sad ? "#c3b45c" : lc;
    g += `<ellipse cx="100" cy="208" rx="86" ry="12" fill="${sad ? "#d9d38a" : "#86efac"}"/>`;
    g += `<path d="M90 208 L93 118 L107 118 L110 208 Z" fill="#92400e"/><path d="M100 140 L78 118 M100 132 L122 112" stroke="#92400e" stroke-width="6" stroke-linecap="round"/>`;
    g += `<g class="${sad ? "pet-droop" : "pet-sway"}" style="transform-origin:100px 130px">` + [[100, 92, 46], [68, 110, 32], [132, 110, 32], [82, 70, 30], [120, 70, 30], [100, 56, 26]].map(([x, y, r], i) =>
      `<circle cx="${100 + (x - 100) * k}" cy="${130 - (130 - y) * k}" r="${r * k}" fill="${i % 2 ? cc : (sad ? "#a89c46" : ld)}" opacity="${i % 2 ? 1 : .95}"/>`).join("");
    if (s >= 8) [[75, 100], [118, 86], [100, 118], [132, 112], [88, 70], [110, 60]].forEach(([x, y], i) => g += `<circle cx="${x}" cy="${y}" r="5.5" fill="${i % 2 ? "#f97316" : "#ef4444"}"/>`);
    if (s >= 8) g += `<g class="pet-bird"><ellipse cx="150" cy="72" rx="9" ry="7" fill="#60a5fa"/><circle cx="156" cy="68" r="1.5" fill="#1e293b"/><path d="M159 71 l5 1 l-5 2z" fill="#f59e0b"/></g>`;
    if (sad) g += `<ellipse cx="60" cy="196" rx="5" ry="2.5" fill="#c3b45c" transform="rotate(30 60 196)"/><ellipse cx="140" cy="200" rx="5" ry="2.5" fill="#c3b45c" transform="rotate(-20 140 200)"/>`;
    g += `</g>` + face(100, 168, .9, mood, true);
    if (s >= 9) g += sparkles(8, 7);
  }
  return g;
}

function mochiSvg(s, p, mood){
  let g = "";
  if (s === 0){
    g += `<ellipse cx="100" cy="205" rx="36" ry="7" fill="#000" opacity=".08"/><g class="pet-wobble" style="transform-origin:100px 200px"><ellipse cx="100" cy="152" rx="40" ry="50" fill="#fff7ed" stroke="#fdba74" stroke-width="3"/>
      <ellipse cx="84" cy="135" rx="7" ry="5" fill="#fed7aa"/><ellipse cx="114" cy="165" rx="9" ry="6" fill="#fbcfe8"/><ellipse cx="108" cy="128" rx="5" ry="4" fill="#bae6fd"/>` +
      (p > .4 ? `<polyline points="72,148 82,140 90,150 100,140 110,150 118,142 128,150" stroke="#c2410c" stroke-width="2.5" fill="none" stroke-linejoin="round"/>` : "") + `</g>`;
    return g;
  }
  const r = 30 + s * 4.2 + p * 4, rx = r * 1.15, cy = 204 - r * .92, sad = mood === "sad";
  const body = sad ? "#e7e5e4" : "#fff1f2", edge = sad ? "#d6d3d1" : "#fbcfe8";
  if (s >= 9) g += rainbow();
  if (s >= 8) g += sparkles(7, 3);
  g += `<ellipse cx="100" cy="206" rx="${rx * .9}" ry="7" fill="#000" opacity=".08"/>`;
  g += `<g class="${sad ? "pet-slow" : "pet-bob"}" style="transform-origin:100px 205px">`;
  if (s >= 6) g += [-1, 1].map(d => `<ellipse class="pet-wing" style="transform-origin:${100 + d * rx * .8}px ${cy}px" cx="${100 + d * (rx + 8)}" cy="${cy - 6}" rx="${r * .38}" ry="${r * .22}" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="2.5" transform="rotate(${d * -25} ${100 + d * (rx + 8)} ${cy - 6})"/>`).join("");
  if (s >= 3) g += [-1, 1].map(d => { const x = 100 + d * rx * .55, y = cy - r * .72; return `<path d="M${x - 12} ${y + 8} L${x + d * 4} ${y - 18} L${x + 12} ${y + 6} Z" fill="${body}" stroke="${edge}" stroke-width="3" stroke-linejoin="round"/><path d="M${x - 5} ${y + 4} L${x + d * 3} ${y - 8} L${x + 5} ${y + 3}Z" fill="#fda4af"/>`; }).join("");
  g += `<ellipse cx="100" cy="${cy}" rx="${rx}" ry="${r * .92}" fill="${body}" stroke="${edge}" stroke-width="3"/><ellipse cx="${100 - rx * .45}" cy="${cy - r * .45}" rx="${r * .22}" ry="${r * .12}" fill="#fff" opacity=".9"/>`;
  if (s === 1) g += `<path d="M${100 - rx} ${cy + r * .35} L${100 - rx * .6} ${cy + r * .15} L${100 - rx * .3} ${cy + r * .4} L100 ${cy + r * .1} L${100 + rx * .3} ${cy + r * .4} L${100 + rx * .6} ${cy + r * .15} L${100 + rx} ${cy + r * .35} L${100 + rx * .85} 204 L${100 - rx * .85} 204Z" fill="#fff7ed" stroke="#fdba74" stroke-width="2.5"/>`;
  if (s >= 5) g += `<path d="M${100 - rx * .82} ${cy + r * .38} Q100 ${cy + r * .62} ${100 + rx * .82} ${cy + r * .38} L${100 + rx * .78} ${cy + r * .55} Q100 ${cy + r * .8} ${100 - rx * .78} ${cy + r * .55}Z" fill="#ef4444"/><path d="M${100 + rx * .4} ${cy + r * .6} l6 22 l10 -4z" fill="#dc2626"/>`;
  if (s >= 4 && s < 7) g += `<path d="M100 ${cy - r * .9} q-2 -10 0 -16" stroke="#16a34a" stroke-width="3" fill="none"/><ellipse cx="92" cy="${cy - r * .9 - 14}" rx="8" ry="4" fill="#22c55e" transform="rotate(-25 92 ${cy - r * .9 - 14})"/><ellipse cx="108" cy="${cy - r * .9 - 16}" rx="8" ry="4" fill="#4ade80" transform="rotate(25 108 ${cy - r * .9 - 16})"/>`;
  if (s >= 7){ const y = cy - r * .9; g += `<path d="M82 ${y + 2} L80 ${y - 18} L91 ${y - 8} L100 ${y - 22} L109 ${y - 8} L120 ${y - 18} L118 ${y + 2}Z" fill="#facc15" stroke="#eab308" stroke-width="2" stroke-linejoin="round"/><circle cx="100" cy="${y - 6}" r="3" fill="#f43f5e"/>`; }
  g += face(100, cy - r * .05, r / 42, mood, s >= 2);
  g += `</g>`;
  return g;
}
function critterSvg(kind, s, p, mood){
  const dog = kind === "lulu", sad = mood === "sad";
  const fur = dog ? (sad ? "#e7dccb" : "#fde7c7") : (sad ? "#d4d4d8" : "#e2e8f0"), dark = dog ? "#c08a5b" : "#94a3b8", line = dog ? "#d9a877" : "#a1a1aa";
  let g = "";
  if (s >= 9) g += rainbow();
  if (s >= 8) g += sparkles(7, dog ? 5 : 9);
  g += `<ellipse cx="100" cy="207" rx="50" ry="7" fill="#000" opacity=".08"/>`;
  if (s <= 1){ // ngủ / mở mắt trong giỏ
    const k = .8 + p * .1;
    g += `<g transform="translate(100 205) scale(${k}) translate(-100 -205)">`;
    g += `<path d="M40 170 Q100 150 160 170 L150 205 Q100 214 50 205Z" fill="#d97706"/><path d="M40 170 Q100 150 160 170" stroke="#92400e" stroke-width="5" fill="none"/>`;
    g += `<g class="pet-slow" style="transform-origin:100px 170px">`;
    g += dog ? `<ellipse cx="62" cy="150" rx="13" ry="24" fill="${dark}" transform="rotate(20 62 150)"/><ellipse cx="138" cy="150" rx="13" ry="24" fill="${dark}" transform="rotate(-20 138 150)"/>`
             : `<path d="M62 132 L66 102 L88 122Z" fill="${fur}" stroke="${line}" stroke-width="3" stroke-linejoin="round"/><path d="M138 132 L134 102 L112 122Z" fill="${fur}" stroke="${line}" stroke-width="3" stroke-linejoin="round"/><path d="M68 126 L69 112 L80 122Z M132 126 L131 112 L120 122Z" fill="#fda4af"/>`;
    g += `<ellipse cx="100" cy="148" rx="42" ry="34" fill="${fur}" stroke="${line}" stroke-width="3"/>`;
    if (!dog) g += `<path d="M92 120 q8 -6 16 0 M90 128 q10 -6 20 0" stroke="${dark}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    if (s === 0) g += `<path d="M78 146 q6 5 12 0 M110 146 q6 5 12 0" stroke="#3b2f2f" stroke-width="2.6" fill="none" stroke-linecap="round"/><text x="140" y="118" font-size="14" font-weight="800" fill="#6366f1" class="pet-spark">z</text><text x="152" y="104" font-size="18" font-weight="800" fill="#818cf8" class="pet-spark" style="animation-delay:.6s">Z</text>`;
    else g += face(100, 144, 1, mood, true);
    if (dog) g += `<ellipse cx="100" cy="${s === 0 ? 156 : 158}" rx="5" ry="3.5" fill="#3b2f2f"/>`;
    g += `</g><path d="M46 178 Q100 196 154 178 L150 205 Q100 214 50 205Z" fill="#f59e0b"/><path d="M60 186 h80 M58 196 h84" stroke="#b45309" stroke-width="2" opacity=".5"/></g>`;
    return g;
  }
  const k = .7 + (s - 2) * .045 + p * .04;
  g += `<g transform="translate(100 205) scale(${k}) translate(-100 -205)"><g class="${sad ? "pet-slow" : "pet-bob"}" style="transform-origin:100px 205px">`;
  if (s >= 7) g += `<path d="M66 150 Q60 196 46 206 L154 206 Q140 196 134 150Z" fill="${dog ? "#ef4444" : "#7c3aed"}"/>`;
  if (s >= 3) g += dog ? `<path class="pet-tail" style="transform-origin:132px 180px" d="M132 182 q22 -6 24 -30" stroke="${dark}" stroke-width="9" fill="none" stroke-linecap="round"/>`
                       : `<path class="pet-tail" style="transform-origin:132px 190px" d="M132 192 q34 4 30 -30 q-2 -14 -12 -12" stroke="${fur}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M150 168 l8 -3 M156 180 l8 0" stroke="${dark}" stroke-width="3" stroke-linecap="round"/>`;
  g += `<ellipse cx="100" cy="178" rx="36" ry="27" fill="${fur}" stroke="${line}" stroke-width="3"/><ellipse cx="100" cy="184" rx="20" ry="15" fill="#fff" opacity=".7"/>`;
  g += `<ellipse cx="82" cy="203" rx="11" ry="6" fill="${fur}" stroke="${line}" stroke-width="2.5"/><ellipse cx="118" cy="203" rx="11" ry="6" fill="${fur}" stroke="${line}" stroke-width="2.5"/>`;
  if (s >= 5){ g += dog ? `<path d="M68 156 Q100 172 132 156 L130 166 Q100 182 70 166Z" fill="#10b981"/><path d="M118 166 l6 20 l9 -4z" fill="#059669"/>` : `<circle cx="100" cy="166" r="7" fill="#facc15" stroke="#ca8a04" stroke-width="2"/><path d="M95 168 h10" stroke="#a16207" stroke-width="1.5"/>`; }
  else if (s >= 4) g += dog ? `<path d="M70 158 Q100 170 130 158" stroke="#ef4444" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="100" cy="168" r="5" fill="#facc15"/>` : `<path d="M100 162 l-14 -8 v16z M100 162 l14 -8 v16z" fill="#f472b6"/><circle cx="100" cy="162" r="4" fill="#ec4899"/>`;
  // đầu
  if (!dog) g += `<path d="M56 98 L60 52 L90 80Z" fill="${fur}" stroke="${line}" stroke-width="3" stroke-linejoin="round"/><path d="M144 98 L140 52 L110 80Z" fill="${fur}" stroke="${line}" stroke-width="3" stroke-linejoin="round"/><path d="M63 88 L64 64 L80 80Z M137 88 L136 64 L120 80Z" fill="#fda4af"/>`;
  g += `<ellipse cx="100" cy="112" rx="50" ry="44" fill="${fur}" stroke="${line}" stroke-width="3"/>`;
  if (dog){ const dr = sad ? 32 : 18; g += `<ellipse cx="54" cy="110" rx="14" ry="28" fill="${dark}" transform="rotate(${dr} 54 90)"/><ellipse cx="146" cy="110" rx="14" ry="28" fill="${dark}" transform="rotate(${-dr} 146 90)"/><ellipse cx="80" cy="106" rx="13" ry="11" fill="${dark}" opacity=".35"/>`; }
  else g += `<path d="M90 74 q10 -6 20 0 M88 82 q12 -7 24 0 M94 90 q6 -3 12 0" stroke="${dark}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
  g += `<ellipse cx="100" cy="128" rx="${dog ? 20 : 15}" ry="${dog ? 14 : 10}" fill="#fff" opacity=".85"/>`;
  g += face(100, 112, 1.15, mood, true);
  g += dog ? `<ellipse cx="100" cy="121" rx="6" ry="4.5" fill="#3b2f2f"/>` : `<path d="M96 120 l4 4 l4 -4z" fill="#f472b6"/><path d="M60 122 l-22 -4 M60 128 l-22 4 M140 122 l22 -4 M140 128 l22 4" stroke="#71717a" stroke-width="1.6" stroke-linecap="round"/>`;
  if (s >= 8) g += `<path d="M78 72 L76 48 L89 60 L100 42 L111 60 L124 48 L122 72Z" fill="#facc15" stroke="#eab308" stroke-width="2" stroke-linejoin="round"/><circle cx="100" cy="60" r="3.5" fill="#f43f5e"/>`;
  else if (s >= 6) g += dog ? `<path d="M64 84 Q100 40 136 84Z" fill="#60a5fa"/><path d="M62 84 h76" stroke="#2563eb" stroke-width="7" stroke-linecap="round"/><circle cx="100" cy="50" r="8" fill="#fff"/>`
                            : `<path d="M60 82 L100 18 L140 82Z" fill="#6d28d9"/><path d="M50 84 h100" stroke="#4c1d95" stroke-width="7" stroke-linecap="round"/><path d="M104 40 l3 6 6 1 -5 4 1 6 -5 -3 -5 3 1 -6 -5 -4 6 -1z" fill="#fde047"/>`;
  g += `</g></g>`;
  return g;
}
function hippoSvg(girl, s, p, mood){
  const sad = mood === "sad", fur = sad ? "#f2c48f" : "#fb923c", hi = sad ? "#f8dcb8" : "#fdba74", mz = sad ? "#fae8d4" : "#fed7aa", ln = sad ? "#d6a070" : "#ea7a1f";
  let g = "";
  if (s >= 9) g += rainbow();
  if (s >= 8) g += sparkles(7, girl ? 11 : 4);
  g += `<ellipse cx="100" cy="207" rx="52" ry="7" fill="#000" opacity=".08"/>`;
  const eyes = (x, y, k) => {
    if (mood === "happy") return [-1, 1].map(d => `<path d="M${x + d * 17 * k - 7 * k} ${y} q${7 * k} ${-8 * k} ${14 * k} 0" stroke="#3b2f2f" stroke-width="${3.4 * k}" fill="none" stroke-linecap="round"/>`).join("");
    if (mood === "sad") return [-1, 1].map(d => `<ellipse cx="${x + d * 17 * k}" cy="${y}" rx="${6.5 * k}" ry="${4 * k}" fill="#3b2f2f"/>`).join("") + `<path d="M${x + 24 * k} ${y + 6 * k} q${3 * k} ${6 * k} 0 ${9 * k} q${-3 * k} ${-3 * k} 0 ${-9 * k}" fill="#60a5fa" class="pet-tear"/>`;
    return [-1, 1].map(d => `<ellipse cx="${x + d * 17 * k}" cy="${y}" rx="${8 * k}" ry="${9.5 * k}" fill="#fff"/><ellipse cx="${x + d * 17 * k}" cy="${y + 1.5 * k}" rx="${5.5 * k}" ry="${7 * k}" fill="#2b1d16"/><circle cx="${x + d * 17 * k + 2 * k}" cy="${y - 2 * k}" r="${2.2 * k}" fill="#fff"/>`).join("");
  };
  const head = (cy, k) => {
    let h = `<ellipse cx="${100 - 34 * k}" cy="${cy - 36 * k}" rx="${9 * k}" ry="${8 * k}" fill="${fur}" stroke="${ln}" stroke-width="2.5"/><ellipse cx="${100 + 34 * k}" cy="${cy - 36 * k}" rx="${9 * k}" ry="${8 * k}" fill="${fur}" stroke="${ln}" stroke-width="2.5"/>`;
    h += `<ellipse cx="${100 - 34 * k}" cy="${cy - 35 * k}" rx="${4 * k}" ry="${3.5 * k}" fill="#f9a8d4"/><ellipse cx="${100 + 34 * k}" cy="${cy - 35 * k}" rx="${4 * k}" ry="${3.5 * k}" fill="#f9a8d4"/>`;
    h += `<ellipse cx="100" cy="${cy}" rx="${54 * k}" ry="${44 * k}" fill="${fur}" stroke="${ln}" stroke-width="3"/><ellipse cx="${100 - 24 * k}" cy="${cy - 24 * k}" rx="${14 * k}" ry="${7 * k}" fill="#fff" opacity=".35"/>`;
    h += `<ellipse cx="100" cy="${cy + 18 * k}" rx="${40 * k}" ry="${22 * k}" fill="${mz}"/>`;
    h += eyes(100, cy - 8 * k, k);
    h += `<ellipse cx="${100 - 11 * k}" cy="${cy + 11 * k}" rx="${3 * k}" ry="${2.2 * k}" fill="${ln}"/><ellipse cx="${100 + 11 * k}" cy="${cy + 11 * k}" rx="${3 * k}" ry="${2.2 * k}" fill="${ln}"/>`;
    h += mood === "happy" ? `<path d="M${100 - 12 * k} ${cy + 21 * k} q${12 * k} ${13 * k} ${24 * k} 0" fill="#f87171" stroke="#7f1d1d" stroke-width="2"/>`
       : mood === "hungry" ? `<ellipse cx="100" cy="${cy + 25 * k}" rx="${5 * k}" ry="${6 * k}" fill="#7f1d1d"/>`
       : `<path d="M${100 - 9 * k} ${cy + 28 * k} q${9 * k} ${-7 * k} ${18 * k} 0" stroke="#7f1d1d" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
    h += `<ellipse cx="${100 - 40 * k}" cy="${cy + 8 * k}" rx="${8 * k}" ry="${5 * k}" fill="#fb7185" opacity=".5"/><ellipse cx="${100 + 40 * k}" cy="${cy + 8 * k}" rx="${8 * k}" ry="${5 * k}" fill="#fb7185" opacity=".5"/>`;
    // đồ trên đầu
    if (girl) h += `<g transform="translate(${100 + 26 * k} ${cy - 40 * k}) scale(${k})">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-7" rx="5" ry="7" fill="#f9a8d4" transform="rotate(${a})"/>`).join("")}<circle r="4" fill="#fde047"/></g>`;
    else h += `<g transform="translate(100 ${cy - 44 * k}) scale(${k})"><path d="M0 0 q-2 -10 2 -16" stroke="#16a34a" stroke-width="3" fill="none"/><ellipse cx="-7" cy="-14" rx="8" ry="4" fill="#22c55e" transform="rotate(-25 -7 -14)"/><ellipse cx="9" cy="-16" rx="8" ry="4" fill="#4ade80" transform="rotate(25 9 -16)"/></g>`;
    return h;
  };
  if (s <= 1){
    const k = .8 + p * .1;
    g += `<g transform="translate(100 205) scale(${k}) translate(-100 -205)"><path d="M40 170 Q100 150 160 170 L150 205 Q100 214 50 205Z" fill="#d97706"/><g class="pet-slow" style="transform-origin:100px 170px">`;
    if (s === 0){ g += `<ellipse cx="100" cy="150" rx="50" ry="36" fill="${fur}" stroke="${ln}" stroke-width="3"/><ellipse cx="66" cy="120" rx="8" ry="7" fill="${fur}" stroke="${ln}" stroke-width="2.5"/><ellipse cx="134" cy="120" rx="8" ry="7" fill="${fur}" stroke="${ln}" stroke-width="2.5"/><ellipse cx="100" cy="164" rx="36" ry="16" fill="${mz}"/>
      <path d="M78 146 q7 6 14 0 M108 146 q7 6 14 0" stroke="#3b2f2f" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="90" cy="160" rx="2.6" ry="2" fill="${ln}"/><ellipse cx="110" cy="160" rx="2.6" ry="2" fill="${ln}"/>
      <text x="146" y="118" font-size="14" font-weight="800" fill="#6366f1" class="pet-spark">z</text><text x="158" y="104" font-size="18" font-weight="800" fill="#818cf8" class="pet-spark" style="animation-delay:.6s">Z</text>`; }
    else g += head(150, .88);
    g += `</g><path d="M46 178 Q100 196 154 178 L150 205 Q100 214 50 205Z" fill="#f59e0b"/><path d="M60 186 h80 M58 196 h84" stroke="#b45309" stroke-width="2" opacity=".5"/></g>`;
    return g;
  }
  const k = .72 + (s - 2) * .042 + p * .04;
  g += `<g transform="translate(100 205) scale(${k}) translate(-100 -205)"><g class="${sad ? "pet-slow" : "pet-bob"}" style="transform-origin:100px 205px">`;
  if (s >= 7) g += `<path d="M62 150 Q56 196 44 206 L156 206 Q144 196 138 150Z" fill="${girl ? "#a855f7" : "#ef4444"}"/>`;
  // thân + tay chân
  g += `<ellipse cx="100" cy="176" rx="42" ry="32" fill="${fur}" stroke="${ln}" stroke-width="3"/><ellipse cx="100" cy="182" rx="26" ry="20" fill="${mz}"/>`;
  g += `<ellipse cx="80" cy="203" rx="13" ry="7" fill="${fur}" stroke="${ln}" stroke-width="2.5"/><ellipse cx="120" cy="203" rx="13" ry="7" fill="${fur}" stroke="${ln}" stroke-width="2.5"/>`;
  if (s >= 4){
    if (girl) g += `<path d="M64 160 Q100 150 136 160 L146 200 Q100 210 54 200Z" fill="#fbcfe8" stroke="#f472b6" stroke-width="2.5"/>${[[78, 176], [100, 170], [122, 176], [86, 194], [114, 194], [100, 186]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="#fff"/>`).join("")}<path d="M84 160 q16 10 32 0" stroke="#fff" stroke-width="4" fill="none"/>`;
    else g += `<path d="M66 176 L134 176 L136 200 Q100 208 64 200Z" fill="#f97316" stroke="#c2410c" stroke-width="2.5"/><rect x="82" y="160" width="36" height="20" rx="4" fill="#f97316" stroke="#c2410c" stroke-width="2.5"/><path d="M84 162 L74 148 M116 162 L126 148" stroke="#c2410c" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="170" r="3" fill="#fde047"/>${[[78, 190], [96, 194], [118, 189]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fecaca"/>`).join("")}`;
  }
  if (s >= 5) g += girl ? `<path d="M70 152 Q100 166 130 152" stroke="#fff" stroke-width="0" fill="none"/>${[74, 82, 91, 100, 109, 118, 126].map((x, i) => `<circle cx="${x}" cy="${152 + Math.sin(i / 6 * Math.PI) * 8}" r="3.6" fill="#fff" stroke="#e5e7eb"/>`).join("")}`
                    : `<path d="M66 150 Q100 166 134 150 L132 160 Q100 176 68 160Z" fill="#38bdf8"/><path d="M116 160 l6 20 l9 -4z" fill="#0284c7"/>`;
  // tay vẫy
  if (s >= 3) g += `<g class="pet-tail" style="transform-origin:136px 168px"><ellipse cx="146" cy="156" rx="9" ry="14" fill="${fur}" stroke="${ln}" stroke-width="2.5" transform="rotate(30 146 156)"/></g><ellipse cx="58" cy="176" rx="9" ry="13" fill="${fur}" stroke="${ln}" stroke-width="2.5" transform="rotate(20 58 176)"/>`;
  g += head(108, 1);
  if (s >= 8) g += `<path d="M76 70 L74 44 L88 57 L100 38 L112 57 L126 44 L124 70Z" fill="#facc15" stroke="#eab308" stroke-width="2" stroke-linejoin="round"/><circle cx="100" cy="57" r="3.5" fill="#f43f5e"/>`;
  else if (s >= 6) g += girl ? `<ellipse cx="100" cy="74" rx="50" ry="9" fill="#fde68a" stroke="#d97706" stroke-width="2"/><path d="M70 74 Q72 48 100 46 Q128 48 130 74Z" fill="#fde68a" stroke="#d97706" stroke-width="2"/><path d="M71 68 h58" stroke="#f472b6" stroke-width="5"/><circle cx="122" cy="64" r="6" fill="#f472b6"/>`
                          : `<path d="M62 76 Q64 40 100 40 Q136 40 138 76Z" fill="#2563eb"/><path d="M60 76 h50 q30 0 44 8" stroke="#1d4ed8" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="100" cy="42" r="4" fill="#fff"/>`;
  g += `</g></g>`;
  return g;
}
function petSvg(k, f, mood, cls){
  const {s, p} = petStage(f || 0);
  return `<svg viewBox="0 0 200 220" class="${cls || ""}" aria-hidden="true">${k === "mochi" ? mochiSvg(s, p, mood) : k === "tree" ? plantSvg(s, p, mood) : k === "hippo" || k === "hippa" ? hippoSvg(k === "hippa", s, p, mood) : critterSvg(k, s, p, mood)}</svg>`;
}
function petMini(pp, size){ if (!pp || !pp.k) return ""; const z = size || 22, mood = pp.fed && dayDiff(pp.fed, today()) > 3 ? "sad" : "happy";
  return `<span class="pet-still inline-block align-middle" title="${esc((pp.n || PET_KINDS[pp.k].name) + " · " + PET_KINDS[pp.k].st[pp.s || 0])}" style="width:${z}px;height:${z * 1.1}px">${petSvg(pp.k, pp.f || 0, mood, "w-full h-full")}</span>`; }

// ---------- thu hoạch ----------
function gdBadge(){
  const n = uncTotal(), pet = petState();
  document.querySelectorAll(".gd-badge").forEach(b => { b.textContent = n ? (n > 999 ? "999+" : n) : ""; b.classList.toggle("hide", !n); });
  const h = document.getElementById("gdHome"); if (h) h.innerHTML = gdHomeCard();
}
function gdHomeCard(){
  const pet = petState(), n = uncTotal();
  if (!pet) return `<button type="button" onclick="go('garden')" class="w-full text-left rounded-3xl p-5 bg-gradient-to-r from-emerald-50 to-sky-50 dark:from-emerald-500/10 dark:to-sky-500/10 border border-emerald-200/70 dark:border-emerald-500/20 flex items-center gap-4 hover:shadow-soft transition">
    <span class="text-4xl">🌱</span><span class="flex-1"><b class="block text-slate-900 dark:text-white">Nhận nuôi một người bạn nhỏ</b><span class="text-sm text-slate-500">Chọn trồng cây hoặc nuôi bé Mochi. XP bạn học được mỗi ngày sẽ là thức ăn cho bé.</span></span><span class="btn pri">Bắt đầu</span></button>`;
  const K = PET_KINDS[pet.k], st = petStage(pet.f), mood = petMood(pet);
  const msg = n ? `${K.orb} Có <b>${n} XP</b> đang chờ bạn thu hoạch!` : mood === "happy" ? "Bé đang vui. Học thêm để có thức ăn cho ngày mai nhé." : "Bé đang đói, học vài thẻ để có thức ăn nha.";
  return `<button type="button" onclick="go('garden')" class="w-full text-left rounded-3xl p-4 bg-gradient-to-r from-emerald-50 via-sky-50 to-pink-50 dark:from-emerald-500/10 dark:via-sky-500/10 dark:to-pink-500/10 border border-emerald-200/70 dark:border-emerald-500/20 flex items-center gap-4 hover:shadow-soft transition">
    <span class="pet-still w-20 h-20 shrink-0">${petSvg(pet.k, pet.f, mood, "w-full h-full")}</span>
    <span class="flex-1 min-w-0"><b class="block text-slate-900 dark:text-white">${esc(pet.n)} <span class="text-xs font-semibold text-emerald-600">· ${K.st[st.s]}</span></b><span class="text-sm text-slate-600 dark:text-slate-300">${msg}</span></span>
    ${n ? `<span class="btn pri gd-pulse shrink-0">Thu hoạch</span>` : ""}</button>`;
}
function uncList(){
  return Object.entries(petState() ? XP.unc : {}).filter(([, v]) => v > 0).sort((a, b) => a[0] < b[0] ? -1 : 1).map(([k, v]) => {
    const d = /^\d{4}-/.test(k) ? dayDiff(k, today()) : -1;
    return {k, v, label: d < 0 ? "Quà chào mừng" : d === 0 ? "Hôm nay" : d === 1 ? "Hôm qua" : d + " ngày trước", warn: d >= UNC_KEEP - 2};
  });
}
let gdBusy = false, petPushT = null;
function collect(key, el){
  const pet = petState(); if (!pet || gdBusy) return;
  const v = XP.unc[key] || 0; if (!v) return;
  gdBusy = true;
  const before = petStage(pet.f).s, box = document.getElementById("gdPet");
  const fly = () => new Promise(res => {
    if (!el || !box || !el.animate) return res();
    const a = el.getBoundingClientRect(), b = box.getBoundingClientRect();
    const c = el.cloneNode(true); c.style.cssText = `position:fixed;left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px;margin:0;z-index:90;pointer-events:none`;
    document.body.appendChild(c); el.style.visibility = "hidden";
    c.animate([{transform: "translate(0,0) scale(1)", opacity: 1}, {transform: `translate(${b.left + b.width / 2 - a.left - a.width / 2}px,${b.top + b.height * .5 - a.top - a.height / 2}px) scale(.3)`, opacity: .6}], {duration: 650, easing: "cubic-bezier(.5,-0.3,.6,1)"}).onfinish = () => { c.remove(); res(); };
  });
  fly().then(() => {
    delete XP.unc[key]; pet.f += v; pet.fed = today(); LS.set("xp", XP);
    const after = petStage(pet.f).s, K = PET_KINDS[pet.k];
    sfxPlay(after > before ? "done" : "ok"); hearts();
    renderGarden(true);
    const pb = document.getElementById("gdPet"); if (pb){ pb.classList.remove("pet-eat"); void pb.offsetWidth; pb.classList.add("pet-eat"); }
    xpFloat(`+${v} ${K.orb}`, K.verb + " " + pet.n);
    if (after > before){ setTimeout(() => { celebrate(); toast(`🎉 ${pet.n} đã lớn: ${K.st[after]}!`, "ok"); }, 500); }
    gdBadge(); gdBusy = false;
    clearTimeout(petPushT); petPushT = setTimeout(() => { if (typeof pushXP === "function") pushXP(true); }, 3000);
  });
}
async function collectAll(){
  const items = uncList(); for (const it of items){ const el = document.querySelector(`[data-orb="${it.k}"]`); collect(it.k, el); await new Promise(r => { const t = setInterval(() => { if (!gdBusy){ clearInterval(t); r(); } }, 60); }); }
}
function hearts(){
  const b = document.getElementById("gdPet"); if (!b) return; const r = b.getBoundingClientRect();
  for (let i = 0; i < 6; i++){ const h = document.createElement("div"); h.textContent = ["💖", "✨", "💕", "⭐"][i % 4];
    h.style.cssText = `position:fixed;left:${r.left + r.width * (.3 + Math.random() * .4)}px;top:${r.top + r.height * .35}px;font-size:${16 + Math.random() * 12}px;z-index:85;pointer-events:none`;
    document.body.appendChild(h);
    h.animate([{transform: "translate(0,0)", opacity: 1}, {transform: `translate(${(Math.random() - .5) * 120}px,${-80 - Math.random() * 60}px)`, opacity: 0}], {duration: 1100 + Math.random() * 400, easing: "ease-out"}).onfinish = () => h.remove(); }
}

// ---------- màn hình Vườn ----------
let gdPick = "tree";
function adopt(){
  const n = (document.getElementById("gdName").value || "").trim().slice(0, 20) || PET_PICK[gdPick][2];
  const gift = Math.min(XP.total || 0, 50);
  XP.pet = {k: gdPick, n, f: 0, born: today(), fed: today()};
  XP.unc = XP.unc || {}; if (gift && !XP.unc.gift) XP.unc.gift = gift;
  LS.set("xp", XP); sfxPlay("combo"); celebrate(); renderGarden(); gdBadge();
  if (gift) setTimeout(() => toast(`Tặng ${gift} XP từ quá trình học trước. Bấm vào để thu hoạch!`, "ok"), 600);
}
function renameP(){ const v = prompt("Đặt tên mới cho bé:", XP.pet.n); if (v && v.trim()){ XP.pet.n = v.trim().slice(0, 20); LS.set("xp", XP); renderGarden(); } }
function switchKind(k){ if (!confirm("Đổi sang " + PET_PICK[k][0] + "? Lượng thức ăn đã thu được giữ nguyên.")) return;
  const oldDef = PET_PICK[XP.pet.k][2]; XP.pet.k = k; if (XP.pet.n === oldDef) XP.pet.n = PET_PICK[k][2]; LS.set("xp", XP); renderGarden(); if (typeof pushXP === "function") pushXP(true); }

function renderGarden(quick){
  const v = document.getElementById("gdView"); if (!v) return;
  uncExpire();
  const pet = petState();
  if (!pet){
    v.innerHTML = `<div class="box text-center"><h3 class="text-xl font-extrabold" style="margin-top:0">Chọn người bạn đồng hành</h3>
      <p class="small mute">Mỗi XP bạn học được sẽ thành thức ăn. Bạn phải vào đây thu hoạch thì bé mới lớn, quá ${UNC_KEEP} ngày không thu thì XP bay mất.</p>
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 max-w-3xl mx-auto mt-5">${Object.keys(PET_PICK).map(k => `<button type="button" onclick="gdPick='${k}';renderGarden()" class="rounded-3xl border-2 p-4 transition ${gdPick === k ? "border-indigo-500 bg-indigo-50/70 dark:bg-indigo-500/10 shadow-glow" : "border-slate-200 dark:border-slate-700 hover:border-indigo-300"}">
        <div class="h-32 sm:h-36">${petSvg(k, PET_PICK[k][3], "happy", "h-full mx-auto pet-idle")}</div><b class="block mt-2">${PET_PICK[k][0]}</b><span class="text-xs text-slate-500">${PET_PICK[k][1]}</span></button>`).join("")}</div>
      <div class="flex gap-2 max-w-sm mx-auto mt-5"><input id="gdName" type="text" maxlength="20" placeholder="Đặt tên cho bé (mặc định: ${PET_PICK[gdPick][2]})" class="flex-1"><button class="btn pri" onclick="adopt()">Nhận nuôi</button></div></div>`;
    return;
  }
  const K = PET_KINDS[pet.k], st = petStage(pet.f), mood = petMood(pet), U = uncList(), n = uncTotal();
  const hr = new Date().getHours(), night = hr < 6 || hr >= 18;
  const say = n ? (mood === "happy" ? `Có ${n} XP kìa, ${K.verb.toLowerCase()} mình đi! 🥺` : `Đói quá… ${K.verb.toLowerCase()} mình với ${K.orb}`) : mood === "happy" ? ["Hôm nay vui ghê! 💚", "Học tiếp để mai có thêm " + K.unit + " nha!", "Yêu bạn nhất! ✨"][new Date().getMinutes() % 3] : mood === "hungry" ? "Mình hơi đói… học vài thẻ nhé?" : "Mình buồn quá, lâu rồi bạn không ghé 😢";
  const next = st.s < 9 ? `Còn <b>${(st.hi - pet.f).toLocaleString("vi-VN")} ${K.orb}</b> nữa để thành <b>${K.st[st.s + 1]}</b>` : "Đã đạt hình dạng cuối cùng 🌈";
  const age = dayDiff(pet.born || today(), today()) + 1;
  const pos = [[8, 18], [78, 12], [4, 58], [82, 52], [16, 80], [72, 82], [44, 6], [40, 86]];
  const orbs = U.slice(-8).map((u, i) => `<button type="button" data-orb="${u.k}" onclick="collect('${u.k}',this)" class="gd-orb absolute flex flex-col items-center" style="left:${pos[i][0]}%;top:${pos[i][1]}%;animation-delay:${i * .3}s">
      <span class="gd-orb-ball ${u.warn ? "warn" : ""}">${K.orb}<b>${u.v}</b></span><span class="text-[10px] font-bold ${night ? "text-indigo-100" : "text-slate-600"} bg-white/60 dark:bg-slate-900/50 rounded-full px-1.5 mt-0.5">${u.warn ? "⚠ " : ""}${u.label}</span></button>`).join("");
  const scene = `<div class="relative overflow-hidden rounded-3xl ${night ? "bg-gradient-to-b from-indigo-950 via-indigo-800 to-violet-700" : "bg-gradient-to-b from-sky-200 via-sky-100 to-emerald-50"} dark:from-indigo-950 dark:via-indigo-900 dark:to-violet-900 shadow-soft flex flex-col" style="min-height:400px">
      ${night ? `<div class="absolute right-8 top-6 w-12 h-12 rounded-full bg-amber-100 shadow-[0_0_40px_10px_rgba(254,243,199,.35)]"></div>` : `<div class="absolute right-8 top-6 w-14 h-14 rounded-full bg-amber-300 shadow-[0_0_50px_14px_rgba(252,211,77,.6)]"></div><div class="gd-cloud absolute left-6 top-10"></div><div class="gd-cloud absolute left-1/2 top-4" style="animation-duration:38s;transform:scale(.7)"></div>`}
      <div class="absolute inset-x-0 bottom-0 h-20 ${night ? "bg-emerald-900/60" : "bg-gradient-to-b from-emerald-200 to-emerald-300"} dark:bg-emerald-900/50 rounded-t-[50%]"></div>
      <div class="relative flex-1 flex flex-col items-center justify-end pt-5 pb-2">
        <div class="gd-say relative px-4 py-2 rounded-2xl bg-white dark:bg-slate-800 shadow text-sm font-semibold text-slate-700 dark:text-slate-100 max-w-[80%] text-center">${esc(say)}</div>
        <div id="gdPet" class="w-64 h-72 sm:w-72 sm:h-80 ${quick ? "" : "pet-in"}">${petSvg(pet.k, pet.f, mood, "w-full h-full")}</div>
      </div>${orbs}</div>`;
  const tl = K.st.map((name, i) => `<div class="flex flex-col items-center gap-1 min-w-[64px] ${i > st.s ? "opacity-40 grayscale" : ""}"><div class="w-14 h-16 rounded-2xl ${i === st.s ? "bg-indigo-50 dark:bg-indigo-500/15 ring-2 ring-indigo-400" : "bg-slate-50 dark:bg-slate-800/60"} p-1">${i > st.s ? `<div class="w-full h-full flex items-center justify-center text-xl">🔒</div>` : petSvg(pet.k, PET_T[i], "happy", "w-full h-full")}</div><span class="text-[10px] font-semibold text-center leading-tight">${name}</span><span class="text-[9px] text-slate-400">${PET_T[i]}</span></div>`).join("");
  v.innerHTML = `<div class="gd-grid">
    ${scene}
    <div class="space-y-4">
      <div class="box" style="margin:0"><div class="flex items-center gap-2"><h3 class="text-2xl font-extrabold" style="margin:0">${esc(pet.n)}</h3><button class="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800" onclick="renameP()" title="Đổi tên"><i data-lucide="pencil" class="w-4 h-4"></i></button>
        <span class="ml-auto tag ${mood === "happy" ? "mat" : "new"}">${mood === "happy" ? "😊 Vui vẻ" : mood === "hungry" ? "🥺 Hơi đói" : "😢 Buồn"}</span></div>
        <p class="text-sm text-emerald-600 dark:text-emerald-400 font-bold mt-1">Giai đoạn ${st.s + 1}/10 · ${K.st[st.s]}</p>
        <div class="bar mt-3" style="height:12px"><i style="width:${st.s < 9 ? st.p * 100 : 100}%;background:linear-gradient(90deg,#34d399,#22d3ee)"></i></div>
        <p class="small mute mt-1.5">${next}</p>
        <div class="grid grid-cols-3 gap-2 mt-4 text-center">
          <div class="rounded-2xl bg-slate-50 dark:bg-slate-800/60 py-2"><b class="text-lg">${pet.f.toLocaleString("vi-VN")}</b><div class="text-[11px] text-slate-500">${K.unit} đã nhận</div></div>
          <div class="rounded-2xl bg-slate-50 dark:bg-slate-800/60 py-2"><b class="text-lg">${age}</b><div class="text-[11px] text-slate-500">ngày tuổi</div></div>
          <div class="rounded-2xl bg-slate-50 dark:bg-slate-800/60 py-2"><b class="text-lg">${n}</b><div class="text-[11px] text-slate-500">XP chờ thu</div></div></div>
        ${n ? `<button class="btn pri w-full justify-center mt-4 gd-pulse" onclick="collectAll()">${K.orb} Thu hoạch tất cả (${n} XP)</button>` : `<button class="btn w-full justify-center mt-4" onclick="go('topics')">Đi học để kiếm thêm ${K.unit}</button>`}
        <p class="text-[11px] text-slate-400 mt-2">XP chưa thu sẽ bay mất sau ${UNC_KEEP} ngày. Bỏ bê bé quá 3 ngày, bé sẽ buồn (nhưng không bị lùi giai đoạn).</p></div>
      <div class="box" style="margin:0"><b class="text-sm">Hành trình lớn lên</b><div class="flex gap-2 overflow-x-auto pb-1 mt-3">${tl}</div>
        <div class="flex flex-wrap gap-1.5 mt-3"><span class="text-xs text-slate-500 self-center">Đổi bạn đồng hành:</span>${Object.keys(PET_PICK).filter(k => k !== pet.k).map(k => `<button class="btn !text-xs !py-1 !px-2.5" onclick="switchKind('${k}')">${PET_PICK[k][0]}</button>`).join("")}</div></div>
    </div></div>`;
}

// ---------- CSS ----------
(function(){
  const css = `
  .gd-grid{display:grid;gap:20px;grid-template-columns:minmax(0,1fr)}@media(min-width:1024px){.gd-grid{grid-template-columns:minmax(0,1.3fr) minmax(0,1fr)}}
  .pet-bob{animation:petBob 2.4s ease-in-out infinite}.pet-slow{animation:petBob 4.5s ease-in-out infinite}
  @keyframes petBob{0%,100%{transform:scaleY(1) translateY(0)}50%{transform:scaleY(.96) scaleX(1.03) translateY(2px)}}
  .pet-sway{animation:petSway 4s ease-in-out infinite}@keyframes petSway{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}
  .pet-droop{transform:rotate(4deg) scaleY(.96)}
  .pet-wobble{animation:petWob 2.2s ease-in-out infinite}@keyframes petWob{0%,80%,100%{transform:rotate(0)}85%{transform:rotate(-6deg)}90%{transform:rotate(6deg)}95%{transform:rotate(-3deg)}}
  .pet-wing{animation:petWing .5s ease-in-out infinite alternate}@keyframes petWing{to{transform:scaleY(.6)}}
  .pet-spark{animation:petSpark 2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes petSpark{0%,100%{opacity:.2;transform:scale(.5)}50%{opacity:1;transform:scale(1)}}
  .pet-tail{animation:petTail .6s ease-in-out infinite alternate}@keyframes petTail{from{transform:rotate(-12deg)}to{transform:rotate(14deg)}}
  .pet-bird{animation:petBird 3s ease-in-out infinite}@keyframes petBird{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
  .pet-tear{animation:petTear 2s ease-in infinite}@keyframes petTear{0%{opacity:0;transform:translateY(0)}30%{opacity:1}100%{opacity:0;transform:translateY(8px)}}
  .pet-eat{animation:petEat .6s cubic-bezier(.3,1.6,.5,1)}@keyframes petEat{0%{transform:scale(1)}30%{transform:scale(1.12,.88)}60%{transform:scale(.95,1.08)}100%{transform:scale(1)}}
  .pet-in{animation:petIn .7s cubic-bezier(.3,1.5,.5,1)}@keyframes petIn{from{transform:scale(.6);opacity:0}}
  .gd-orb{animation:orbFloat 3s ease-in-out infinite}@keyframes orbFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
  .gd-orb-ball{display:flex;flex-direction:column;align-items:center;justify-content:center;width:58px;height:58px;border-radius:999px;font-size:20px;line-height:1;background:radial-gradient(circle at 30% 30%,#fff,#e0f2fe 45%,#7dd3fc);box-shadow:0 8px 20px -6px rgba(14,165,233,.6),inset 0 -4px 8px rgba(14,165,233,.25);cursor:pointer;transition:transform .15s}
  .gd-orb-ball b{font-size:12px;color:#0369a1;margin-top:2px}.gd-orb:hover .gd-orb-ball{transform:scale(1.12)}
  .gd-orb-ball.warn{background:radial-gradient(circle at 30% 30%,#fff,#fef3c7 45%,#fbbf24);box-shadow:0 8px 20px -6px rgba(245,158,11,.7)}.gd-orb-ball.warn b{color:#92400e}
  .gd-pulse{animation:gdPulse 1.6s ease-in-out 6}.pet-still *{animation:none!important}@media (prefers-reduced-motion:reduce){.pet-bob,.pet-slow,.pet-sway,.pet-wobble,.pet-wing,.pet-spark,.pet-tail,.pet-bird,.pet-tear,.gd-orb,.gd-cloud,.rk-crown{animation:none!important}}@keyframes gdPulse{0%,100%{box-shadow:0 0 0 0 rgba(99,102,241,.5)}50%{box-shadow:0 0 0 10px rgba(99,102,241,0)}}
  .gd-say:after{content:"";position:absolute;left:50%;bottom:-7px;margin-left:-7px;border:7px solid transparent;border-bottom:0;border-top-color:inherit;border-top-color:#fff}.dark .gd-say:after{border-top-color:#1e293b}
  .gd-cloud{width:90px;height:28px;border-radius:999px;background:#fff;opacity:.85;animation:cloud 30s linear infinite}.gd-cloud:before,.gd-cloud:after{content:"";position:absolute;background:#fff;border-radius:999px}
  .gd-cloud:before{width:40px;height:40px;left:14px;top:-18px}.gd-cloud:after{width:30px;height:30px;left:44px;top:-12px}
  @keyframes cloud{from{translate:-40px 0}to{translate:120px 0}}
  .gd-badge{min-width:18px;height:18px;padding:0 5px;border-radius:999px;background:#f43f5e;color:#fff;font-size:10px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;animation:gdPulse 1.6s 4}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
})();

// hook renderHome để cập nhật thẻ vườn
(function(){ const _rh = renderHome; renderHome = function(){ const r = _rh.apply(this, arguments); gdBadge(); return r; }; })();
uncExpire(); gdBadge();
