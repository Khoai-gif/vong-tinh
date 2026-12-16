const E = Engine, D = Data;
const $ = (s, r = document) => r.querySelector(s);
const main = $('main');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const THU = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
const now = new Date(), todayJd = E.jdFromDate(now.getDate(), now.getMonth() + 1, now.getFullYear()), namNay = E.jdToLunar(todayJd).y;
const dmy = ({ d, m, y }) => `${d}/${m}/${y}`;
const amLich = l => `${l.d}/${l.m}${l.leap ? ' nhuận' : ''}/${l.y}`;
const tag = (text, tot) => `<span class="tag ${tot === true ? 'tot' : tot === false ? 'xau' : ''}">${text}</span>`;

// ---------- Biểu mẫu ----------
const num = (name, label, min, max, value = '', cls = '') => `<label class="${cls}">${label}<input type="number" inputmode="numeric" name="${name}" min="${min}" max="${max}" value="${value}" required></label>`;
const birthForm = nut => `<form class="card">
  <label class="w6">Họ tên<input name="ten" maxlength="60" autocomplete="off" placeholder="Có thể bỏ trống"></label>
  <label class="w3">Giới tính<select name="nam"><option value="1">Nam</option><option value="">Nữ</option></select></label>
  <label class="w3">Loại lịch<select name="am"><option value="">Dương lịch</option><option value="1">Âm lịch</option></select></label>
  ${num('d', 'Ngày', 1, 31, '', 'd3')}${num('m', 'Tháng', 1, 12, '', 'd3')}${num('y', 'Năm', 1900, 2100, '', 'd3')}
  <label class="w3">Giờ sinh<input type="time" name="gio" required></label>
  <label class="w3" hidden>Tháng nhuận<select name="nhuan"><option value="">Không</option><option value="1">Có</option></select></label>
  <p class="loi w6" role="alert"></p>
  <button class="w6">${nut}</button></form>`;

function readBirth(f) {
  const v = Object.fromEntries(new FormData(f)), [d, m, y] = [+v.d, +v.m, +v.y];
  const jd = v.am ? E.lunarToJd(d, m, y, !!v.nhuan) : E.solarToJd(d, m, y);
  if (jd === null) throw Error(v.am ? `Không có ngày ${d} tháng ${m}${v.nhuan ? ' nhuận' : ''} năm ${y} âm lịch.` : `Không có ngày ${d}/${m}/${y}. Hãy kiểm tra lại.`);
  return { ten: v.ten.trim() || 'Đương số', jd, gio: v.gio, hour: +v.gio.slice(0, 2), male: !!v.nam };
}
// Gắn xử lý gửi biểu mẫu; lỗi hiện ngay trong biểu mẫu
function onSubmit(run) {
  const f = $('form', main), out = $('#kq', main);
  f.am?.addEventListener('change', () => { f.nhuan.parentElement.hidden = !f.am.value; if (!f.am.value) f.nhuan.value = ''; });
  f.addEventListener('submit', e => {
    e.preventDefault();
    const loi = $('.loi', f);
    loi.textContent = '';
    try { run(f, out); out?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); } catch (err) { out?.replaceChildren(); loi.textContent = err.message; }
  });
}

// ---------- Trang chủ ----------
const link = (href, ten, moTa) => `<a class="card" href="#/${href}"><h3>${ten}</h3><p>${moTa}</p></a>`;
function home() {
  const n = E.ngay(todayJd);
  main.innerHTML = `<section class="canh">${canhDem()}<div class="wrap hero"><div><h1 class="muc">${'Ngửa xem sao, cúi xét mình'.split(' ').map((w, i) => `<span style="--i:${i}">${w}</span>`).join(' ')}</h1>
    <p>Nhập giờ, ngày, tháng, năm sinh để có lá số 12 cung, điểm từng phương diện và vận hạn từng năm.</p>${laBan()}</div>${birthForm('Lập lá số')}</div>${HUD}</section>
    <h2>Hôm nay</h2><a class="card" style="display:block" href="#/lich"><h3>${THU[n.thu]}, ${dmy(n.solar)}</h3><p>Âm lịch ${amLich(n.lunar)}, ngày ${n.ngay.name}. ${tag(n.hoangDao ? 'Hoàng đạo' : 'Hắc đạo', n.hoangDao)}</p></a>
    <h2>Xem tuổi</h2><div class="grid">${link('vo-chong', 'Tuổi vợ chồng', 'So hai tuổi theo năm tiêu chí')}${link('sinh-con', 'Tuổi sinh con', 'Năm sinh hợp cả bố và mẹ')}${link('lam-nha', 'Tuổi làm nhà', 'Kim Lâu, Hoang Ốc, Tam Tai')}${link('can-xuong', 'Cân xương tính số', 'Tổng lượng chỉ theo ngày giờ sinh')}</div>
    <h2>Chọn ngày theo việc</h2><div class="grid">${Object.entries(D.VIEC).map(([k, v]) => link('xem-ngay/' + k, v.ten, v.moTa)).join('')}</div>`;
  const canh = $('.canh');
  new IntersectionObserver(([e]) => canh.classList.toggle('nghi', !e.isIntersecting)).observe(canh); // khuất màn hình thì dừng vẽ
  cauCa(canh);
  canh.onpointermove = e => { canh.style.setProperty('--mx', e.clientX / innerWidth - .5); canh.style.setProperty('--my', e.clientY / innerHeight - .5); };
  const f = $('form');
  onSubmit(() => { pending = readBirth(f); location.hash = '#/la-so'; });
}

// ---------- Lá số ----------
let pending = null;
const O = { 5: '1/1', 6: '1/2', 7: '1/3', 8: '1/4', 4: '2/1', 9: '2/4', 3: '3/1', 10: '3/4', 2: '4/1', 1: '4/2', 0: '4/3', 11: '4/4' };
const saoSpan = s => `<span class="${D.PHU_TINH[s.name].hanh}">${s.name}</span>`;

function veCung(ls, v, i) {
  const c = ls.cung[i], tot = c.phu.filter(s => D.PHU_TINH[s.name].sac === 'c'), xau = c.phu.filter(s => D.PHU_TINH[s.name].sac !== 'c');
  const luu = Object.entries(v.sao).filter(([, p]) => p === i).map(([n]) => n);
  return `<div class="cung ${i === ls.menh ? 'menh' : ''}" data-i="${i}" style="grid-area:${O[i]};--t:${E.mod(i - ls.menh)}">
    <header><span>${E.CAN[c.can]} ${E.CHI[i]}</span><span title="Tuổi bắt đầu đại vận">${c.daiVan}</span></header>
    <button type="button" data-cung="${i}">${c.ten}${c.than ? ' (Thân)' : ''}</button>
    <div class="chinh">${c.chinh.map(s => `<span class="${D.CHINH_TINH[s.name].hanh}">${s.name} (${s.sang})</span>`).join('')}</div>
    <div class="phutinh"><div>${tot.map(saoSpan).join('')}</div><div>${xau.map(saoSpan).join('')}</div></div>
    <div class="luu">${luu.join(', ')}</div>
    <div class="chan"><span title="Năm có tiểu vận tại cung">${E.CHI[c.tieuVan]}</span>${c.tuan || c.triet ? `<span class="tt">${[c.tuan && 'Tuần', c.triet && 'Triệt'].filter(Boolean).join(' ')}</span>` : ''}<span>${c.trangSinh}</span><span title="Nguyệt vận">Th.${v.thang.indexOf(i) + 1}</span></div></div>`;
}

const the = d => { const [chu, tot] = D.MUC[D.mucDiem(d)]; return tag(`${d} điểm, ${chu.toLowerCase()}`, tot); };
const dau = d => `<div class="dong ${D.mucDiem(d)}" style="--p:${d}"><span>${d}</span></div>`;
const thanh = m => `<li><div><b>${m.ten}</b><span>${m.diem.toLocaleString('vi')}/10</span></div><i class="vach" style="--p:${m.diem / 10}"></i><small>${m.ly}</small></li>`;
// Lời luận chính tinh của một cung; cung trống thì mượn sao cung đối diện
function loiSao(ls, c) {
  const doi = ls.cung[E.mod(c.chi + 6)], muon = !c.chinh.length;
  return (muon ? `<p>Cung ${c.ten} không có chính tinh nên mượn sao cung ${doi.ten} đối diện, ảnh hưởng nhẹ và linh động hơn.</p>` : '')
    + (muon ? doi : c).chinh.map(s => `<p><strong>${s.name}, ${D.SANG[s.sang].toLowerCase()}.</strong> ${D.CHINH_TINH[s.name][D.CUNG[c.ten].khoa]}${s.sang === 'H' ? ' Sao ở thế hãm, mặt yếu dễ lộ hơn.' : 'MV'.includes(s.sang) ? ' Sao ở thế sáng, mặt mạnh dễ phát huy.' : ''}</p>`).join('');
}
const cungTen = (ls, ten) => ls.cung[E.mod(ls.menh + E.CUNG.indexOf(ten))];

function luanVanDe(ls, q, i) {
  const diem = E.diemVanDe(ls, ls.diem, q.cung), doc = q.doc.map(t => cungTen(ls, t)), muc = D.mucDiem(diem);
  const van = [...doc].sort((a, b) => a.daiVan - b.daiVan).map(c => `${c.daiVan}–${c.daiVan + 9} tuổi (${ls.lunar.y + c.daiVan - 1}–${ls.lunar.y + c.daiVan + 8})`).join('; ');
  return `<article class="card vande" id="vd-${i}"><div class="dau"><div><h3>${q.ten}</h3></div><div class="an ${muc}">${D.MUC[muc][0]}</div>${dau(diem)}</div>
    <div class="vd"><div>${doc.map(c => (doc.length > 1 ? `<h4>Cung ${c.ten}</h4>` : '') + loiSao(ls, c)).join('')}
      <p class="khuyen"><strong>Lời khuyên.</strong> ${q[muc]}</p><p class="mo">Đại vận đi qua cung này, khi chuyện trên nổi bật nhất: ${van}.</p>
      <p class="mo">Điểm gộp từ: ${Object.entries(q.cung).map(([t, w]) => `${t === 'Thân' ? `Thân (cư ${ls.cung[ls.than].ten})` : t} ${Math.round(w * 100)}%`).join(', ')}.</p></div>
      <div>${doc.map(c => `<h4>Cung ${c.ten}: ${ls.diem[c.chi].tong} điểm</h4><ul class="tieuchi">${ls.diem[c.chi].muc.map(thanh).join('')}</ul>`).join('')}</div></div></article>`;
}

function luanCung(ls, c) {
  return `<article class="card luan" id="cung-${c.chi}"><div class="dau"><h3>${c.ten} tại ${E.CHI[c.chi]}</h3>${the(ls.diem[c.chi].tong)}</div>
    <p class="mo">${D.CUNG[c.ten].mo}</p>
    ${c.tuan ? '<p><strong>Tuần:</strong> kết quả thường đến chậm, điều xấu cũng giảm bớt.</p>' : ''}${c.triet ? '<p><strong>Triệt:</strong> nửa đầu đời hay bị ngắt quãng, về sau nhẹ dần.</p>' : ''}
    <p><strong>${c.trangSinh}:</strong> ${D.TRANG_SINH[c.trangSinh]}.</p>
    <ul class="saophu">${[...c.chinh.map(s => [s.name, D.CHINH_TINH[s.name].hanh, D.CHINH_TINH[s.name].tom]), ...c.phu.map(s => [s.name, D.PHU_TINH[s.name].hanh, D.PHU_TINH[s.name].nghia])].map(([n, h, x]) => `<li><strong class="${h}">${n}:</strong> ${x}</li>`).join('')}</ul></article>`;
}

function luanNam(ls, v) {
  const ten = i => i < 0 ? 'chưa vào đại vận đầu' : `${ls.cung[i].ten} (${E.CHI[i]})`;
  const tv = ls.cung[v.tieuVan], tac = p => Object.entries(v.sao).filter(([, x]) => x === p).map(([n]) => n).join(', ');
  return `<div class="card"><p><strong>Năm ${v.ten} ${v.year}, ${v.tuoi} tuổi mụ.</strong> Đại vận: ${ten(v.daiVan)}. Tiểu vận: ${ten(v.tieuVan)} ${the(ls.diem[v.tieuVan].tong)}</p>
    <p>Trọng tâm năm rơi vào chuyện ${D.CUNG[tv.ten].tom.toLowerCase()}. ${D.CUNG[tv.ten].mo}</p>
    ${tac(v.tieuVan) ? `<p>Sao lưu tại cung tiểu vận: ${tac(v.tieuVan)}.</p>` : ''}
    <p>Lưu Hóa Lộc tại ${ten(v.sao['L. Hóa Lộc'])}: chỗ dễ có cơ hội. Lưu Hóa Kỵ tại ${ten(v.sao['L. Hóa Kỵ'])}: chỗ cần kiên nhẫn.</p></div>
    <h3 style="margin-top:20px">Nguyệt vận</h3><div class="cuon"><table><thead><tr><th>Tháng âm</th><th>Cung</th><th>Trọng tâm</th><th>Điểm cung</th></tr></thead><tbody>${v.thang.map((p, i) => `<tr><td>${i + 1}</td><td>${ls.cung[p].ten}</td><td>${D.CUNG[ls.cung[p].ten].tom}</td><td>${the(ls.diem[p].tong)}</td></tr>`).join('')}</tbody></table></div>`;
}

// Cuộn tới thẻ và làm nó sáng lên
function toi(el) {
  el.scrollIntoView({ block: 'start' });
  el.classList.remove('nhan'); void el.offsetWidth; el.classList.add('nhan');
}
// Màn la bàn xoay khi lập lá số; chỉ là lớp phủ, kết quả đã sẵn bên dưới
function nghiThuc() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const d = document.createElement('div');
  d.className = 'nghithuc';
  d.innerHTML = laBan();
  d.onanimationend = e => { if (e.target === d) d.remove(); };
  document.body.append(d);
}
// Điểm chạm của từng cung lên mép ô giữa, thang 100
const MEP = [[75, 100], [25, 100], [0, 100], [0, 75], [0, 25], [0, 0], [25, 0], [75, 0], [100, 0], [100, 25], [100, 75], [100, 100]];
function veChieu(i) {
  const [a, b, c, d] = [0, 4, 8, 6].map(k => MEP[E.mod(i + k)].join(' '));
  return `<path d="M${a}L${b}L${c}z"/><path d="M${a}L${d}"/>`;
}
function showLaSo(inp, out) {
  nghiThuc();
  const ls = E.laSo(inp);
  ls.diem = E.chamDiem(ls, D.PHU_TINH);
  const s = E.jdToDate(inp.jd), ten = esc(inp.ten), qh = E.quanHeHanh(ls.cuc.hanh, ls.banMenh.hanh);
  const cucText = { hòa: 'Mệnh và Cục đồng hành, môi trường hợp với bản tính.', sinh: 'Cục sinh Mệnh, hoàn cảnh thường nâng đỡ bạn.', 'được sinh': 'Mệnh sinh Cục, bạn phải cho đi nhiều để dựng môi trường của mình.', khắc: 'Cục khắc Mệnh, hoàn cảnh tạo sức ép buộc bạn trưởng thành.', 'bị khắc': 'Mệnh khắc Cục, bạn chủ động lấn lướt hoàn cảnh, được nhưng tốn sức.' }[qh];
  let dangChon = ls.menh;
  const chieu = i => {
    dangChon = i;
    out.querySelectorAll('.cung').forEach(x => x.classList.toggle('chieu', [0, 4, 6, 8].includes(E.mod(+x.dataset.i - i))));
    $('.chieuve', out).innerHTML = veChieu(i);
  };
  const ve = year => {
    const v = E.luuNien(ls, year);
    $('.laso', out).innerHTML = E.CHI.map((_, i) => veCung(ls, v, i)).join('') + `<div class="giua"><svg class="chieuve" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg><h3>${ten}</h3><dl>
      <dt>Dương lịch</dt><dd>${dmy(s)}, ${esc(inp.gio)}</dd><dt>Âm lịch</dt><dd>${amLich(ls.lunar)}, giờ ${E.CHI[ls.h]}</dd>
      <dt>Tứ trụ</dt><dd>${[ls.nam, ls.thang, ls.ngay, ls.gio].map(x => x.name).join(', ')}</dd>
      <dt>Âm dương</dt><dd>${ls.amDuong}, ${ls.thuanLy ? 'thuận lý' : 'nghịch lý'}</dd><dt>Bản mệnh</dt><dd class="${ls.banMenh.hanh}">${ls.banMenh.name}</dd><dt>Cục</dt><dd class="${ls.cuc.hanh}">${ls.cuc.ten}</dd>
      <dt>Chủ mệnh</dt><dd>${ls.chuMenh}</dd><dt>Chủ thân</dt><dd>${ls.chuThan}</dd><dt>Năm xem</dt><dd>${v.ten} ${year}, ${v.tuoi} tuổi</dd></dl></div>`;
    $('#nam-van', out).innerHTML = luanNam(ls, v);
    chieu(dangChon);
  };
  const bang = D.VAN_DE.map((q, i) => ({ q, i, d: E.diemVanDe(ls, ls.diem, q.cung) })), tb = Math.round(bang.reduce((t, x) => t + x.d, 0) / bang.length), xep = [...bang].sort((a, b) => b.d - a.d);
  const tu = ls.lunar.y, chon = Math.min(Math.max(namNay, tu), tu + 100);
  out.innerHTML = `<h2>Lá số của ${ten}</h2><div class="row noprint" style="margin-bottom:14px"><label>Năm xem vận<select id="nam">${Array.from({ length: 101 }, (_, i) => `<option ${tu + i === chon ? 'selected' : ''}>${tu + i}</option>`).join('')}</select></label><button type="button" class="phu" id="in">In hoặc lưu PDF</button></div>
    <div class="cuon" tabindex="0" role="region" aria-label="Lá số 12 cung"><div class="laso"></div></div><p class="mo noprint" style="margin-top:8px">Bấm tên cung để xem nghĩa các sao và thấy bốn cung liên quan. Chữ trong ngoặc: M miếu, V vượng, Đ đắc, B bình, H hãm.</p>
    <h2>Tổng quan</h2><div class="card tongquan"><div class="chung">${dau(tb)}<p>Điểm trung bình<br><strong>${D.MUC[D.mucDiem(tb)][0]}</strong></p></div>
      <div class="bang">${bang.map(x => `<button type="button" data-vd="${x.i}" class="${D.mucDiem(x.d)}"><span>${x.q.ten}</span><i class="vach" style="--p:${x.d / 100}"></i><b>${x.d}</b></button>`).join('')}</div></div>
    <div class="card" style="margin-top:12px"><p>Sáng nhất là <strong>${xep[0].q.ten.toLowerCase()}</strong>, cần để tâm nhất là <strong>${xep.at(-1).q.ten.toLowerCase()}</strong>.</p><p><strong>${ls.banMenh.name}.</strong> ${D.NAP_AM[ls.banMenh.name]}</p><p>${cucText}</p><p>Thân cư ${ls.cung[ls.than].ten}: từ khoảng 30 tuổi, chuyện ${D.CUNG[ls.cung[ls.than].ten].tom.toLowerCase()} càng chi phối đời sống.</p></div>
    <h2>Luận giải từng phương diện</h2><p class="mo">Mỗi cung chấm năm tiêu chí, thang 10, rồi quy về 100. Thang điểm do trang tự đặt để dễ so sánh, không phải phép tính cổ.</p>${D.VAN_DE.map((q, i) => luanVanDe(ls, q, i)).join('')}
    <h2>Chi tiết sao ở 12 cung</h2>${E.CUNG.map((_, k) => luanCung(ls, ls.cung[E.mod(ls.menh + k)])).join('')}
    <h2>Đại vận</h2><div class="cuon"><table><thead><tr><th>Tuổi mụ</th><th>Năm</th><th>Cung</th><th>Chính tinh</th><th>Điểm cung</th></tr></thead><tbody>${[...ls.cung].sort((a, b) => a.daiVan - b.daiVan).slice(0, 9).map(c => `<tr><td>${c.daiVan}–${c.daiVan + 9}</td><td>${tu + c.daiVan - 1}–${tu + c.daiVan + 8}</td><td>${c.ten}</td><td>${c.chinh.map(x => x.name).join(', ') || 'Không có'}</td><td>${the(ls.diem[c.chi].tong)}</td></tr>`).join('')}</tbody></table></div>
    <h2>Vận trong năm</h2><div id="nam-van"></div>`;
  ve(chon);
  $('#nam', out).onchange = e => { $('.laso', out).classList.add('xong'); ve(+e.target.value); };
  $('#in', out).onclick = () => print();
  $('.bang', out).onclick = e => { const b = e.target.closest('[data-vd]'); if (b) toi($('#vd-' + b.dataset.vd, out)); };
  $('.laso', out).onclick = e => {
    const b = e.target.closest('[data-cung]');
    if (!b) return;
    const i = +b.dataset.cung;
    chieu(i);
    toi($('#cung-' + i, out));
  };
}
function pageLaSo() {
  main.innerHTML = `<div class="intro"><h1>Lập lá số tử vi</h1><p>Sinh từ 23 giờ được tính sang giờ Tý của ngày hôm sau, trang tự đổi giúp bạn.</p></div>${birthForm('Lập lá số')}<div id="kq"></div>`;
  onSubmit((f, out) => showLaSo(readBirth(f), out));
  if (pending) { showLaSo(pending, $('#kq')); pending = null; $('#kq').scrollIntoView(); }
}

// ---------- Cân xương ----------
function pageCanXuong() {
  main.innerHTML = `<h1>Cân xương tính số</h1><p>Phép xưa quy năm, tháng, ngày, giờ sinh âm lịch ra lượng và chỉ rồi cộng lại.</p>${birthForm('Tính tổng lượng')}<div id="kq"></div>`;
  const lg = x => `${Math.floor(x / 10)} lượng ${x % 10} chỉ`;
  onSubmit((f, out) => {
    const i = readBirth(f), c = E.canXuong(i.jd, i.hour), [, ten, loi] = D.CAN_XUONG.find(([max]) => c.tong <= max);
    out.innerHTML = `<div class="ket"><div class="so">${lg(c.tong)}</div><p><strong>${esc(i.ten)}: ${ten}.</strong> ${loi}</p></div>
      <div class="cuon"><table><tbody>${[['Năm', c.nam.name], ['Tháng', c.lunar.m + (c.lunar.leap ? ' nhuận' : '')], ['Ngày', c.lunar.d], ['Giờ', E.CHI[c.h]]].map(([a, b], k) => `<tr><th scope="row">${a} ${b}</th><td>${lg(c.phan[k])}</td></tr>`).join('')}</tbody></table></div>`;
  });
}

// ---------- Xem tuổi ----------
const namAm = '<p class="mo">Dùng năm sinh âm lịch. Nếu sinh tháng 1 hoặc tháng 2 dương, hãy kiểm tra xem đã qua Tết chưa.</p>';
const diem = x => tag(`${x.diem}/2`, x.diem === 2 ? true : x.diem ? undefined : false);
const loiNut = nut => `<p class="loi w6" role="alert"></p><button class="w6">${nut}</button>`;
function pageVoChong() {
  main.innerHTML = `<h1>Xem tuổi vợ chồng</h1>${namAm}<form class="card">${num('a', 'Năm sinh nam', 1900, 2100, '', 'w3')}${num('b', 'Năm sinh nữ', 1900, 2100, '', 'w3')}${loiNut('So tuổi')}</form><div id="kq"></div>`;
  onSubmit((f, out) => {
    const r = E.hopTuoi(+f.a.value, +f.b.value), o = t => `${t.name}, ${t.napAm.name}, cung ${t.phi.ten}`;
    const [ten, loi] = r.tong >= 7 ? ['Rất hợp', 'Phần lớn tiêu chí nâng đỡ nhau, hai người dễ tìm được nhịp chung.'] : r.tong >= 4 ? ['Hợp vừa', 'Có điểm thuận, có điểm cần nhường. Đây là kết quả thường gặp nhất.'] : ['Nhiều điểm xung', 'Theo quan niệm xưa cần vun đắp nhiều hơn. Tính cách và cách hai người đối xử với nhau vẫn quyết định.'];
    out.innerHTML = `<div class="ket"><div class="so">${r.tong}/10</div><p><strong>${ten}.</strong> ${loi}<br><span class="mo">Nam: ${o(r.a)}. Nữ: ${o(r.b)}.</span></p></div>
      <div class="cuon"><table><thead><tr><th>Tiêu chí</th><th>Kết quả</th><th>Điểm</th></tr></thead><tbody>${r.muc.map(m => `<tr><td>${m.ten}</td><td><strong>${m.text}</strong><br>${D.HOP_TUOI[m.ten][m.diem]}</td><td>${diem(m)}<i class="vach" style="--p:${m.diem / 2}"></i></td></tr>`).join('')}</tbody></table></div>`;
  });
}
function pageSinhCon() {
  main.innerHTML = `<h1>Xem tuổi sinh con hợp bố mẹ</h1>${namAm}<form class="card">${num('a', 'Năm sinh bố', 1900, 2100)}${num('b', 'Năm sinh mẹ', 1900, 2100)}${num('c', 'Xem từ năm', 1900, 2100, namNay)}${loiNut('Xem 10 năm')}</form><div id="kq"></div>`;
  onSubmit((f, out) => {
    const ds = E.sinhCon(+f.a.value, +f.b.value, +f.c.value, 10), max = Math.max(...ds.map(x => x.tong));
    out.innerHTML = `<h2>Hợp nhất: ${ds.filter(x => x.tong === max).map(x => `${x.con.name} ${x.con.y}`).join(', ')}</h2><div class="cuon"><table><thead><tr><th>Năm sinh con</th><th>Với bố</th><th>Với mẹ</th><th>Điểm</th></tr></thead><tbody>${ds.map(x => `<tr><td><strong>${x.con.y}</strong><br>${x.con.name}<br>${x.con.napAm.name}</td>${x.muc.map(p => `<td>${p.muc.map(m => m.text).join('<br>')}</td>`).join('')}<td>${tag(x.tong + '/12', x.tong >= 8 ? true : x.tong < 5 ? false : undefined)}</td></tr>`).join('')}</tbody></table></div>`;
  });
}
function pageLamNha() {
  main.innerHTML = `<h1>Xem tuổi làm nhà</h1><p>Xét ba hạn theo tuổi mụ của người đứng tên: Kim Lâu, Hoang Ốc, Tam Tai.</p>${namAm}<form class="card">${num('a', 'Năm sinh gia chủ', 1900, 2090, '', 'w3')}${num('b', 'Xem từ năm', 1900, 2100, namNay, 'w3')}${loiNut('Xem 10 năm')}</form><div id="kq"></div>`;
  onSubmit((f, out) => {
    const a = +f.a.value, b = +f.b.value;
    if (b - a < 17) throw Error('Gia chủ cần từ 18 tuổi mụ trở lên ở năm bắt đầu xem.');
    const ds = Array.from({ length: 10 }, (_, i) => E.lamNha(a, b + i)), ok = ds.filter(x => !x.pham.length);
    out.innerHTML = `<h2>${ok.length ? 'Không phạm hạn nào: ' + ok.map(x => x.year).join(', ') : 'Không có năm nào tránh được cả ba hạn'}</h2><div class="cuon"><table><thead><tr><th>Năm</th><th>Tuổi mụ</th><th>Kim Lâu</th><th>Hoang Ốc</th><th>Tam Tai</th></tr></thead><tbody>${ds.map(x => `<tr><td><strong>${x.year}</strong> ${x.ten}</td><td>${x.tuoi}</td><td>${tag(x.kimLau ? 'Phạm ' + x.kimLau : 'Không', !x.kimLau)}</td><td>${tag(x.hoangOc, !x.pham.includes('Hoang Ốc'))}</td><td>${tag(x.tamTai ? 'Phạm' : 'Không', !x.tamTai)}</td></tr>`).join('')}</tbody></table></div>`;
  });
}

// ---------- Lịch ----------
function pageLich() {
  let jd = todayJd, thangCu = '';
  main.innerHTML = '<h1>Lịch ngày tốt</h1><div class="hai"><section class="card" id="thang" aria-label="Lịch tháng"></section><section class="card" id="ngay" aria-live="polite"></section></div>';
  const ve = () => {
    const n = E.ngay(jd), { m, y } = n.solar, dau = E.jdFromDate(1, m, y), so = E.jdFromDate(1, m % 12 + 1, m === 12 ? y + 1 : y) - dau, gio = t => n.gio.filter(g => g.hoangDao === t).map(g => `${g.ten} (${g.tu}–${g.den}h)`).join(', ');
    $('#thang').innerHTML = `<div class="dau"><button type="button" class="phu" data-t="-1" aria-label="Tháng trước">‹</button><h3>Tháng ${m}/${y}</h3><button type="button" class="phu" data-t="1" aria-label="Tháng sau">›</button></div>
      <div class="lich ${thangCu === m + '/' + y ? '' : 'lat'}">${['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(t => `<b>${t}</b>`).join('')}${'<span></span>'.repeat(dau % 7)}${Array.from({ length: so }, (_, i) => { const x = E.ngay(dau + i); return `<button type="button" data-jd="${x.jd}" aria-pressed="${x.jd === jd}" style="--i:${i}" class="${x.hoangDao ? 'hd' : ''} ${x.jd === todayJd ? 'nay' : ''}">${i + 1}<small>${x.lunar.d === 1 || !i ? x.lunar.d + '/' + x.lunar.m : x.lunar.d}</small></button>`; }).join('')}</div>
      <p class="mo" style="margin-top:10px">Ô xanh là ngày hoàng đạo, viền đỏ là hôm nay, số nhỏ là ngày âm.</p>
      <label>Chuyển đến ngày<input type="date" id="den" min="1900-01-01" max="2100-12-31" value="${y}-${String(m).padStart(2, 0)}-${String(n.solar.d).padStart(2, 0)}"></label>`;
    thangCu = m + '/' + y;
    $('#ngay').innerHTML = `<div class="ngaylon"><div class="so">${n.solar.d}</div><div><strong>${THU[n.thu]}, ${dmy(n.solar)}</strong><br>Âm lịch ${amLich(n.lunar)}<br>${tag(`${n.than} ${n.hoangDao ? 'hoàng đạo' : 'hắc đạo'}`, n.hoangDao)} ${n.ky.map(k => tag(k, false)).join(' ')}</div></div>
      <dl class="thong"><dt>Ngày, tháng, năm</dt><dd>${n.ngay.name}, ${n.thang.name}, ${n.nam.name}</dd><dt>Ngũ hành</dt><dd>${n.napAm.name}</dd><dt>Tiết khí</dt><dd>${n.tietKhi}</dd><dt>Sao</dt><dd>${n.sao} (${n.saoTot ? 'tốt' : 'xấu'})</dd><dt>Lục diệu</dt><dd>${n.lucDieu}</dd><dt>Hỷ thần</dt><dd>${n.hyThan}</dd><dt>Tài thần</dt><dd>${n.taiThan}</dd><dt>Tuổi xung</dt><dd>${n.xung.join(', ')}</dd><dt>Trực ${n.truc}</dt><dd>${D.TRUC[n.truc]}</dd><dt>Giờ hoàng đạo</dt><dd>${gio(true)}</dd><dt>Giờ hắc đạo</dt><dd>${gio(false)}</dd></dl>
      <details><summary>Giờ xuất hành Lý Thuần Phong</summary><ul>${n.gio.map(g => `<li>${g.ten} (${g.tu}–${g.den}h): ${g.xuatHanh} ${tag(/Đại An|Tốc Hỷ|Tiểu Cát/.test(g.xuatHanh) ? 'tốt' : 'tránh', /Đại An|Tốc Hỷ|Tiểu Cát/.test(g.xuatHanh))}</li>`).join('')}</ul></details>`;
  };
  $('#thang').onclick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.jd) jd = +b.dataset.jd;
    else {
      const { m, y } = E.jdToDate(jd), t = y * 12 + m - 1 + +b.dataset.t;
      if (t < 1900 * 12 || t >= 2101 * 12) return;
      jd = E.jdFromDate(1, t % 12 + 1, Math.floor(t / 12));
    }
    const sel = b.dataset.jd ? `[data-jd="${jd}"]` : `[data-t="${b.dataset.t}"]`;
    ve();
    $(sel).focus();
  };
  $('#thang').onchange = e => { const [y, m, d] = e.target.value.split('-').map(Number); if (y >= 1900 && y <= 2100) { jd = E.jdFromDate(d, m, y); ve(); } };
  ve();
}

function pageXemNgay(id) {
  const viec = D.VIEC[id], iso = j => new Date((j - 2440588) * 864e5).toISOString().slice(0, 10), cuoi = id === 'cuoi-hoi';
  if (!viec) {
    main.innerHTML = `<h1>Xem ngày tốt</h1><p>Bạn cần chọn ngày cho việc gì?</p><div class="grid">${Object.entries(D.VIEC).map(([k, v]) => link('xem-ngay/' + k, v.ten, v.moTa)).join('')}</div>`;
    return;
  }
  main.innerHTML = `<h1>Xem ngày ${viec.ten.toLowerCase()}</h1><p>${viec.moTa}. Nhập năm sinh âm lịch để loại ngày xung tuổi.</p><form class="card">
    ${num('a', cuoi ? 'Năm sinh chú rể' : 'Năm sinh của bạn', 1900, 2100, '', 'w3')}${cuoi ? num('b', 'Năm sinh cô dâu', 1900, 2100, '', 'w3') : ''}
    <label class="w3">Từ ngày<input type="date" name="tu" value="${iso(todayJd)}" min="1900-01-01" max="2100-12-31" required></label><label class="w3">Đến ngày<input type="date" name="den" value="${iso(todayJd + 60)}" min="1900-01-01" max="2100-12-31" required></label>${loiNut('Tìm ngày')}</form><div id="kq"></div>`;
  onSubmit((f, out) => {
    const j = s => { const [y, m, d] = s.split('-').map(Number); return E.jdFromDate(d, m, y); }, tu = j(f.tu.value), den = j(f.den.value);
    if (den < tu) throw Error('Ngày kết thúc phải sau ngày bắt đầu.');
    if (den - tu > 366) throw Error('Mỗi lần chỉ xem tối đa một năm.');
    const chi = [f.a, f.b].filter(Boolean).map(x => E.yearCC(+x.value).chi);
    const ds = Array.from({ length: den - tu + 1 }, (_, i) => E.chamNgay(E.ngay(tu + i), viec, chi)).filter(x => x.diem >= 2).sort((a, b) => b.diem - a.diem || a.n.jd - b.n.jd).slice(0, 30);
    out.innerHTML = ds.length ? `<h2>${ds.length} ngày hợp nhất</h2><div class="cuon"><table><thead><tr><th>Ngày</th><th>Đánh giá</th><th>Lý do</th><th>Giờ hoàng đạo</th></tr></thead><tbody>${ds.map(({ n, loai, ly }) => `<tr><td><strong>${THU[n.thu]}, ${dmy(n.solar)}</strong><br>Âm ${amLich(n.lunar)}, ${n.ngay.name}</td><td>${tag(loai, true)}</td><td>${ly.map(x => `${x.tot ? '+' : '−'} ${x.text}`).join('<br>')}</td><td>${n.gio.filter(g => g.hoangDao).map(g => g.ten).join(', ')}</td></tr>`).join('')}</tbody></table></div>` : '<h2>Chưa có ngày đạt mức tốt</h2><p>Hãy nới rộng khoảng ngày rồi tìm lại.</p>';
  });
}

// ---------- Thư khố ----------
function pageThuKho() {
  const muc = [
    ...Object.entries(D.CUNG).map(([t, c]) => ['12 cung', 'Cung ' + t, c.mo]),
    ...Object.entries(D.CHINH_TINH).map(([t, c]) => ['Chính tinh', t, `<p>${c.tom} Hành ${c.hanh}.</p><ul>${Object.entries({ Mệnh: 'menh', 'Quan Lộc': 'quan', 'Tài Bạch': 'tai', 'Phu Thê': 'phu', 'Phúc Đức': 'phuc', 'Điền Trạch': 'dien', 'Thiên Di': 'di', 'Tật Ách': 'tat', 'Phụ Mẫu, Huynh Đệ, Tử Tức, Nô Bộc': 'nguoi' }).map(([n, k]) => `<li><strong>${n}:</strong> ${c[k]}</li>`).join('')}</ul>`]),
    ...Object.entries(D.PHU_TINH).map(([t, c]) => [c.nhom, t, `${c.nghia} Hành ${c.hanh}.`]),
    ...Object.entries(D.NAP_AM).map(([t, m]) => ['Ngũ hành nạp âm', t, m]),
  ];
  const nhom = [...new Set(muc.map(m => m[0]))], chuan = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase();
  main.innerHTML = `<h1>Thư khố</h1><p>Tra nghĩa các cung, sao và ngũ hành nạp âm.</p><div class="row"><label>Tìm<input type="search" id="tim" placeholder="Ví dụ: thien luong"></label><label>Nhóm<select id="nhom"><option value="">Tất cả</option>${nhom.map(n => `<option>${n}</option>`).join('')}</select></label></div><p class="mo" id="dem" role="status" style="margin-top:12px"></p><div class="card" id="ds"></div>`;
  const ve = () => {
    const q = chuan($('#tim').value.trim()), g = $('#nhom').value, ds = muc.filter(m => (!g || m[0] === g) && chuan(m[1]).includes(q));
    $('#dem').textContent = ds.length ? `${ds.length} mục` : 'Không có mục nào khớp. Thử từ ngắn hơn.';
    $('#ds').innerHTML = ds.map(([n, t, x]) => `<details><summary>${t} <span class="tag">${n}</span></summary><div style="padding-top:8px">${x}</div></details>`).join('');
  };
  $('#tim').oninput = $('#nhom').onchange = ve;
  ve();
}

// ---------- Điều hướng ----------
const PAGES = { '': [home], 'la-so': [pageLaSo, 'Lá số'], lich: [pageLich, 'Lịch ngày tốt'], 'xem-ngay': [pageXemNgay, 'Xem ngày'], 'vo-chong': [pageVoChong, 'Vợ chồng'], 'sinh-con': [pageSinhCon, 'Sinh con'], 'lam-nha': [pageLamNha, 'Làm nhà'], 'can-xuong': [pageCanXuong, 'Cân xương'], 'thu-kho': [pageThuKho, 'Thư khố'] };
function route(first) {
  if (location.hash && !location.hash.startsWith('#/')) return; // liên kết neo trong trang
  const [p, id] = location.hash.slice(2).split('/'), key = Object.hasOwn(PAGES, p) ? p : '';
  $('#nav').innerHTML = Object.entries(PAGES).filter(([, v]) => v[1]).map(([k, v]) => `<a href="#/${k}" ${k === key ? 'aria-current="page"' : ''}>${v[1]}</a>`).join('');
  document.title = PAGES[key][1] ? PAGES[key][1] + ' | Vọng Tinh' : 'Vọng Tinh: lá số tử vi và lịch ngày tốt';
  scrollTo(0, 0);
  PAGES[key][0](id);
  if (first !== true && !matchMedia('(prefers-reduced-motion: reduce)').matches) main.animate([{ opacity: 0, clipPath: 'inset(0 -50vw 70% -50vw)' }, { opacity: 1, clipPath: 'inset(0 -50vw 0 -50vw)' }], { duration: 450, easing: 'ease-out' });
  if (first !== true) main.focus({ preventScroll: true });
}
// Vết mực loang tại chỗ bấm nút
addEventListener('pointerdown', e => {
  const b = e.target.closest?.('button');
  if (!b) return;
  const k = b.getBoundingClientRect();
  b.style.setProperty('--x', e.clientX - k.left + 'px'); b.style.setProperty('--y', e.clientY - k.top + 'px');
  b.classList.remove('loang'); void b.offsetWidth; b.classList.add('loang');
});
addEventListener('hashchange', route);
route(true);
