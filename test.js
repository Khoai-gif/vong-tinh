// Chạy: node test.js
const assert = require('node:assert');
const E = require('./engine.js');
const D = require('./data.js');
const jd = (d, m, y) => E.solarToJd(d, m, y);
const lunar = (d, m, y) => { const l = E.jdToLunar(jd(d, m, y)); return `${l.d}/${l.m}/${l.y}${l.leap ? 'N' : ''}`; };

// Mùng 1 Tết và tháng nhuận đã biết
for (const [s, y] of [[[17, 2, 2007], 2007], [[23, 1, 2012], 2012], [[25, 1, 2020], 2020], [[10, 2, 2024], 2024], [[29, 1, 2025], 2025], [[17, 2, 2026], 2026], [[6, 2, 2027], 2027]]) assert.equal(lunar(...s), `1/1/${y}`);
assert.equal(lunar(23, 5, 2020), '1/4/2020N');
assert.equal(lunar(25, 7, 2025), '1/6/2025N');
assert.equal(E.solarToJd(31, 2, 2024), null);
assert.equal(E.lunarToJd(1, 5, 2025, true), null);
// Khứ hồi âm - dương liên tục, đủ các tháng nhuận
for (let j = jd(1, 2, 1950); j < jd(1, 2, 2050); j += 13) { const l = E.jdToLunar(j); assert.equal(E.lunarToJd(l.d, l.m, l.y, l.leap), j); }

// Ngày 16/12/2026
const n = E.ngay(jd(16, 12, 2026));
assert.deepEqual([n.ngay.name, n.thang.name, n.nam.name, n.tietKhi, n.truc, n.sao, n.than, n.lucDieu, n.napAm.name, n.thu], ['Giáp Tý', 'Canh Tý', 'Bính Ngọ', 'Đại tuyết', 'Kiến', 'Cơ', 'Kim Quỹ', 'Không Vong', 'Hải Trung Kim', 3]);
assert.deepEqual(n.gio.filter(g => g.hoangDao).map(g => g.ten), ['Tý', 'Sửu', 'Mão', 'Ngọ', 'Thân', 'Dậu']);
assert.equal(n.gio[1].xuatHanh, 'Đại An');

// Nạp âm, cung phi, hợp tuổi
assert.equal(E.napAm(E.yearCC(1990)).name, 'Lộ Bàng Thổ');
assert.equal(E.napAm(E.yearCC(2000)).name, 'Bạch Lạp Kim');
assert.deepEqual([E.cungPhi(1990, true).ten, E.cungPhi(1990, false).ten, E.cungPhi(2000, true).ten], ['Khảm', 'Cấn', 'Ly']);
assert.equal(E.quanHeHanh('Mộc', 'Hỏa'), 'sinh');
assert.equal(E.quanHeHanh('Kim', 'Mộc'), 'khắc');
assert.deepEqual(E.lamNha(1990, 2026).pham, ['Kim Lâu']); // 37 tuổi mụ: 37 chia 9 dư 1
assert.deepEqual(E.lamNha(1990, 2028).pham, ['Kim Lâu', 'Hoang Ốc', 'Tam Tai']);

// Giờ 23h chuyển sang ngày hôm sau
assert.equal(E.birth(jd(1, 1, 2000), 23).ngay.name, E.dayCC(jd(2, 1, 2000)).name);

// Lá số tính tay: 1/1 âm năm Giáp Tý 1984, giờ Tý, nam. Mệnh tại Bính Dần -> Hỏa Lục Cục, Tử Vi tại Dậu
const ls = E.laSo({ jd: E.lunarToJd(1, 1, 1984), hour: 0, male: true });
assert.deepEqual([ls.menh, ls.than, ls.cuc.ten, ls.at['Tử Vi'], ls.at['Thiên Phủ'], ls.at['Lộc Tồn'], ls.at['Văn Xương'], ls.at['Hồng Loan']], [2, 2, 'Hỏa Lục Cục', 9, 7, 2, 10, 3]);
assert.equal(ls.at['Hóa Lộc'], ls.at['Liêm Trinh']);
assert.deepEqual(ls.cung.flatMap((c, i) => c.tuan ? [i] : []), [10, 11]);
assert.deepEqual(ls.cung.flatMap((c, i) => c.triet ? [i] : []), [8, 9]);
assert.deepEqual([ls.cung[2].daiVan, ls.cung[3].daiVan, ls.cung[10].tieuVan], [6, 16, 0]);

// Quét nhiều lá số: đủ 14 chính tinh, đủ 12 cung, mọi sao đều có lời giải
const STAR = new Set([...Object.keys(D.CHINH_TINH), ...Object.keys(D.PHU_TINH)]);
const phanBo = [];
for (let i = 0; i < 3000; i++) {
  const x = E.laSo({ jd: jd(1, 1, 1930) + i * 11, hour: i % 24, male: i % 2 === 0 });
  assert.equal(x.cung.reduce((s, c) => s + c.chinh.length, 0), 14);
  assert.equal(new Set(x.cung.map(c => c.ten)).size, 12);
  x.cung.forEach(c => { [...c.chinh, ...c.phu].forEach(s => assert(STAR.has(s.name), s.name)); assert(D.TRANG_SINH[c.trangSinh]); });
  const diem = E.chamDiem(x, D.PHU_TINH);
  diem.forEach(d => { assert(d.tong >= 0 && d.tong <= 100); assert.equal(d.muc.reduce((s, m) => s + m.trong, 0), 100); d.muc.forEach(m => assert(m.diem >= 0 && m.diem <= 10 && m.ly)); });
  D.VAN_DE.forEach(q => { const p = E.diemVanDe(x, diem, q.cung); assert(p >= 0 && p <= 100); phanBo.push(p); });
  const v = E.luuNien(x, x.lunar.y + 30);
  assert(v.tieuVan >= 0 && v.daiVan >= 0);
}
D.VAN_DE.forEach(q => assert(Math.abs(Object.values(q.cung).reduce((s, w) => s + w) - 1) < 1e-9, q.ten));
assert.equal(new Set(D.VAN_DE.flatMap(q => q.doc)).size, 12); // các vấn đề phủ hết 12 cung
for (const [t] of Object.entries(D.MUC)) assert(phanBo.some(p => D.mucDiem(p) === t), 'không lá số nào rơi vào mức ' + t);
E.NAP_AM.forEach(t => assert(D.NAP_AM[t], t));
E.CUNG.forEach(t => Object.entries(D.CHINH_TINH).forEach(([s, v]) => assert(v[D.CUNG[t].khoa], s + ' ' + t)));
const cx = E.canXuong(E.lunarToJd(1, 1, 1984), 0);
assert.deepEqual([cx.phan, cx.tong], [[12, 6, 5, 16], 39]);
console.log('OK');
