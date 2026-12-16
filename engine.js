// Lõi tính toán: âm lịch, can chi, lá số, xem tuổi, xem ngày. Không phụ thuộc giao diện.
// Quy ước chỉ số: can 0 = Giáp, chi 0 = Tý, cung trên lá số đánh số theo địa chi.
const Engine = (() => {
  const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
  const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
  const CUNG = ['Mệnh', 'Phụ Mẫu', 'Phúc Đức', 'Điền Trạch', 'Quan Lộc', 'Nô Bộc', 'Thiên Di', 'Tật Ách', 'Tài Bạch', 'Tử Tức', 'Phu Thê', 'Huynh Đệ'];
  const NAP_AM = ['Hải Trung Kim', 'Lư Trung Hỏa', 'Đại Lâm Mộc', 'Lộ Bàng Thổ', 'Kiếm Phong Kim', 'Sơn Đầu Hỏa', 'Giản Hạ Thủy', 'Thành Đầu Thổ', 'Bạch Lạp Kim', 'Dương Liễu Mộc',
    'Tuyền Trung Thủy', 'Ốc Thượng Thổ', 'Tích Lịch Hỏa', 'Tùng Bách Mộc', 'Trường Lưu Thủy', 'Sa Trung Kim', 'Sơn Hạ Hỏa', 'Bình Địa Mộc', 'Bích Thượng Thổ', 'Kim Bạch Kim',
    'Phúc Đăng Hỏa', 'Thiên Hà Thủy', 'Đại Trạch Thổ', 'Thoa Xuyến Kim', 'Tang Đố Mộc', 'Đại Khê Thủy', 'Sa Trung Thổ', 'Thiên Thượng Hỏa', 'Thạch Lựu Mộc', 'Đại Hải Thủy'];
  const TIET_KHI = ['Xuân phân', 'Thanh minh', 'Cốc vũ', 'Lập hạ', 'Tiểu mãn', 'Mang chủng', 'Hạ chí', 'Tiểu thử', 'Đại thử', 'Lập thu', 'Xử thử', 'Bạch lộ',
    'Thu phân', 'Hàn lộ', 'Sương giáng', 'Lập đông', 'Tiểu tuyết', 'Đại tuyết', 'Đông chí', 'Tiểu hàn', 'Đại hàn', 'Lập xuân', 'Vũ thủy', 'Kinh trập'];
  const mod = (n, m = 12) => ((n % m) + m) % m;

  // ---------- Âm lịch (thuật toán thiên văn của Hồ Ngọc Đức, dựa trên Meeus) ----------
  // shortcut: cố định múi giờ +7; cần bảng múi giờ lịch sử nếu muốn khớp lịch in tại VN trước 1968.
  const TZ = 7, RAD = Math.PI / 180;

  function jdFromDate(d, m, y) {
    const a = Math.floor((14 - m) / 12), yy = y + 4800 - a, mm = m + 12 * a - 3;
    return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
  }
  function jdToDate(jd) {
    const t = new Date((jd - 2440588) * 864e5);
    return { d: t.getUTCDate(), m: t.getUTCMonth() + 1, y: t.getUTCFullYear() };
  }
  function newMoonDay(k) {
    const T = k / 1236.85, T2 = T * T, T3 = T2 * T, s = x => Math.sin(x * RAD);
    const jd = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3 + 0.00033 * s(166.56 + 132.87 * T - 0.009173 * T2);
    const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
    const Mp = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
    const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
    const c = (0.1734 - 0.000393 * T) * s(M) + 0.0021 * s(2 * M) - 0.4068 * s(Mp) + 0.0161 * s(2 * Mp) - 0.0004 * s(3 * Mp)
      + 0.0104 * s(2 * F) - 0.0051 * s(M + Mp) - 0.0074 * s(M - Mp) + 0.0004 * s(2 * F + M) - 0.0004 * s(2 * F - M)
      - 0.0006 * s(2 * F + Mp) + 0.001 * s(2 * F - Mp) + 0.0005 * s(2 * Mp + M);
    const dt = T < -11 ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3 : -0.000278 + 0.000265 * T + 0.000262 * T2;
    return Math.floor(jd + c - dt + 0.5 + TZ / 24);
  }
  // Kinh độ mặt trời (độ) lúc 0h ngày jd theo giờ VN
  function sunLongitude(jd) {
    const T = (jd - 2451545.5 - TZ / 24) / 36525, T2 = T * T;
    const M = 357.5291 + 35999.0503 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
    const DL = (1.9146 - 0.004817 * T - 0.000014 * T2) * Math.sin(M * RAD) + (0.019993 - 0.000101 * T) * Math.sin(2 * M * RAD) + 0.00029 * Math.sin(3 * M * RAD);
    return mod(280.46645 + 36000.76983 * T + 0.0003032 * T2 + DL, 360);
  }
  const trungKhi = jd => Math.floor(sunLongitude(jd) / 30);
  function month11(y) {
    const k = Math.floor((jdFromDate(31, 12, y) - 2415021) / 29.530588853);
    const nm = newMoonDay(k);
    return trungKhi(nm) >= 9 ? newMoonDay(k - 1) : nm;
  }
  function leapOffset(a11) {
    const k = Math.floor((a11 - 2415021.076998695) / 29.530588853 + 0.5);
    let i = 1, last, arc = trungKhi(newMoonDay(k + i));
    do { last = arc; i++; arc = trungKhi(newMoonDay(k + i)); } while (arc !== last && i < 14);
    return i - 1;
  }
  function jdToLunar(jd) {
    const { y } = jdToDate(jd);
    const k = Math.floor((jd - 2415021.076998695) / 29.530588853);
    let start = newMoonDay(k + 1);
    if (start > jd) start = newMoonDay(k);
    let a11 = month11(y), b11 = a11, ly;
    if (a11 >= start) { ly = y; a11 = month11(y - 1); } else { ly = y + 1; b11 = month11(y + 1); }
    const diff = Math.floor((start - a11) / 29);
    let m = diff + 11, leap = false;
    if (b11 - a11 > 365) {
      const off = leapOffset(a11);
      if (diff >= off) { m = diff + 10; leap = diff === off; }
    }
    if (m > 12) m -= 12;
    if (m >= 11 && diff < 4) ly--;
    return { d: jd - start + 1, m, y: ly, leap };
  }
  // Trả về jd, hoặc null nếu ngày âm không tồn tại
  function lunarToJd(d, m, y, leap = false) {
    const from = jdFromDate(19, 1, y) + (m - 1) * 29 + d - 1;
    for (let jd = from; jd < from + 80; jd++) {
      const l = jdToLunar(jd);
      if (l.d === d && l.m === m && l.y === y && l.leap === leap) return jd;
    }
    return null;
  }
  function solarToJd(d, m, y) {
    const jd = jdFromDate(d, m, y), b = jdToDate(jd);
    return b.d === d && b.m === m && b.y === y ? jd : null;
  }

  // ---------- Can chi, nạp âm ----------
  const cc = (can, chi) => ({ can, chi, name: CAN[can] + ' ' + CHI[chi] });
  const yearCC = y => cc(mod(y + 6, 10), mod(y + 8));
  const monthCC = (m, y) => cc(mod(y * 12 + m + 3, 10), mod(m + 1));
  const dayCC = jd => cc(mod(jd + 9, 10), mod(jd + 1));
  const hourCC = (dayCan, chi) => cc(mod(dayCan * 2 + chi, 10), chi);
  const hourChi = h => Math.floor((h + 1) / 2) % 12;
  const index60 = ({ can, chi }) => mod(6 * can - 5 * chi, 60);
  const napAm = x => { const name = NAP_AM[index60(x) >> 1]; return { name, hanh: name.split(' ').pop() }; };
  const HANH = ['Mộc', 'Hỏa', 'Thổ', 'Kim', 'Thủy']; // mỗi hành sinh ra hành kế tiếp
  const quanHeHanh = (a, b) => ['hòa', 'sinh', 'khắc', 'bị khắc', 'được sinh'][mod(HANH.indexOf(b) - HANH.indexOf(a), 5)];
  const canHanh = can => HANH[can >> 1];
  // Vị trí tam hợp cục của chi: 0 Thân Tý Thìn, 1 Tỵ Dậu Sửu, 2 Dần Ngọ Tuất, 3 Hợi Mão Mùi
  const tamHop = chi => chi % 4;

  // ---------- Lá số ----------
  // Miếu, Vượng, Đắc, Bình, Hãm theo địa chi Tý..Hợi
  const SANG = {
    'Tử Vi': 'BĐMBVMMĐMBVB', 'Liêm Trinh': 'VĐVHMHVĐVHMH', 'Thiên Đồng': 'VHMĐHĐHHMHHĐ', 'Vũ Khúc': 'VMVĐMHVMVĐMH', 'Thái Dương': 'HĐVVVMMĐHHHH',
    'Thiên Cơ': 'ĐĐHMMVĐĐVMMH', 'Thiên Phủ': 'MBMBVĐMĐMBVĐ', 'Thái Âm': 'VĐHHHHHĐVMMM', 'Tham Lang': 'HMĐHVHHMĐHVH', 'Cự Môn': 'VHVMHHVHĐMHĐ',
    'Thiên Tướng': 'VĐMHVĐVĐMHVĐ', 'Thiên Lương': 'VĐVVMHMĐVHMH', 'Thất Sát': 'MĐMHHVMĐMHHV', 'Phá Quân': 'MVHHĐHMVHHĐH',
  };
  const TU_HOA = [
    ['Liêm Trinh', 'Phá Quân', 'Vũ Khúc', 'Thái Dương'], ['Thiên Cơ', 'Thiên Lương', 'Tử Vi', 'Thái Âm'], ['Thiên Đồng', 'Thiên Cơ', 'Văn Xương', 'Liêm Trinh'],
    ['Thái Âm', 'Thiên Đồng', 'Thiên Cơ', 'Cự Môn'], ['Tham Lang', 'Thái Âm', 'Hữu Bật', 'Thiên Cơ'], ['Vũ Khúc', 'Tham Lang', 'Thiên Lương', 'Văn Khúc'],
    ['Thái Dương', 'Vũ Khúc', 'Thái Âm', 'Thiên Đồng'], ['Cự Môn', 'Thái Dương', 'Văn Khúc', 'Văn Xương'], ['Thiên Lương', 'Tử Vi', 'Tả Phù', 'Vũ Khúc'], ['Phá Quân', 'Cự Môn', 'Thái Âm', 'Tham Lang']];
  const LOC_TON = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0];
  const THIEN_MA = [2, 11, 8, 5];
  const TRANG_SINH = ['Tràng Sinh', 'Mộc Dục', 'Quan Đới', 'Lâm Quan', 'Đế Vượng', 'Suy', 'Bệnh', 'Tử', 'Mộ', 'Tuyệt', 'Thai', 'Dưỡng'];
  const BAC_SI = ['Bác Sĩ', 'Lực Sĩ', 'Thanh Long', 'Tiểu Hao', 'Tướng Quân', 'Tấu Thư', 'Phi Liêm', 'Hỷ Thần', 'Bệnh Phù', 'Đại Hao', 'Phục Binh', 'Quan Phủ'];
  const THAI_TUE = ['Thái Tuế', 'Thiếu Dương', 'Tang Môn', 'Thiếu Âm', 'Quan Phù', 'Tử Phù', 'Tuế Phá', 'Long Đức', 'Bạch Hổ', 'Phúc Đức', 'Điếu Khách', 'Trực Phù'];
  const CUC = { Thủy: [2, 'Thủy Nhị Cục', 8], Mộc: [3, 'Mộc Tam Cục', 11], Kim: [4, 'Kim Tứ Cục', 5], Thổ: [5, 'Thổ Ngũ Cục', 8], Hỏa: [6, 'Hỏa Lục Cục', 2] };
  const CHU_MENH = ['Tham Lang', 'Cự Môn', 'Lộc Tồn', 'Văn Khúc', 'Liêm Trinh', 'Vũ Khúc', 'Phá Quân', 'Vũ Khúc', 'Liêm Trinh', 'Văn Khúc', 'Lộc Tồn', 'Cự Môn'];
  const CHU_THAN = ['Linh Tinh', 'Thiên Tướng', 'Thiên Lương', 'Thiên Đồng', 'Văn Xương', 'Thiên Cơ', 'Hỏa Tinh', 'Thiên Tướng', 'Thiên Lương', 'Thiên Đồng', 'Văn Xương', 'Thiên Cơ'];

  // Người sinh 23h thuộc giờ Tý của ngày hôm sau
  function birth(jd, hour) {
    const day = hour === 23 ? jd + 1 : jd, lunar = jdToLunar(day), h = hourChi(hour), nd = dayCC(day);
    return { jd, lunar, h, nam: yearCC(lunar.y), thang: monthCC(lunar.m, lunar.y), ngay: nd, gio: hourCC(nd.can, h) };
  }

  // Tháng nhuận được an sao như tháng chính cùng số.
  function laSo({ jd, hour, male }) {
    const b = birth(jd, hour), { lunar: { d, m }, h, nam: { can, chi } } = b;
    const duong = can % 2 === 0, thuan = duong === male, dir = thuan ? 1 : -1;
    const menh = mod(1 + m - h), than = mod(1 + m + h), nhom = tamHop(chi);
    const canDan = mod((can % 5) * 2 + 2, 10);
    const cung = CHI.map((_, i) => ({ chi: i, can: mod(canDan + mod(i - 2), 10), ten: CUNG[mod(i - menh)], chinh: [], phu: [] }));
    const banMenh = napAm(b.nam), [soCuc, tenCuc, khoiTS] = CUC[napAm(cung[menh]).hanh];
    const at = {};
    const put = (name, pos, list = 'phu') => {
      const p = mod(pos); at[name] = p;
      cung[p][list].push(list === 'chinh' ? { name, sang: SANG[name][p] } : { name });
    };

    const q = Math.ceil(d / soCuc), du = q * soCuc - d, tv = mod(1 + q + (du % 2 ? -du : du)), tp = mod(4 - tv);
    [['Tử Vi', 0], ['Thiên Cơ', -1], ['Thái Dương', -3], ['Vũ Khúc', -4], ['Thiên Đồng', -5], ['Liêm Trinh', -8]].forEach(([n, o]) => put(n, tv + o, 'chinh'));
    ['Thiên Phủ', 'Thái Âm', 'Tham Lang', 'Cự Môn', 'Thiên Tướng', 'Thiên Lương', 'Thất Sát'].forEach((n, i) => put(n, tp + i, 'chinh'));
    put('Phá Quân', tp + 10, 'chinh');

    const loc = LOC_TON[can];
    put('Lộc Tồn', loc); put('Kình Dương', loc + 1); put('Đà La', loc - 1); put('Quốc Ấn', loc + 8); put('Đường Phù', loc + 5);
    put('Tả Phù', 3 + m); put('Hữu Bật', 11 - m); put('Văn Xương', 10 - h); put('Văn Khúc', 4 + h);
    const [khoi, viet] = [[1, 7], [0, 8], [11, 9], [11, 9], [1, 7], [0, 8], [6, 2], [6, 2], [3, 5], [3, 5]][can];
    put('Thiên Khôi', khoi); put('Thiên Việt', viet);
    put('Địa Kiếp', 11 + h); put('Địa Không', 11 - h);
    put('Hỏa Tinh', [2, 3, 1, 9][nhom] + dir * h); put('Linh Tinh', [10, 10, 3, 10][nhom] - dir * h);
    put('Thiên Mã', THIEN_MA[nhom]); put('Đào Hoa', [9, 6, 3, 0][nhom]); put('Hoa Cái', [4, 1, 10, 7][nhom]); put('Kiếp Sát', [5, 2, 11, 8][nhom]);
    put('Hồng Loan', 3 - chi); put('Thiên Hỷ', 9 - chi);
    const mua = Math.floor(mod(chi + 1) / 3);
    put('Cô Thần', [2, 5, 8, 11][mua]); put('Quả Tú', [10, 1, 4, 7][mua]); put('Phá Toái', [5, 1, 9][chi % 3]);
    put('Long Trì', 4 + chi); put('Phượng Các', 10 - chi); put('Giải Thần', 10 - chi); put('Thiên Khốc', 6 - chi); put('Thiên Hư', 6 + chi);
    put('Thiên Đức', 9 + chi); put('Nguyệt Đức', 5 + chi); put('Thiên Không', chi + 1);
    put('Thiên Hình', 8 + m); put('Thiên Riêu', m); put('Thiên Y', m); put('Thiên Giải', 7 + m); put('Địa Giải', 6 + m);
    put('Tam Thai', at['Tả Phù'] + d - 1); put('Bát Tọa', at['Hữu Bật'] - d + 1);
    put('Ân Quang', at['Văn Xương'] + d - 2); put('Thiên Quý', at['Văn Khúc'] - d + 2);
    put('Thai Phụ', at['Văn Khúc'] + 2); put('Phong Cáo', at['Văn Khúc'] - 2);
    put('Thiên Quan', [7, 4, 5, 2, 3, 9, 11, 9, 10, 6][can]); put('Thiên Phúc', [9, 8, 0, 11, 3, 2, 6, 5, 6, 5][can]);
    put('Lưu Hà', [9, 10, 7, 4, 5, 6, 8, 3, 11, 2][can]);
    put('Thiên Tài', menh + chi); put('Thiên Thọ', than + chi); put('Đẩu Quân', chi - m + 1 + h);
    put('Thiên Thương', menh + 5); put('Thiên Sứ', menh + 7); put('Thiên La', 4); put('Địa Võng', 10);
    BAC_SI.forEach((n, i) => put(n, loc + dir * i));
    THAI_TUE.forEach((n, i) => put(n, chi + i));
    TU_HOA[can].forEach((sao, i) => put(['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'][i], at[sao]));

    const tuan = mod(chi - can - 2), triet = [8, 6, 4, 2, 0][can % 5], khoiTV = [10, 7, 4, 1][nhom];
    cung.forEach((c, i) => {
      c.than = i === than;
      c.tuan = i === tuan || i === tuan + 1;
      c.triet = i === triet || i === triet + 1;
      c.trangSinh = TRANG_SINH[mod(dir * (i - khoiTS))];
      c.daiVan = soCuc + 10 * mod(dir * (i - menh));
      c.tieuVan = mod(chi + (male ? 1 : -1) * (i - khoiTV)); // chi của năm có tiểu vận tại cung này
    });
    return {
      ...b, male, cung, menh, than, at, banMenh, cuc: { so: soCuc, ten: tenCuc, hanh: tenCuc.split(' ')[0] },
      amDuong: (duong ? 'Dương' : 'Âm') + (male ? ' nam' : ' nữ'), thuanLy: (menh % 2 === 0) === duong,
      chuMenh: CHU_MENH[menh], chuThan: CHU_THAN[chi],
    };
  }

  // Chấm 12 cung, mỗi cung năm tiêu chí thang 10, tổng thang 100. phuTinh: bảng sắc thái và nhóm của phụ tinh.
  // Trọng số và mức điểm là quy ước riêng của trang, không phải công thức cổ.
  const DAC_SAT = { 'Kình Dương': [1, 4, 7, 10], 'Đà La': [1, 4, 7, 10], 'Hỏa Tinh': [2, 3, 4, 5, 6], 'Linh Tinh': [2, 3, 4, 5, 6], 'Địa Không': [2, 5, 8, 11], 'Địa Kiếp': [2, 5, 8, 11] };
  const THE_TS = [9, 5, 7, 9, 10, 5, 4, 3, 5, 2, 6, 7];
  function chamDiem(ls, phuTinh) {
    const tron = x => Math.round(Math.min(10, Math.max(0, x)) * 10) / 10, ke = a => a.map(s => s.name).join(', ');
    const rieng = ls.cung.map((c, i) => {
      const muon = !c.chinh.length, chinh = muon ? ls.cung[mod(i + 6)].chinh : c.chinh;
      const tb = chinh.reduce((s, x) => s + { M: 10, V: 8.5, Đ: 7, B: 5.5, H: 3 }[x.sang], 0) / chinh.length;
      const nang = s => phuTinh[s.name].nhom.startsWith('Vòng') ? 0.5 : 1;
      const cat = c.phu.filter(s => phuTinh[s.name].sac === 'c'), hung = c.phu.filter(s => phuTinh[s.name].sac === 'h');
      const tru = s => DAC_SAT[s.name]?.includes(i) ? 0.75 : s.name === 'Hóa Kỵ' || phuTinh[s.name].nhom === 'Sát tinh' ? 2 : nang(s);
      const an = [c.tuan && 'Tuần', c.triet && 'Triệt'].filter(Boolean);
      return [
        { ten: 'Chính tinh', trong: 35, diem: tron(muon ? tb * 0.8 : tb), ly: (muon ? 'Mượn cung đối diện: ' : '') + ke(chinh) },
        { ten: 'Cát tinh nâng đỡ', trong: 20, diem: tron(2.5 + 1.5 * cat.reduce((s, x) => s + nang(x), 0)), ly: ke(cat) || 'Không có' },
        { ten: 'Ít hung tinh', trong: 20, diem: tron(10 - 1.2 * hung.reduce((s, x) => s + tru(x), 0)), ly: hung.length ? 'Bị trừ bởi ' + ke(hung) : 'Không có hung tinh' },
        { ten: 'Thế cung', trong: 10, diem: tron(THE_TS[TRANG_SINH.indexOf(c.trangSinh)] - 1.5 * an.length), ly: [c.trangSinh, ...an].join(', ') },
      ];
    });
    const goc = rieng.map(m => (m[0].diem + m[1].diem + m[2].diem) / 3);
    return rieng.map((m, i) => {
      const ba = [4, 6, 8].map(k => mod(i + k));
      const muc = [...m.slice(0, 3), { ten: 'Tam phương tứ chính', trong: 15, diem: tron(ba.reduce((s, k) => s + goc[k], 0) / 3), ly: 'Ba cung chiếu về: ' + ba.map(k => ls.cung[k].ten).join(', ') }, m[3]];
      return { muc, tong: Math.round(muc.reduce((s, x) => s + x.diem * x.trong, 0) / 10) };
    });
  }
  // cung: { tên cung: trọng số }, tổng trọng số bằng 1; "Thân" là cung an Thân
  function diemVanDe(ls, diem, cung) {
    return Math.round(Object.entries(cung).reduce((s, [t, w]) => s + w * diem[t === 'Thân' ? ls.than : mod(ls.menh + CUNG.indexOf(t))].tong, 0));
  }

  // Vận hạn của một năm âm lịch trên lá số
  function luuNien(ls, year) {
    const { can, chi } = yearCC(year), loc = LOC_TON[can], tuoi = year - ls.lunar.y + 1;
    const tieuVan = ls.cung.findIndex(c => c.tieuVan === chi);
    const daiVan = ls.cung.findIndex(c => tuoi >= c.daiVan && tuoi < c.daiVan + 10);
    const thang1 = mod(tieuVan - (ls.lunar.m - 1) + ls.h);
    const sao = { 'L. Thái Tuế': chi, 'L. Lộc Tồn': loc, 'L. Kình Dương': mod(loc + 1), 'L. Đà La': mod(loc - 1), 'L. Thiên Mã': THIEN_MA[tamHop(chi)], 'L. Tang Môn': mod(chi + 2), 'L. Bạch Hổ': mod(chi + 8), 'L. Thiên Khốc': mod(6 - chi), 'L. Thiên Hư': mod(6 + chi) };
    const hoa = {};
    TU_HOA[can].forEach((s, i) => { hoa['L. Hóa ' + ['Lộc', 'Quyền', 'Khoa', 'Kỵ'][i]] = ls.at[s]; });
    return { year, ten: yearCC(year).name, tuoi, tieuVan, daiVan, sao: { ...sao, ...hoa }, thang: CHI.map((_, i) => mod(thang1 + i)) };
  }

  // ---------- Cân xương ----------
  const CAN_NAM = [12, 9, 6, 7, 12, 5, 9, 8, 7, 8, 15, 9, 16, 8, 8, 19, 12, 6, 8, 7, 5, 15, 6, 16, 15, 7, 9, 12, 10, 7, 15, 6, 5, 14, 14, 9, 7, 7, 9, 12, 8, 7, 13, 5, 14, 5, 9, 17, 5, 7, 12, 8, 8, 6, 19, 6, 8, 16, 10, 6];
  const CAN_THANG = [6, 7, 18, 9, 5, 16, 9, 15, 18, 8, 9, 5];
  const CAN_NGAY = [5, 10, 8, 15, 16, 15, 8, 16, 8, 16, 9, 17, 8, 17, 10, 8, 9, 18, 5, 15, 10, 9, 8, 9, 15, 18, 7, 8, 16, 6];
  const CAN_GIO = [16, 6, 7, 10, 9, 16, 10, 8, 8, 9, 6, 6];
  function canXuong(jd, hour) {
    const b = birth(jd, hour);
    const phan = [CAN_NAM[index60(b.nam)], CAN_THANG[b.lunar.m - 1], CAN_NGAY[b.lunar.d - 1], CAN_GIO[b.h]];
    return { ...b, phan, tong: phan.reduce((x, y) => x + y) };
  }

  // ---------- Xem tuổi ----------
  const QUAI = { 1: ['Khảm', 'Thủy', 0b010], 2: ['Khôn', 'Thổ', 0b000], 3: ['Chấn', 'Mộc', 0b100], 4: ['Tốn', 'Mộc', 0b011], 6: ['Càn', 'Kim', 0b111], 7: ['Đoài', 'Kim', 0b110], 8: ['Cấn', 'Thổ', 0b001], 9: ['Ly', 'Hỏa', 0b101] };
  // Chỉ số = XOR ba hào (dưới, giữa, trên)
  const BAT_TRACH = ['Phục Vị', 'Sinh Khí', 'Tuyệt Mệnh', 'Ngũ Quỷ', 'Họa Hại', 'Lục Sát', 'Thiên Y', 'Diên Niên'];
  function cungPhi(y, male) {
    let k = mod(male ? 11 - (y % 9) : 4 + (y % 9), 9) || 9;
    if (k === 5) k = male ? 2 : 8;
    const [ten, hanh, hao] = QUAI[k];
    return { ten, hanh, hao };
  }
  function soHanh(a, b) {
    const r = quanHeHanh(a, b);
    const text = { hòa: `${a} và ${b} đồng hành`, sinh: `${a} sinh ${b}`, 'được sinh': `${b} sinh ${a}`, khắc: `${a} khắc ${b}`, 'bị khắc': `${b} khắc ${a}` }[r];
    return { diem: r.includes('sinh') ? 2 : r === 'hòa' ? 1 : 0, text };
  }
  function soCan(a, b) {
    const d = mod(a - b, 10), t = `${CAN[a]} – ${CAN[b]}`;
    if (d === 5) return { diem: 2, text: t + ': tương hợp' };
    if (d === 4 || d === 6) return { diem: 0, text: t + ': xung khắc' };
    return { diem: 1, text: t + ': bình hòa' };
  }
  const HINH = ['0-3', '2-5', '5-8', '1-10', '7-10'];
  function soChi(a, b) {
    const d = mod(a - b), s = mod(a + b), t = `${CHI[a]} – ${CHI[b]}`;
    if (s === 1) return { diem: 2, text: t + ': lục hợp' };
    if (d === 4 || d === 8) return { diem: 2, text: t + ': tam hợp' };
    if (d === 6) return { diem: 0, text: t + ': lục xung' };
    if (s === 7) return { diem: 0, text: t + ': lục hại' };
    if (HINH.includes(Math.min(a, b) + '-' + Math.max(a, b))) return { diem: 0, text: t + ': tương hình' };
    return { diem: 1, text: t + ': bình hòa' };
  }
  function tuoi(y, male) { const c = yearCC(y); return { y, ...c, napAm: napAm(c), phi: cungPhi(y, male) }; }
  function hopTuoi(yNam, yNu) {
    const a = tuoi(yNam, true), b = tuoi(yNu, false), bt = BAT_TRACH[a.phi.hao ^ b.phi.hao];
    const muc = [
      { ten: 'Ngũ hành bản mệnh', ...soHanh(a.napAm.hanh, b.napAm.hanh) }, { ten: 'Thiên can', ...soCan(a.can, b.can) }, { ten: 'Địa chi', ...soChi(a.chi, b.chi) },
      { ten: 'Cung phi bát trạch', diem: ['Sinh Khí', 'Thiên Y', 'Diên Niên', 'Phục Vị'].includes(bt) ? 2 : 0, text: `${a.phi.ten} – ${b.phi.ten}: ${bt}` },
      { ten: 'Ngũ hành cung phi', ...soHanh(a.phi.hanh, b.phi.hanh) }];
    return { a, b, muc, tong: muc.reduce((s, x) => s + x.diem, 0) };
  }
  // Điểm tối đa 12: mỗi bên bố, mẹ ba tiêu chí
  function sinhCon(yBo, yMe, tu, soNam) {
    return Array.from({ length: soNam }, (_, i) => {
      const con = tuoi(tu + i, true);
      const muc = [['Bố', tuoi(yBo, true)], ['Mẹ', tuoi(yMe, false)]].map(([ai, p]) => ({ ai, muc: [soHanh(p.napAm.hanh, con.napAm.hanh), soCan(p.can, con.can), soChi(p.chi, con.chi)] }));
      return { con, muc, tong: muc.flatMap(x => x.muc).reduce((s, x) => s + x.diem, 0) };
    });
  }
  const HOANG_OC = ['Nhất Cát', 'Nhì Nghi', 'Tam Địa Sát', 'Tứ Tấn Tài', 'Ngũ Thọ Tử', 'Lục Hoang Ốc'];
  function lamNha(yChu, year) {
    const t = year - yChu + 1, chi = mod(yChu + 8), kl = { 1: 'thân', 3: 'thê', 6: 'tử', 8: 'lục súc' }[t % 9];
    const ho = HOANG_OC[mod(Math.floor(t / 10) - 1 + (t % 10), 6)];
    const tamTai = mod(mod(year + 8) - [2, 11, 8, 5][tamHop(chi)]) < 3;
    const pham = [kl && 'Kim Lâu', /Sát|Thọ|Lục/.test(ho) && 'Hoang Ốc', tamTai && 'Tam Tai'].filter(Boolean);
    return { year, ten: yearCC(year).name, tuoi: t, kimLau: kl, hoangOc: ho, tamTai, pham };
  }

  // ---------- Xem ngày ----------
  const TRUC = ['Kiến', 'Trừ', 'Mãn', 'Bình', 'Định', 'Chấp', 'Phá', 'Nguy', 'Thành', 'Thu', 'Khai', 'Bế'];
  const SAO28 = ['Giác', 'Cang', 'Đê', 'Phòng', 'Tâm', 'Vĩ', 'Cơ', 'Đẩu', 'Ngưu', 'Nữ', 'Hư', 'Nguy', 'Thất', 'Bích', 'Khuê', 'Lâu', 'Vị', 'Mão', 'Tất', 'Chủy', 'Sâm', 'Tỉnh', 'Quỷ', 'Liễu', 'Tinh', 'Trương', 'Dực', 'Chẩn'];
  const SAO28_TOT = ['Giác', 'Phòng', 'Vĩ', 'Cơ', 'Đẩu', 'Thất', 'Bích', 'Lâu', 'Vị', 'Tất', 'Sâm', 'Tỉnh', 'Trương', 'Chẩn'];
  const THAN12 = ['Thanh Long', 'Minh Đường', 'Thiên Hình', 'Chu Tước', 'Kim Quỹ', 'Bảo Quang', 'Bạch Hổ', 'Ngọc Đường', 'Thiên Lao', 'Nguyên Vũ', 'Tư Mệnh', 'Câu Trận'];
  const HOANG_DAO = [0, 1, 4, 5, 7, 10];
  const LUC_DIEU = ['Đại An', 'Lưu Niên', 'Tốc Hỷ', 'Xích Khẩu', 'Tiểu Cát', 'Không Vong'];
  const GIO_LTP = ['Không Vong', 'Đại An', 'Tốc Hỷ', 'Lưu Niên', 'Xích Khẩu', 'Tiểu Cát'];
  const THO_TU = [10, 4, 11, 5, 0, 6, 1, 7, 2, 8, 3, 9];
  const DUONG_CONG = ['13/1', '11/2', '9/3', '7/4', '5/5', '3/6', '8/7', '29/7', '27/8', '25/9', '23/10', '21/11', '19/12'];
  // Thần trực ngày theo chi tháng, hoặc trực giờ theo chi ngày
  const than12 = (moc, chi) => mod(chi - mod(moc - 2, 6) * 2);

  function ngay(jd) {
    const l = jdToLunar(jd), c = dayCC(jd), tk = Math.floor(sunLongitude(jd + 1) / 15), tietChi = mod(Math.floor((tk + 3) / 2) + 2);
    const th = than12(mod(l.m + 1), c.chi), sao = SAO28[mod(jd + 11, 28)];
    const ky = [];
    if ([3, 7, 13, 18, 22, 27].includes(l.d)) ky.push('Tam Nương');
    if ([5, 14, 23].includes(l.d)) ky.push('Nguyệt Kỵ');
    if (THO_TU[l.m - 1] === c.chi) ky.push('Thọ Tử');
    if (DUONG_CONG.includes(l.d + '/' + l.m)) ky.push('Dương Công Kỵ');
    return {
      jd, solar: jdToDate(jd), thu: mod(jd + 1, 7), lunar: l, ngay: c, thang: monthCC(l.m, l.y), nam: yearCC(l.y), napAm: napAm(c),
      tietKhi: TIET_KHI[tk], truc: TRUC[mod(c.chi - tietChi)], sao, saoTot: SAO28_TOT.includes(sao), than: THAN12[th], hoangDao: HOANG_DAO.includes(th),
      lucDieu: LUC_DIEU[(l.m + l.d - 2) % 6], ky,
      hyThan: ['Đông Bắc', 'Tây Bắc', 'Tây Nam', 'Nam', 'Đông Nam'][c.can % 5],
      taiThan: ['Đông Nam', 'Đông Nam', 'Đông', 'Đông', 'Bắc', 'Nam', 'Tây Nam', 'Tây Nam', 'Tây', 'Tây Bắc'][c.can],
      xung: [4, 6].map(k => cc(mod(c.can + k, 10), mod(c.chi + 6)).name),
      gio: CHI.map((ten, i) => ({ ten, tu: mod(i * 2 - 1, 24), den: i * 2 + 1, hoangDao: HOANG_DAO.includes(than12(c.chi, i)), xuatHanh: GIO_LTP[(l.m + l.d + i - 1) % 6] })),
    };
  }
  // viec = { tot: [trực hợp], ky: [trực kỵ] }; tuoiChi = chi năm sinh của người liên quan
  function chamNgay(n, viec, tuoiChi = []) {
    const ly = [];
    let diem = 0;
    const add = (p, text) => { diem += p; ly.push({ tot: p > 0, text }); };
    add(n.hoangDao ? 2 : -2, `${n.than} ${n.hoangDao ? 'hoàng đạo' : 'hắc đạo'}`);
    if (viec.tot.includes(n.truc)) add(2, `trực ${n.truc} hợp việc`);
    if (viec.ky.includes(n.truc)) add(-3, `trực ${n.truc} kỵ việc`);
    add(n.saoTot ? 1 : -1, `sao ${n.sao}`);
    n.ky.forEach(k => add(-3, `phạm ${k}`));
    [...new Set(tuoiChi)].forEach(c => {
      const d = mod(c - n.ngay.chi);
      if (d === 6) add(-6, `xung tuổi ${CHI[c]}`);
      else if (d === 4 || d === 8 || mod(c + n.ngay.chi) === 1) add(1, `hợp tuổi ${CHI[c]}`);
    });
    return { n, diem, ly, loai: diem >= 4 ? 'Rất tốt' : diem >= 2 ? 'Tốt' : diem >= 0 ? 'Dùng được' : 'Nên tránh' };
  }

  return { CAN, CHI, CUNG, NAP_AM, HANH, mod, jdFromDate, jdToDate, solarToJd, jdToLunar, lunarToJd, yearCC, dayCC, napAm, quanHeHanh, canHanh, birth, laSo, chamDiem, diemVanDe, luuNien, canXuong, cungPhi, tuoi, hopTuoi, sinhCon, lamNha, ngay, chamNgay };
})();
if (typeof module !== 'undefined') module.exports = Engine;
