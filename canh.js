// Cảnh trang chủ: trời đêm, rồng, phượng, ao sen và trò câu cá. Chỉ để trang trí, không dính tới phần tính toán.
const HAN = [...'子丑寅卯辰巳午未申酉戌亥'], QUE = [0b000, 0b001, 0b010, 0b011, 0b111, 0b110, 0b101, 0b100];
function laBan() {
  const quay = (n, i, body) => `<g transform="rotate(${i * 360 / n} 200 200)">${body}</g>`;
  return `<svg class="laban" viewBox="0 0 400 400" aria-hidden="true">
    <circle cx="200" cy="200" r="194" class="dia"/><circle cx="200" cy="200" r="194" class="net"/><circle cx="200" cy="200" r="186" class="net manh"/>
    <g class="vong1">${Array.from({ length: 72 }, (_, i) => quay(72, i, `<path d="M200 14v${i % 6 ? 6 : 12}" class="net manh"/>`)).join('')}${HAN.map((h, i) => quay(12, i, `<text x="200" y="56" class="han">${h}</text><text x="200" y="74" class="viet">${E.CHI[i]}</text>`)).join('')}</g>
    <circle cx="200" cy="200" r="118" class="net"/>
    <g class="vong2">${QUE.map((q, i) => quay(8, i, [0, 1, 2].map(k => q >> k & 1 ? `<path d="M182 ${92 + k * 9}h36" class="que"/>` : `<path d="M182 ${92 + k * 9}h15m6 0h15" class="que"/>`).join(''))).join('')}</g>
    <circle cx="200" cy="200" r="76" class="net"/>
    <g class="vong3"><polygon points="200,130 260.6,235 139.4,235" class="net manh"/><path d="M200 150l12 38 38 12-38 12-12 38-12-38-38-12 38-12z" class="saogiua"/></g></svg>`;
}
// Rải n phần tử trang trí, vị trí và nhịp lệch nhau nhưng cố định
const rac = (n, cls) => Array.from({ length: n }, (_, i) => `<i class="${cls}" style="left:${(i * 37 + 9) % 98}%;--i:${i};--k:${(i * 5) % 7}"></i>`).join('');
// Rồng: mỗi đốt thân bay theo cùng một đường, đốt sau trễ hơn đốt trước nên thân tự uốn lượn
function rong() {
  const N = 64, dot = (i, body) => `<g class="dot" style="--i:${i}">${body}</g>`;
  const chan = xa => `<g class="chanrong"${xa ? ' opacity=".65"' : ''}><path fill="url(#lua)" d="M-12 6Q-30 8 -42 0Q-34 14 -24 16Q-36 20 -44 18Q-28 30 -8 24z"/><path fill="url(#than)" stroke="#e3b04b" d="M-12 2Q-20 18 -6 27L-12 37Q-10 43 -3 42L8 28Q18 16 11 2z"/><path class="vien" d="M-8 10q6 5 0 10M0 8q6 5 0 10M8 8q5 5 -1 10"/><path fill="#f3d385" d="M-12 37Q-24 38 -27 48Q-18 43 -11 43Q-17 49 -15 57Q-9 49 -4 44Q-4 51 2 56Q2 47 -1 41Q6 45 12 43Q7 37 -2 36z"/></g>`;
  const than = Array.from({ length: N }, (_, k) => {
    const i = N - k, r = i < 18 ? 12 + i * .4 : 2.5 + 16.5 * Math.pow(1 - (i - 18) / (N - 17), .8), h = r / 2.6; // vẽ từ đuôi lên đầu
    const vay = [-1, 0, 1].map(q => { const y = (q + (i % 2 ? .25 : -.25)) * h * 1.15 - r * .22; return `M3 ${(y - h * .62).toFixed(1)}Q-15 ${y.toFixed(1)} 3 ${(y + h * .62).toFixed(1)}`; }).join('');
    const gai = i % 2 ? `<path fill="url(#lua)" d="M8 ${(-r * .8).toFixed(1)}Q-2 ${(-r - 12 * r / 18).toFixed(1)} -17 ${(-r - 15 * r / 18).toFixed(1)}Q-10 ${(-r * .95).toFixed(1)} -9 ${(-r * .7).toFixed(1)}z"/>` : '';
    return dot(i + 3, `${{ 15: chan(), 18: chan(1), 38: chan(), 41: chan(1) }[i] || ''}${gai}<ellipse rx="12" ry="${r.toFixed(1)}" fill="url(#than)"/><path fill="#f5e3ae" stroke="#c98f38" stroke-width=".8" d="M8 ${(r * .5).toFixed(1)}Q-6 ${(r * .42).toFixed(1)} -11 ${(r * .42).toFixed(1)}Q-9 ${(r * .95).toFixed(1)} 2 ${(r * 1.02).toFixed(1)}Q8 ${(r * .9).toFixed(1)} 8 ${(r * .5).toFixed(1)}z"/><path class="vien" d="${vay}"/>`);
  }).join('');
  const duoi = dot(N + 4, '<g class="bomrong"><path fill="#8f2417" d="M8 0Q-14 -26 -52 -30Q-36 -18 -70 -14Q-46 -6 -84 2Q-46 6 -66 20Q-38 18 -48 32Q-14 24 8 0z"/><path fill="url(#lua)" d="M8 0Q-12 -17 -40 -20Q-28 -10 -54 -7Q-36 -2 -62 3Q-36 5 -50 14Q-26 12 -34 22Q-10 16 8 0z"/><path class="vien" d="M0 0Q-20 -10 -34 -13M0 0H-44M0 1Q-18 8 -32 13"/></g>');
  const dau = dot(0, `<g transform="scale(1.2)"><circle r="78" fill="url(#hao)"/>
    <g class="bomrong"><path fill="#8f2417" d="M2 -20Q-24 -46 -62 -44Q-44 -34 -74 -28Q-50 -22 -84 -8Q-52 -8 -78 10Q-50 6 -66 28Q-40 18 -44 38Q-18 30 2 14z"/><path fill="url(#lua)" d="M0 -17Q-20 -35 -48 -34Q-34 -25 -58 -18Q-38 -14 -66 -1Q-40 -2 -56 14Q-34 9 -44 24Q-16 18 0 10z"/><path class="vien" d="M-8 -14Q-24 -24 -36 -26M-10 -8Q-28 -14 -46 -13M-10 0Q-28 -1 -48 4M-10 6Q-22 10 -34 17"/></g>
    <g class="sungrong"><path d="M4 -22C-2 -42 -18 -54 -44 -58M-9 -43Q-10 -56 -20 -68M-24 -53Q-34 -50 -44 -44"/><path d="M14 -23C14 -42 4 -56 -14 -68M11 -42Q18 -52 18 -64"/></g>
    <path fill="#6d1812" d="M8 2L52 -1Q48 9 36 13L12 14z"/><path class="luoi" fill="#ef7a63" d="M20 10Q38 2 50 7Q58 10 62 4Q60 15 48 12Q34 11 22 14z"/>
    <path fill="url(#than)" stroke="#e3b04b" d="M-12 7C0 5 10 9 20 12C32 15 43 11 52 12C50 21 36 25 23 23C6 26 -8 21 -12 7z"/>
    <path fill="#fffbe8" d="M50 -2l-2 9-4 -8zM41 0l-2 6-3 -6zM32 1l-2 5-3 -5zM47 13l-1 -8-4 8zM37 14l-1 -5-3 5z"/>
    <path fill="url(#than)" stroke="#e3b04b" d="M-20 -14C-14 -27 4 -31 16 -25C23 -22 27 -16 35 -17C43 -22 56 -23 62 -14C66 -6 61 -1 52 -1L27 1C14 2 4 7 -6 13C-19 11 -25 0 -20 -14z"/>
    <path class="vien" d="M-14 -12q7 5 0 11M-6 -16q7 5 0 11M-7 -2q7 5 0 10M2 -10q6 5 0 10M34 -12q6 3 12 1M36 -7q6 3 12 1"/><path fill="none" stroke="#f3d385" stroke-width="2.4" d="M50 -10Q50 -18 57 -17Q62 -14 58 -10"/>
    <path fill="url(#lua)" d="M6 -18Q14 -31 34 -20Q24 -21 14 -14zM-12 4Q-26 2 -34 -8Q-32 10 -20 16Q-28 18 -32 16Q-22 28 -6 16z"/>
    <ellipse cx="19" cy="-12" rx="6.5" ry="5" fill="#fff4bf" stroke="#3a1a10"/><ellipse cx="20.5" cy="-12" rx="2" ry="4.4" fill="#8f1b10"/><circle cx="21.5" cy="-13.5" r="1" fill="#fff"/>
    <path fill="#f5e3ae" d="M4 23Q0 34 -12 40Q0 40 8 32Q6 42 -2 50Q14 44 18 24z"/>
    <g class="rau"><path d="M56 -8C76 -16 82 -34 70 -52"/><path d="M54 -3C80 -2 96 -14 92 -34"/><path d="M44 18C58 30 54 46 38 52"/></g>
    <path class="phunlua" fill="url(#phun)" d="M54 5Q84 -22 126 -18Q112 -8 150 -2Q122 4 158 18Q122 18 128 34Q88 30 54 9z"/></g>`);
  return `<g class="rong" data-linh="rong">${duoi}${than}${dau}${dot(-11, '<circle r="30" fill="url(#hao)"/><circle r="9" fill="#fff6d6" stroke="#f0c869" stroke-width="2"/><path d="M-4 -3Q0 -8 4 -3" stroke="#fff" stroke-width="2" fill="none"/>')}</g>`;
}
// Phượng bay từ phải sang trái; lật trục dọc để không bị ngửa bụng khi đường bay quay đầu
function phuong() {
  const long = (goc, L, w, mau, x = 0, y = 0) => `<g transform="translate(${x} ${y}) rotate(${goc})"><path fill="${mau}" stroke="#7d1a10" stroke-width=".7" d="M0 0C${L * .3} ${-w} ${L * .8} ${-w * 1.1} ${L} 0C${L * .8} ${w * .8} ${L * .3} ${w * .7} 0 0z"/><path d="M4 0H${L * .92}" stroke="#ffe3a0" stroke-width=".9"/></g>`;
  const canh = cls => `<g class="canhphuong ${cls}">${Array.from({ length: 12 }, (_, k) => long(-82 - k * 8.5, 128 - k * 5 - (k < 2 ? (2 - k) * 10 : 0), 9, 'url(#longdo)', 8 - k * 2.2, -8)).join('')}${Array.from({ length: 10 }, (_, k) => long(-80 - k * 9.5, 84 - k * 3.5, 8, 'url(#longcam)', 9 - k * 2, -8)).join('')}${Array.from({ length: 8 }, (_, k) => long(-78 - k * 11, 48 - k * 2, 7, 'url(#longvang)', 10 - k * 2, -8)).join('')}<path fill="#1f8a7d" stroke="#ffe3a0" d="M18 -4Q16 -26 2 -32Q-6 -24 -18 -18Q-14 -4 -4 0z"/><path class="vien" d="M10 -8q-6 -6 -12 0M4 -17q-6 -6 -11 0M-2 -7q-6 -6 -11 0"/></g>`;
  // Lông đuôi: sống lông là đường cong Bezier, tơ hai bên được sinh dọc theo sống
  const duoi = [-3, -2, -1, 0, 1, 2, 3].map((q, k) => {
    const L = 265 - Math.abs(q) * 28, P = [[-24, q], [-90, q * 10 - 16], [-L * .65, q * 24 + 22], [-L, q * 23]];
    const B = t => [0, 1].map(z => (1 - t) ** 3 * P[0][z] + 3 * (1 - t) ** 2 * t * P[1][z] + 3 * (1 - t) * t * t * P[2][z] + t ** 3 * P[3][z]);
    const to = Array.from({ length: 24 }, (_, m) => { const t = .1 + m * .036, [x, y] = B(t), w = 4 + 9 * t; return `M${x.toFixed(1)} ${y.toFixed(1)}q-6 ${(-w * .5).toFixed(1)} -13 ${(-w).toFixed(1)}M${x.toFixed(1)} ${y.toFixed(1)}q-6 ${(w * .5).toFixed(1)} -13 ${w.toFixed(1)}`; }).join('');
    return `<g class="longduoi" style="--i:${k}"><path class="toduoi" stroke="${q % 2 ? '#f2a03c' : '#dc4a27'}" d="${to}"/><path fill="none" stroke="#ffe09a" stroke-width="2" d="M${P.map(p => p.join(' ')).join(' ').replace(' ', ',').replace(/^(\S+) /, '$1C')}"/><g transform="translate(${P[3]})"><path fill="#dc4a27" d="M20 0Q8 -17 -14 -12Q-30 -7 -36 0Q-30 7 -14 12Q8 17 20 0z"/><ellipse rx="17" ry="9" cx="-5" fill="#f6cc62"/><ellipse rx="12" ry="6.4" cx="-4" fill="#1f8a7d"/><ellipse rx="6" ry="3.6" cx="-2" fill="#152d56"/><circle r="1.4" cy="-1.5" fill="#fff"/></g></g>`;
  }).join('');
  const tan = Array.from({ length: 12 }, (_, i) => `<circle class="bayphuong tan" r="${(3.6 - i * .22).toFixed(1)}" cy="${(i * 7 % 5 - 2) * 11}" style="--i:${i + 15}"/>`).join('');
  return `<g class="phuong" data-linh="phuong">${tan}<g class="bayphuong" style="--i:0"><g transform="scale(.92 -.92)"><circle r="135" fill="url(#hao)"/>${duoi}${canh('xa')}
    <path fill="none" stroke="#e3a13c" stroke-width="3" stroke-linecap="round" d="M-8 12Q-22 24 -40 22M-40 22l-9 -4M-40 22l-9 3M4 14Q-8 27 -26 28M-26 28l-9 -3M-26 28l-8 5"/>
    <path fill="url(#minh)" stroke="#8f2417" d="M-36 1C-24 -16 2 -20 20 -17C38 -15 43 -26 46 -38C49 -52 60 -57 69 -52C77 -47 75 -38 71 -33C68 -12 56 8 34 15C8 22 -18 16 -36 1z"/>
    <path class="vien" d="${[[-16, -4], [-4, -8], [-6, 4], [8, -9], [6, 3], [20, -9], [18, 3], [32, -10], [30, 2], [43, -13], [42, -2], [51, -24], [53, -12], [56, -35]].map(([x, y]) => `M${x} ${y}q-7 4 0 9`).join('')}"/>
    <path fill="#ffd98a" d="M62 -30Q56 -8 38 6Q60 0 69 -28z"/>
    <g class="maophuong"><path d="M60 -52Q48 -62 32 -62M64 -54Q56 -72 40 -80M69 -53Q70 -72 60 -88"/><circle cx="30" cy="-62" r="4"/><circle cx="38" cy="-81" r="4"/><circle cx="59" cy="-90" r="4"/></g>
    <path fill="#c22d1b" d="M66 -36Q64 -24 58 -22Q60 -32 60 -38z"/><path fill="#f6d27a" stroke="#9a5a14" d="M73 -48Q88 -46 93 -35Q84 -40 73 -39z"/>
    <path fill="#15201f" d="M61 -46Q68 -51 74 -45Q68 -43 56 -41z"/><circle cx="67" cy="-46" r="2.2" fill="#fff3c0"/><circle cx="67.6" cy="-46" r="1.1" fill="#15201f"/>${canh('gan1')}<g class="toasang"><circle r="60"/><circle r="90"/></g></g></g></g>`;
}
// Số giả ngẫu nhiên có hạt giống, để cây mọc giống nhau mỗi lần vẽ
const gieo = h => () => (h = (h * 16807) % 2147483647) / 2147483647;
const la = (x, y, goc, d, w) => { const c = Math.cos(goc), n = Math.sin(goc), q = (a, b) => `${(x + a * c - b * n).toFixed(1)} ${(y + a * n + b * c).toFixed(1)}`; return `M${q(0, 0)}Q${q(d * .45, -w)} ${q(d, 0)}Q${q(d * .45, w)} ${q(0, 0)}`; };
const gioLay = (i, body, x = 0, y = 0) => `<g transform="translate(${x} ${y})"><g class="giolay" style="--i:${i}">${body}</g></g>`;

function lieu(x, y, k) {
  const r = gieo(77), tan = [[-62, -150, 44], [-20, -178, 52], [34, -172, 48], [70, -142, 38], [4, -146, 50]];
  const ru = Array.from({ length: 34 }, (_, i) => {
    const u = i / 33 * 2 - 1, gx = u * 104, gy = -196 + 74 * u * u + r() * 34, L = 78 + r() * 74, cong = (r() - .5) * 18 + u * 10;
    let d = '';
    for (let t = .06; t < 1; t += .065) for (const b of [-1, 1]) d += la(cong * t * t, L * t, Math.PI / 2 + b * (.55 + r() * .3), 9 + r() * 4, 2);
    return gioLay(i, `<path d="M0 0Q0 ${L * .5} ${cong.toFixed(1)} ${L.toFixed(1)}" stroke="#4c8050" fill="none"/><path d="${d}" fill="${['#3f8a55', '#5ba565', '#83bd6d', '#2f7350'][i % 4]}"/>`, gx.toFixed(1), gy.toFixed(1));
  }).join('');
  // Lá rải trên tán để tán không phẳng
  const phu = ['', '', ''];
  tan.forEach(([a, b, c]) => { for (let m = 0; m < 75; m++) { const g = r() * 6.283, q = Math.sqrt(r()); phu[m % 3] += la(a + Math.cos(g) * q * c * 1.05, b + Math.sin(g) * q * c * .6, .9 + r() * 1.4, 10 + r() * 6, 2.4); } });
  return `<g transform="translate(${x} ${y}) scale(${k} ${Math.abs(k)})">${tan.map(([a, b, c]) => `<ellipse cx="${a}" cy="${b}" rx="${c}" ry="${c * .55}" fill="#1c4b3a"/>`).join('')}
    <path fill="#3a2718" d="M-26 6Q-10 -8 -11 -46Q-14 -92 -44 -138L-36 -142Q-12 -112 -4 -96Q0 -132 -10 -172L0 -174Q12 -136 9 -100Q28 -116 44 -152L52 -148Q38 -104 14 -76Q10 -30 16 -10Q22 0 34 6Q4 0 -26 6z"/><path d="M-4 0Q4 -40 -2 -84M6 -6Q8 -40 4 -70M-9 -50q5 4 4 12M5 -90Q6 -120 -2 -150" stroke="#6b4a2e" fill="none" stroke-width="1.6"/>${phu.map((d, i) => `<path class="giolay tanhoa" style="--i:${i * 3}" d="${d}" fill="${['#2f7350', '#4b9459', '#79b568'][i]}"/>`).join('')}${ru}</g>`;
}
function dao(x, y, k) {
  const r = gieo(2024), go = [], hoa = [[], [], [], [], []];
  const canh = (x0, y0, goc, dai, w, cap, nhom) => {
    const g2 = goc + (r() - .5) * .3, x1 = x0 + Math.cos(g2) * dai, y1 = y0 + Math.sin(g2) * dai;
    go.push(`<path d="M${x0.toFixed(1)} ${y0.toFixed(1)}Q${(x0 + Math.cos(goc - .35) * dai * .5).toFixed(1)} ${(y0 + Math.sin(goc - .35) * dai * .5).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}" stroke-width="${w.toFixed(1)}"/>`);
    if (cap < 3) for (let m = 0; m < 7; m++) hoa[nhom].push([x0 + (x1 - x0) * r() + (r() - .5) * 16, y0 + (y1 - y0) * r() + (r() - .5) * 16, .36 + r() * .42]);
    if (cap) for (const b of cap > 3 ? [-.62, .05, .6] : [-.5, .45]) canh(x1, y1, goc + b + (r() - .5) * .25, dai * (.68 + r() * .12), w * .62, cap - 1, cap === 4 ? Math.round((b + .62) * 1.6) : Math.min(4, nhom + (cap === 3 && b > 0 ? 2 : 0)));
  };
  canh(0, 6, -1.75, 62, 17, 4, 0);
  const bong = ([a, b, t], i) => `<g transform="translate(${a.toFixed(1)} ${b.toFixed(1)}) rotate(${i * 47 % 72}) scale(${t.toFixed(2)})"><use href="#hoadao${i % 3}"/></g>`;
  return `<defs>${['#f7b6c0', '#ee8fa3', '#fbd5d8'].map((m, i) => `<g id="hoadao${i}">${[0, 72, 144, 216, 288].map(g => `<path transform="rotate(${g})" fill="${m}" d="M0 0Q-6 -4 -4.5 -9Q-2 -11 0 -9.5Q2 -11 4.5 -9Q6 -4 0 0z"/>`).join('')}<circle r="2.2" fill="#c43c56"/><circle r="1" fill="#ffe08a"/></g>`).join('')}</defs>
    <g transform="translate(${x} ${y}) scale(${k})"><path fill="#33201a" d="M-26 10Q-12 4 -9 -10H8Q10 4 28 10z"/><g stroke="#33201a" fill="none" stroke-linecap="round">${go.join('')}</g><path d="M-3 2Q-5 -24 -9 -44M3 0Q2 -20 -3 -38" stroke="#6d4738" fill="none"/>${hoa.map((h, i) => `<g class="giolay tanhoa" style="--i:${i * 2}">${h.map(bong).join('')}</g>`).join('')}</g>`;
}
function truc(x, y, n, h) {
  const r = gieo(h * 7 + n);
  return Array.from({ length: n }, (_, i) => {
    const H = h * (.7 + r() * .4), ngh = (i - n / 2) * 5 + (r() - .5) * 12, mau = ['#3f7d4d', '#5a9457', '#2f6543'][i % 3];
    let dot = '', l = '';
    for (let t = .1; t < 1; t += .11) { const a = ngh * t * t, b = -H * t; dot += `M${(a - 3.5).toFixed(1)} ${b.toFixed(1)}h7`; if (t > .3) for (let m = 0; m < 4; m++) l += la(a, b, (r() > .5 ? .35 : Math.PI - .35) + (r() - .2) * .9, 20 + r() * 12, 3); }
    return gioLay(i * 1.5, `<path d="M0 0Q0 ${-H * .5} ${ngh.toFixed(1)} ${-H}" stroke="${mau}" stroke-width="5.5" fill="none"/><path d="${dot}" stroke="#c9dc93" stroke-width="1.5"/><path d="${l}" fill="${mau}"/><path d="${l}" fill="#a9cf7d" opacity=".25" transform="translate(1 2)"/>`, x + i * 13, y + (i % 3) * 4);
  }).join('');
}
function lau(x, y, n, h, s = 1) {
  const r = gieo(Math.round(x) + 5);
  return gioLay(x % 7, Array.from({ length: n }, (_, i) => { const a = (i - n / 2) * 4.5, H = h * (.6 + r() * .5), ng = (i - n / 2) * 4 + (r() - .5) * 20; return la(a, 0, -Math.PI / 2 + ng / H, H, 2.4); }).map((d, i) => `<path d="${d}" fill="${['#3b7a4b', '#5e9a55', '#2a5f43'][i % 3]}"/>`).join('') + (s ? Array.from({ length: 3 }, (_, i) => `<path d="M${i * 9 - 9} 0Q${i * 10 - 10} ${-h * .6} ${i * 14 - 14} ${-h - i * 7}" stroke="#7d8a4c" stroke-width="1.6" fill="none"/><rect x="${i * 14 - 16.5}" y="${-h - i * 7 - 18}" width="5" height="19" rx="2.5" fill="#7a4a26"/>`).join('') : ''), x, y);
}
const da = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path fill="#2b3a3a" d="M-40 8Q-42 -14 -20 -20Q-6 -32 12 -22Q36 -20 40 8z"/><path fill="#445654" d="M-30 -6Q-18 -22 -2 -22Q10 -24 14 -16Q-8 -14 -30 -6z"/><path fill="#4f8450" d="M-20 -19Q-6 -31 12 -21Q6 -16 -2 -19Q-10 -14 -20 -19z"/><path d="M4 -10L12 6M-18 -4L-14 6" stroke="#1a2626"/></g>`;
// Tùng và lùm cây mờ phía sau mái đình
function cayXa() {
  const tung = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k} ${Math.abs(k)})"><path d="M0 4Q-8 -34 6 -64T-4 -124M4 -60Q24 -70 40 -84M0 -42Q-22 -50 -36 -60" stroke="#1d2a22" stroke-width="7" fill="none" stroke-linecap="round"/>${[[-38, -64, 34], [42, -88, 36], [-6, -126, 38], [-26, -98, 28], [16, -66, 24]].map(([a, b, w], i) => `<g class="giolay tanhoa" style="--i:${i}"><path fill="${i % 2 ? '#245541' : '#1b4637'}" d="M${a - w} ${b + 6}Q${a - w} ${b - 8} ${a - w * .5} ${b - 9}Q${a - w * .2} ${b - 22} ${a + w * .2} ${b - 14}Q${a + w * .7} ${b - 18} ${a + w * .75} ${b - 5}Q${a + w * 1.1} ${b} ${a + w} ${b + 6}z"/><path d="M${a - w * .7} ${b - 1}q8 -7 16 0m4 -5q8 -7 16 0m2 3q7 -6 14 0" stroke="#4b8564" fill="none"/></g>`).join('')}</g>`;
  const lum = [[500, 612, 46], [545, 628, 34], [905, 628, 36], [950, 612, 50], [1010, 620, 38], [440, 622, 36]].map(([x, y, w], i) => `<path fill="${i % 2 ? '#12332c' : '#173d33'}" d="M${x - w} ${y + 40}Q${x - w * 1.2} ${y} ${x - w * .6} ${y - 4}Q${x - w * .4} ${y - w * .7} ${x} ${y - w * .6}Q${x + w * .5} ${y - w * .75} ${x + w * .65} ${y - 6}Q${x + w * 1.2} ${y} ${x + w} ${y + 40}z"/>`).join('');
  return tung(330, 618, 1) + tung(1120, 616, -1.1) + tung(232, 636, .75) + lum;
}
function cayBo() {
  const co = Array.from({ length: 26 }, (_, i) => { const trai = i < 13, t = (i % 13) / 12, x = trai ? 10 + t * 400 : 1430 - t * 400; return lau(x, 762 + t * t * 58, 5, 17, 0); }).join('');
  return `${truc(6, 770, 7, 230)}${truc(1362, 772, 6, 240)}${co}${da(330, 806, .9)}${da(52, 800, 1.2)}${da(1120, 802, .9)}${lieu(168, 800, 1.12)}${dao(1250, 800, 1.18)}${da(1392, 806, 1.1)}${da(425, 832, .5)}${da(1018, 832, .5)}
    <g class="didong">${dao(905, 790, .78)}</g>${lau(285, 842, 11, 62)}${lau(402, 838, 8, 44)}${lau(1048, 838, 8, 44)}${lau(1165, 844, 11, 60)}${lau(30, 856, 12, 70)}${lau(1415, 856, 12, 72)}`;
}
// Ông câu trên thuyền nan; dây, phao và cá cắn câu do cauCa() điều khiển
function ongCau() {
  return `<ellipse cx="655" cy="872" rx="118" ry="10" fill="#061a1c" opacity=".45"/><g transform="translate(650 858) scale(1.2)"><g class="thuyen">
    <g transform="translate(-66 -12)"><path d="M0 4V-52Q0 -58 8 -58" stroke="#3d2614" stroke-width="3" fill="none"/><circle cx="9" cy="-42" r="26" fill="url(#hao)"/><rect x="3" y="-54" width="13" height="20" rx="5" fill="#f0903a" stroke="#7b2c14"/><path d="M6 -54v20M13 -54v20" stroke="#b5521d"/></g>
    <path fill="#2d1c10" d="M-92 -20Q-60 -8 0 -8T98 -24L88 -14Q50 -2 0 -2T-84 -10z"/>
    <path fill="#33414a" d="M-24 -8Q-24 -24 -2 -25L24 -24Q37 -18 30 -8z"/><path fill="#27333b" d="M-6 -8Q6 -22 28 -17Q36 -11 28 -7z"/><path fill="#d8a77c" d="M26 -11q10 -2 13 3 -4 4 -15 2z"/>
    <path fill="#7d4a2a" stroke="#4e2b16" d="M-24 -12Q-29 -44 -14 -57Q0 -65 11 -56Q18 -40 14 -14Q-6 -8 -24 -12z"/><path d="M-12 -52Q-8 -34 -12 -14M2 -56Q6 -38 3 -13M-22 -30Q-18 -26 -16 -18" stroke="#5c341c" fill="none"/><path fill="#b4361f" d="M-25 -22Q-4 -16 15 -23L14 -17Q-4 -11 -25 -16z"/><path d="M-4 -58L4 -44L11 -57" stroke="#e9dcc0" stroke-width="2" fill="none"/>
    <path fill="#d8a77c" d="M-5 -60L-6 -74Q4 -82 12 -74L14 -68L16 -66L13 -64Q13 -58 6 -57z"/><path fill="#eee9dc" d="M3 -62Q10 -64 13 -63Q18 -50 13 -40Q6 -46 3 -62zM-6 -76Q-11 -66 -7 -60L-3 -66z"/><path d="M8 -71q3 -2 5 0M8 -68.5q2 1 4 0" stroke="#3c2213" fill="none"/>
    <path fill="url(#non)" stroke="#8c642a" d="M-27 -70Q-8 -82 4 -97Q16 -82 33 -68Q4 -60 -27 -70z"/><path d="M4 -97L-14 -68M4 -97L-2 -65M4 -97L10 -65M4 -97L22 -67M-14 -78Q4 -72 21 -78M-6 -86Q4 -82 13 -86" stroke="#a87c36" stroke-width=".8" fill="none"/><path d="M-4 -67Q-2 -52 8 -56" stroke="#b4361f" fill="none"/>
    <g class="cancau"><path d="M8 -22Q50 -54 108 -112" stroke="#6b4a22" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M8 -22Q50 -54 108 -112" stroke="#d3a955" stroke-width="1.2" stroke-dasharray="9 4" fill="none"/><circle id="ngon" cx="108" cy="-112" r="1"/><path fill="#8a5433" stroke="#4e2b16" d="M-10 -54Q-2 -34 18 -29L24 -38Q12 -42 6 -56Q-2 -62 -10 -54z"/><circle cx="24" cy="-34" r="5" fill="#d8a77c"/></g>
    <path fill="#8a5a2c" stroke="#3d2614" d="M-94 -22Q-84 14 -30 15H36Q86 12 102 -27Q62 -7 2 -7T-94 -22z"/><path d="M-86 -8Q-40 3 2 3T92 -12M-74 3Q-36 10 4 10T80 1" stroke="#5f3b1a" fill="none"/><path d="M-60 -10v20M-30 -7v21M0 -6v20M30 -7v21M60 -11v21" stroke="#6d4620"/>
    <g id="gio"><path fill="#b98b40" stroke="#5f3b1a" d="M-50 -24Q-54 -4 -44 -3H-32Q-24 -4 -28 -24z"/><path d="M-50 -18H-27M-51 -12H-27M-45 -24V-4M-38 -24V-4M-32 -24V-4" stroke="#7c5722"/><ellipse cx="-39" cy="-24" rx="11" ry="3.5" fill="#3d2614"/></g></g></g>
    <g class="daycau"><path id="day" fill="none" stroke="#e9f3ea" stroke-width="1.3"/><g id="moi"><path fill="#123d3e" opacity=".8" d="M24 0Q17 -9 0 -8T-18 0L-34 -9Q-29 0 -34 9L-18 0Q-10 8 0 8T24 0z"/></g><g id="phao"><ellipse class="gon" rx="30" ry="8"/><path d="M-5 0a5 6 0 0 1 10 0z" fill="#e23e22"/><path d="M-5 0a5 5 0 0 0 10 0z" fill="#fff"/><path d="M0 -6v-7" stroke="#ffd36b" stroke-width="2"/></g><g id="cacau" visibility="hidden"><path id="mauca" d="M26 0Q16 -11 0 -9T-20 -1L-38 -12Q-33 0 -38 12L-20 2Q-8 11 4 9T26 0z"/><circle cx="17" cy="-3" r="1.8" fill="#14201f"/><path d="M-8 -5q5 5 0 10M0 -6q5 6 0 12M8 -6q4 6 0 11" stroke="#fff8" fill="none"/></g></g>`;
}
const HUD = `<div class="hudcau"><button type="button" id="nutcau">Thả câu</button><p id="loicau" role="status">Chạm mặt ao để thả câu. Thử chạm cả rồng và phượng nữa.</p><b>Giỏ cá: <span id="socau">0</span></b></div>`;
const CA_CAU = [['cá chép đỏ', '#e8552f', 'Tin vui đang bơi về phía bạn.'], ['cá chép vàng', '#eeb23e', 'Lộc đến, nhớ để dành một phần.'], ['cá bạc', '#dfe8ea', 'Việc rối hôm nay sẽ lắng như nước ao.'], ['cá trắm xanh', '#4d9b86', 'Kiên nhẫn thêm chút là tới.'], ['cá hồng', '#ec8f9c', 'Có người đang nhớ bạn.']];

// Trò câu cá: nghỉ -> tung -> đợi -> cắn -> kéo -> nghỉ. Thời gian tính trong vòng vẽ nên rời trang là dừng.
function cauCa(canh) {
  const svg = $('.dem', canh), el = id => $('#' + id, canh), nut = el('nutcau'), can = $('.cancau', canh);
  let tt = 'nghi', moc = performance.now(), dich = [800, 900], cho = 0, ca = null, so = 0, tu = [0, 0], huong = 1;
  const diem = e => { const k = e.getBoundingClientRect(); return doi(k.x + k.width / 2, k.y + k.height / 2); };
  const doi = (x, y) => { const p = new DOMPoint(x, y).matrixTransform(svg.getScreenCTM().inverse()); return [p.x, p.y]; };
  const dat = (id, x, y, them = '') => el(id).setAttribute('transform', `translate(${x} ${y}) ${them}`);
  const noi = t => { el('loicau').textContent = t; };
  const sang = (moi, loi, chu) => { tt = moi; moc = performance.now(); if (loi) noi(loi); if (chu) nut.textContent = chu; };
  const vung = () => { const a = doi(0, 0)[0], b = doi(innerWidth, 0)[0]; return [Math.max(a + 20, 30), Math.min(b - 20, 1410)]; };
  const vung2 = x => { const [a, b] = vung(); return Math.min(b, Math.max(a, x)); };

  function bam(x, y) {
    if (tt === 'nghi') {
      const [, b] = vung();
      dich = x === undefined ? [vung2(Math.min(790, b) + Math.random() * 70), 885 + Math.random() * 45] : [vung2(x), Math.min(945, Math.max(850, y))];
      tu = diem(el('ngon')); huong = dich[0] > 720 ? -1 : 1;
      cho = 2000 + Math.random() * 3000;
      can.classList.remove('vung'); void can.getBoundingClientRect(); can.classList.add('vung');
      sang('tung', 'Dây câu bay ra...', 'Giật cần');
    } else if (tt === 'doi') sang('kehut', 'Giật sớm quá, cá chưa cắn.', 'Thả câu');
    else if (tt === 'can') {
      ca = CA_CAU[Math.floor(Math.random() * CA_CAU.length)];
      el('mauca').setAttribute('fill', ca[1]);
      can.classList.remove('vung'); void can.getBoundingClientRect(); can.classList.add('vung');
      sang('keo', 'Được rồi, kéo lên!');
    }
  }
  function ve(gio) {
    if (!canh.isConnected) return;
    requestAnimationFrame(ve);
    if (canh.classList.contains('nghi') && tt === 'nghi') return;
    const t = gio - moc, [nx, ny] = diem(el('ngon'));
    let [x, y] = [nx + 2, ny + 46], moi = 0, vong = 6;
    if (tt === 'tung') {
      const k = Math.min(1, Math.max(0, t / 700));
      x = tu[0] + (dich[0] - tu[0]) * k; y = tu[1] + (dich[1] - tu[1]) * k - 110 * Math.sin(Math.PI * k); vong = 30;
      if (k === 1) sang('doi', 'Suỵt, chờ cá tới...');
    } else if (tt === 'doi') {
      [x, y] = dich; y += Math.sin(gio / 420) * 1.6; vong = 34;
      const k = Math.min(1, Math.max(0, t / cho)); moi = k; // bóng cá tiến lại gần phao
      dat('moi', x + huong * 190 * (1 - k) + huong * 26, y + 14 + Math.sin(gio / 260) * 5 * (1 - k), `scale(${-huong} 1)`);
      if (k === 1) sang('can', 'Cá cắn câu! Giật cần mau!');
    } else if (tt === 'can') {
      [x, y] = dich; y += 5 + Math.sin(gio / 45) * 4; moi = 1; vong = 4;
      dat('moi', x + huong * 26, y + 10, `scale(${-huong} 1)`);
      if (t > 2500) sang('kehut', 'Cá ăn mất mồi rồi. Thử lại nhé.', 'Thả câu');
    } else if (tt === 'keo') {
      const k = Math.min(1, Math.max(0, t / 1100)), [gx, gy] = diem(el('gio'));
      x = dich[0] + (gx - dich[0]) * k; y = dich[1] + (gy - 18 - dich[1]) * k - 190 * Math.sin(Math.PI * k);
      dat('cacau', x, y + 16, `rotate(${-80 + Math.sin(gio / 60) * 22})`);
      if (k === 1) { so++; el('socau').textContent = so; sang('nghi', `Bạn câu được ${ca[0]}. ${ca[2]}`, 'Thả câu'); }
    } else if (tt === 'kehut' && t > 500) tt = 'nghi';
    dat('phao', x, y);
    el('phao').classList.toggle('noi', tt === 'doi' || tt === 'can');
    el('moi').setAttribute('opacity', moi);
    el('cacau').setAttribute('visibility', tt === 'keo' ? 'visible' : 'hidden');
    el('day').setAttribute('d', `M${nx} ${ny}Q${(nx + x) / 2} ${(ny + y) / 2 + vong} ${x} ${y - 8}`);
  }
  nut.onclick = () => bam();
  canh.addEventListener('click', e => {
    if (e.target.closest('form, button, a')) return;
    const linh = e.target.closest('[data-linh]');
    if (linh) {
      linh.classList.remove('linh'); void linh.getBoundingClientRect(); linh.classList.add('linh');
      noi(linh.dataset.linh === 'rong' ? 'Rồng phun lửa! Chí lớn gặp thời.' : 'Phượng tỏa hào quang! Điềm lành đang tới.');
      return;
    }
    const [x, y] = doi(e.clientX, e.clientY);
    if (y > 690) bam(x, y);
  });
  requestAnimationFrame(ve);
}
// Ao: bóng trăng, cầu son cùng bóng nước, sen, cá chép bơi vòng
const CA = [[720, 905, 150, 26, 17, '#e8552f', '#fff3e0', 1.1], [640, 875, 90, 16, 13, '#f6ead2', '#d9432a', .8], [400, 910, 190, 24, 21, '#e9a13b', '#fff3e0', 1], [1050, 905, 200, 28, 23, '#d9432a', '#f6ead2', 1.15], [1120, 880, 120, 14, 15, '#f6ead2', '#e9a13b', .8], [300, 885, 120, 14, 14, '#d9432a', '#f6ead2', .75], [790, 930, 170, 14, 19, '#e9a13b', '#d9432a', .95]];
function aoSen() {
  const ca = CA.map(([x, y, rx, ry, t, mau, dom, to], i) => `<g class="ca" style="offset-path:path('M${x - rx} ${y}a${rx} ${ry} 0 1 ${i % 2} ${2 * rx} 0a${rx} ${ry} 0 1 ${i % 2} ${-2 * rx} 0');--t:${t}s;--d:${-i * 3.7}s"><g transform="scale(${to})"><path class="duoica" fill="${mau}" d="M-14 0Q-26 -3 -38 -11 -33 0 -38 11 -26 3 -14 0z"/><path fill="${mau}" opacity=".75" d="M6 -6Q0 -17 -9 -16L-3 -5zM6 6Q0 17 -9 16L-3 5z"/><path fill="${mau}" d="M24 0Q17 -9 2 -8.5 -10 -7 -18 0 -10 7 2 8.5 17 9 24 0z"/><path fill="${dom}" d="M12 -6Q4 -9 -2 -5 2 1 10 -1zM-6 5Q-12 2 -10 -3 -4 -2 -1 3z"/><circle cx="17" cy="-4" r="1.3"/><circle cx="17" cy="4" r="1.3"/></g></g>`).join('');
  const sen = [[470, 862, 1], [905, 862, .9], [235, 852, 1.1], [1225, 858, 1.15], [1330, 930, 1.3], [95, 925, 1.3], [520, 938, 1.1]].map(([x, y, k], i) => `<g transform="translate(${x} ${y}) scale(${k})"><g class="sen" style="--i:${i}"><ellipse rx="34" ry="10" cx="-22" cy="5" fill="#2c6b50"/><ellipse rx="27" ry="8" cx="24" cy="8" fill="#235844"/><path d="M-22 5l30 3M-22 5l-24 4M-22 5l6 -9" stroke="#4b9071" fill="none"/>${i % 3 === 2 ? '' : '<path fill="#d9788a" d="M0 4Q-24 0 -26 -13 -12 -13 0 4 12 -13 26 -13 24 0 0 4z"/><path fill="#efa5ae" d="M0 4Q-17 -8 -13 -24 -3 -17 0 4 3 -17 13 -24 17 -8 0 4z"/><path fill="#f9d3d4" d="M0 4Q-9 -13 0 -29 9 -13 0 4z"/>'}</g></g>`).join('');
  const nhip = Array.from({ length: 15 }, (_, i) => { const x = 450 + i * 38.6, u = (x - 720) / 270, y = 722 + 72 * u * u; return `<path d="M${x.toFixed(0)} ${y.toFixed(0)}v-30"/>`; }).join('');
  return `<rect y="686" width="1440" height="274" fill="url(#nuoc)"/>
    <g class="bongtrang">${[0, 1, 2, 3, 4, 5, 6].map(i => `<ellipse cx="690" cy="${704 + i * 22}" rx="${46 - Math.abs(i - 2) * 6}" ry="4" style="--i:${i}"/>`).join('')}</g>
    <g class="songnuoc">${Array.from({ length: 22 }, (_, i) => `<path d="M${(i * 263) % 1400} ${702 + (i * 47) % 245}q18 -5 36 0t36 0" style="--i:${i % 6}"/>`).join('')}</g>
    <use href="#cau" class="bongcau" transform="matrix(1 0 0 -.5 0 1245)"/>
    <path fill="#0b1f1c" d="M0 742Q170 735 300 768T462 830Q330 850 180 838T0 850zM1440 738Q1270 738 1130 770T978 830Q1110 850 1270 838T1440 846z"/>
    <g id="cau"><path fill="#6f1d14" d="M440 806Q580 722 720 722T1000 806L1000 830H950Q935 772 880 776T822 830H792Q780 762 720 762T648 830H618Q605 772 560 776T490 830H440z"/><path fill="#b4361f" d="M436 800Q580 712 720 712T1004 800V812Q860 726 720 726T436 812z"/><g stroke="#c9452a" stroke-width="5">${nhip}</g><path d="M446 764Q590 690 720 690T994 764" stroke="#dfae4c" stroke-width="5" fill="none"/></g>
    ${[[462, 752], [978, 752]].map(([x, y], i) => `<g class="longden" style="--i:${i}" transform="translate(${x} ${y})"><g class="dua"><circle cy="16" r="34" fill="url(#hao)"/><path d="M0 -16v20" stroke="#dfae4c" stroke-width="2"/><rect x="-9" y="4" width="18" height="24" rx="7" fill="#e8742f"/><path d="M0 28v10" stroke="#dfae4c" stroke-width="2"/></g></g>`).join('')}
    ${cayBo()}
    ${[[700, 900], [360, 868], [1080, 925]].map(([x, y], i) => `<g transform="translate(${x} ${y})"><ellipse class="gon" rx="60" ry="13" style="--i:${i}"/><ellipse class="gon" rx="60" ry="13" style="--i:${i + .35}"/></g>`).join('')}
    ${ca}${sen}${ongCau()}<g class="canhay"><g transform="scale(1.1)"><path fill="#e8552f" d="M26 0Q16 -11 0 -9T-20 -1L-38 -12Q-33 0 -38 12L-20 2Q-8 11 4 9T26 0z"/><path fill="#fff3e0" d="M10 -7Q0 -8 -6 -5 0 2 8 0z"/><circle cx="17" cy="-3" r="1.6"/></g></g>`;
}
// Cảnh đêm cổ: trăng, sao, núi, mái đình, mây. Vị trí sao cố định để không nhảy khi vẽ lại.
function canhDem() {
  const sao = [0, 1, 2, 3, 4].map(g => `<g>${Array.from({ length: 16 }, (_, k) => { const i = k * 5 + g; return `<circle cx="${(i * 197) % 1440}" cy="${(i * 83) % 330}" r="${i % 7 ? 1.1 : 2}"/>`; }).join('')}</g>`).join('');
  const dau = [[860, 92], [915, 70], [968, 88], [1020, 104], [1034, 158], [1104, 168], [1122, 112]];
  return `<svg class="dem" viewBox="0 0 1440 960" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs><radialGradient id="hao"><stop offset="0" stop-color="#f3dda0" stop-opacity=".55"/><stop offset="1" stop-color="#f3dda0" stop-opacity="0"/></radialGradient><linearGradient id="than" x2="0" y2="1"><stop offset="0" stop-color="#0f4d47"/><stop offset="0.4" stop-color="#23877a"/><stop offset="1" stop-color="#6cc3a0"/></linearGradient><linearGradient id="lua"><stop offset="0" stop-color="#b32a17"/><stop offset="1" stop-color="#f7a23a"/></linearGradient><linearGradient id="phun"><stop offset="0" stop-color="#fff3b8"/><stop offset="0.4" stop-color="#f9a531"/><stop offset="1" stop-color="#d63d1b"/></linearGradient><linearGradient id="longdo"><stop offset="0" stop-color="#a82414"/><stop offset="0.75" stop-color="#dd4a26"/><stop offset="1" stop-color="#f9c355"/></linearGradient><linearGradient id="longcam"><stop offset="0" stop-color="#d9501f"/><stop offset="1" stop-color="#f8b648"/></linearGradient><linearGradient id="longvang"><stop offset="0" stop-color="#f09a33"/><stop offset="1" stop-color="#ffe391"/></linearGradient><linearGradient id="minh" x2="0" y2="1"><stop offset="0" stop-color="#f2913a"/><stop offset="0.5" stop-color="#d8432a"/><stop offset="1" stop-color="#a82414"/></linearGradient><linearGradient id="non" x2="0" y2="1"><stop offset="0" stop-color="#f4dfa2"/><stop offset="1" stop-color="#b98b40"/></linearGradient><linearGradient id="nuoc" x2="0" y2="1"><stop stop-color="#2d6a66"/><stop offset=".35" stop-color="#17474a"/><stop offset="1" stop-color="#0a2429"/></linearGradient></defs>
    <g class="saotroi">${sao}</g>
    <g class="bacdau"><path pathLength="1" d="M${dau.map(x => x.join(' ')).join('L')}L1020 104"/>${dau.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2"/>`).join('')}</g>
    <path class="saobang" d="M0 0l120 -44"/><path class="saobang hai2" d="M0 0l90 -33"/><g class="trang"><circle cx="690" cy="150" r="150" fill="url(#hao)"/><circle cx="690" cy="150" r="46" fill="#f1dfae"/></g>
    <path fill="#1b3a38" d="M0 520Q120 400 230 470T450 400 660 490 880 390 1090 480 1290 400 1440 470V700H0z"/>
    <g class="may"><path d="M90 455q20-30 55-18 18-32 58-14 30-16 48 12 40-4 46 20H70q2-4 20 0zM900 430q24-32 60-16 22-30 60-8 34-10 44 24H880q4-4 20 0z"/></g>
    <g class="may nguoc"><path d="M380 300q26-34 66-18 24-34 70-10 36-12 50 26H356q4-6 24 2zM1180 270q20-26 50-14 20-24 52-6 30-8 38 18h-156q4-4 16 2z"/></g>
    <g class="hac">${[[0, 0], [-46, 22], [-50, -20], [-96, 40]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M-20 -7Q-9 -12 0 0 9 -12 20 -7 9 -5 0 5-9-5-20-7z"/></g>`).join('')}</g>
    ${rong()}${phuong()}
    <path fill="#122a2a" d="M0 590Q180 500 360 575T720 560 1060 585 1440 540V700H0z"/>
    ${cayXa()}
    <g fill="#081716"><path d="M560 596q50-4 74-40 56-12 116-12t116 12q24 36 74 40l-6 10H566zM612 552q42-6 58-34 40-8 80-8t80 8q16 28 58 34l-6 8H618zM640 604h16v62h-16zM706 604h14v62h-14zM780 604h14v62h-14zM844 604h16v62h-16zM600 664h300v10H600z"/><path d="M0 660Q300 630 720 668T1440 640V700H0z"/></g>
    <rect x="722" y="612" width="56" height="50" class="den"/><path class="sang" d="M722 662h56l70 38H652z"/>
    <g class="suong"><ellipse cx="300" cy="640" rx="420" ry="26"/><ellipse cx="1080" cy="610" rx="460" ry="22"/></g>${aoSen()}</svg>
    <div class="bay" aria-hidden="true">${rac(7, 'hoadang')}${rac(12, 'canhhoa')}${rac(10, 'domdom')}</div>`;
}
