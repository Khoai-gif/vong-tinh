// Nội dung luận giải, viết riêng cho trang này dựa trên ý nghĩa truyền thống của cung và sao.
const Data = (() => {
  // khoa: trường lời luận dùng trong CHINH_TINH. Bốn cung về con người dùng chung trường "nguoi".
  const CUNG = {
    'Mệnh': { khoa: 'menh', tom: 'Con người bạn', mo: 'Cung gốc của lá số: tính cách, khí chất, năng lực bẩm sinh. Mệnh nói nhiều về nửa đầu đời, sau khoảng 30 tuổi xem thêm cung an Thân.' },
    'Phụ Mẫu': { khoa: 'nguoi', tom: 'Cha mẹ', mo: 'Quan hệ với cha mẹ và người bề trên, sự nâng đỡ lúc nhỏ, nền nếp gia đình.' },
    'Phúc Đức': { khoa: 'phuc', tom: 'Phúc phần, nội tâm', mo: 'Phúc ấm dòng họ và đời sống tinh thần. Cung này được coi như gốc rễ, đỡ cho các cung khác khi gặp vận khó.' },
    'Điền Trạch': { khoa: 'dien', tom: 'Nhà đất', mo: 'Nơi ở, bất động sản, tài sản thừa kế và khả năng giữ của.' },
    'Quan Lộc': { khoa: 'quan', tom: 'Sự nghiệp', mo: 'Nghề nghiệp, môi trường làm việc, học hành và đường thăng tiến.' },
    'Nô Bộc': { khoa: 'nguoi', tom: 'Bạn bè, cộng sự', mo: 'Bạn bè, đồng nghiệp, cấp dưới và chất lượng các mối hợp tác.' },
    'Thiên Di': { khoa: 'di', tom: 'Ra ngoài', mo: 'Khi rời nhà: đi xa, giao tiếp xã hội, cách người ngoài nhìn bạn. Cung này luôn đối chiếu với Mệnh.' },
    'Tật Ách': { khoa: 'tat', tom: 'Sức khỏe, trở ngại', mo: 'Thể trạng theo quan niệm xưa và cách bạn vượt trở ngại. Đây không phải chẩn đoán y khoa.' },
    'Tài Bạch': { khoa: 'tai', tom: 'Tiền bạc', mo: 'Cách kiếm tiền, giữ tiền và thái độ với vật chất.' },
    'Tử Tức': { khoa: 'nguoi', tom: 'Con cái', mo: 'Duyên với con cái, tính nết của con và cách bạn chăm sóc lớp sau.' },
    'Phu Thê': { khoa: 'phu', tom: 'Hôn nhân', mo: 'Kiểu người bạn đời, nhịp sống lứa đôi và điều cần vun đắp.' },
    'Huynh Đệ': { khoa: 'nguoi', tom: 'Anh chị em', mo: 'Tình cảm và sự hỗ trợ giữa anh chị em, rộng ra là bạn thân như ruột thịt.' },
  };

  const CHINH_TINH = {
    'Tử Vi': { hanh: 'Thổ', tom: 'Sao đứng đầu, chủ uy tín và khả năng quy tụ.',
      menh: 'Bạn có dáng dấp người cầm trịch: tự trọng, điềm đạm, thích tự quyết. Mặt trái là khó nhận sai và dễ thấy cô đơn giữa đám đông.',
      nguoi: 'Người trong cung này có vị thế hoặc cá tính mạnh, muốn được tôn trọng. Nhường họ vai chính ở chuyện nhỏ thì việc lớn dễ thuận.',
      phuc: 'Nội tâm vững, gặp khó thường có người lớn đỡ. Nên giữ nếp thờ kính, sum họp gia đình.', dien: 'Hợp nhà cao ráo, khu trung tâm. Có khả năng tạo dựng cơ ngơi đứng tên mình.',
      quan: 'Hợp vai trò quản lý, điều phối, việc cần uy tín cá nhân. Có trợ thủ giỏi thì tiến xa.', di: 'Ra ngoài được nể trọng, dễ gặp người có địa vị.',
      tat: 'Sức bền khá, hay gặp cách gỡ khi nguy. Để ý tiêu hóa và thói ôm việc.', tai: 'Tiền đến từ vị trí và uy tín. Chi cho thể diện khá nhiều, nên đặt ngân sách.', phu: 'Bạn đời có chính kiến, tháo vát. Hai người cần chia rõ quyền quyết định.' },
    'Thiên Cơ': { hanh: 'Mộc', tom: 'Sao của mưu trí, tính toán và sự thay đổi.',
      menh: 'Đầu óc nhanh, ham học, giỏi sắp xếp. Bạn nghĩ nhiều hơn nói, và đôi khi nghĩ quá nhiều đến mức chậm quyết.',
      nguoi: 'Người trong cung này lanh lợi, khéo léo nhưng hay đổi ý. Nói chuyện bằng lý lẽ hiệu quả hơn ra lệnh.',
      phuc: 'Tâm trí luôn chuyển động; cần khoảng lặng để nghỉ thật sự. Hợp đọc sách, thiền, trồng cây.', dien: 'Hay đổi chỗ ở hoặc sửa sang. Hợp nơi nhiều cây xanh.',
      quan: 'Hợp kế hoạch, công nghệ, giáo dục, phân tích, nghề cần kỹ thuật tinh.', di: 'Đi nhiều, càng đi càng có ý tưởng. Dễ thích nghi nơi mới.',
      tat: 'Dễ căng thẳng, mất ngủ vì lo nghĩ. Giữ giờ ngủ là việc đầu tiên nên làm.', tai: 'Kiếm tiền bằng chất xám, nhiều nguồn nhỏ. Tránh đổi chiến lược liên tục.', phu: 'Bạn đời thông minh, vui chuyện. Mối quan hệ cần sự mới mẻ để bền.' },
    'Thái Dương': { hanh: 'Hỏa', tom: 'Mặt trời: danh tiếng, sự quang minh, cho đi.',
      menh: 'Thẳng thắn, nhiệt tình, ưa giúp người và cần được công nhận. Sáng sủa thì nổi bật; mờ tối thì vất vả mà ít người hay.',
      nguoi: 'Người trong cung này rộng rãi, nóng ấm, đôi lúc áp đặt. Họ cần một lời ghi nhận rõ ràng.',
      phuc: 'Sống hướng ngoại, thấy vui khi có ích. Cẩn thận kẻo cho đi đến kiệt sức.', dien: 'Hợp nhà nhiều ánh sáng, mặt tiền thoáng.',
      quan: 'Hợp việc trước công chúng: giảng dạy, truyền thông, hành chính, năng lượng.', di: 'Dễ có tiếng khi ra ngoài, gặp quý nhân nam giới.',
      tat: 'Để ý mắt, huyết áp và sự quá tải. Nên khám định kỳ thay vì gắng chịu.', tai: 'Danh đi trước, lợi theo sau. Tiền vào ra đều mạnh tay.', phu: 'Bạn đời năng nổ, ham việc. Dành thời gian riêng cho nhau quan trọng hơn quà cáp.' },
    'Vũ Khúc': { hanh: 'Kim', tom: 'Sao tài chính: cứng cỏi, thực tế, dứt khoát.',
      menh: 'Bạn nói ít làm nhiều, chịu được áp lực, giỏi chuyện tiền nong. Sự cứng rắn đôi khi khiến người thân thấy xa cách.',
      nguoi: 'Người trong cung này thật thà, khô khan, trọng chữ tín. Họ thương bằng việc làm hơn lời nói.',
      phuc: 'Tự lực là chính, về sau vững. Cần học cách chia sẻ cảm xúc.', dien: 'Có duyên tích lũy nhà đất nhờ kỷ luật tiết kiệm.',
      quan: 'Hợp tài chính, kỹ thuật, cơ khí, quân đội, kinh doanh có sổ sách rõ ràng.', di: 'Ra ngoài làm ăn thuận hơn giao du. Người ngoài nể vì giữ lời.',
      tat: 'Để ý hô hấp và xương khớp, tránh làm việc quá sức kéo dài.', tai: 'Vị trí rất hợp với sao này: kiếm được, giữ được, càng bền càng dày.', phu: 'Tình cảm cần thời gian. Kết hôn chín chắn, tài chính minh bạch thì êm.' },
    'Thiên Đồng': { hanh: 'Thủy', tom: 'Sao phúc: hiền hòa, trẻ trung, ưa thay đổi.',
      menh: 'Dễ mến, nhân hậu, biết hưởng thụ niềm vui nhỏ. Điểm yếu là thiếu kiên trì và ngại va chạm.',
      nguoi: 'Người trong cung này vui tính, mềm lòng, đôi khi trẻ con. Bầu không khí nhẹ nhàng giữ chân họ.',
      phuc: 'Được hưởng phúc, dễ tìm lại bình an sau sóng gió.', dien: 'Nhà cửa thay đổi lúc đầu, về sau mới ổn. Hợp nơi gần nước.',
      quan: 'Hợp dịch vụ, chăm sóc, trẻ em, ẩm thực, sáng tạo. Ít hợp môi trường tranh đấu gay gắt.', di: 'Đi đâu cũng có bạn, được giúp nhờ sự dễ gần.',
      tat: 'Để ý cân nặng, tiêu hóa và thói quen ăn uống tùy hứng.', tai: 'Tiền tăng dần theo tuổi, thường từ tay trắng. Cần người nhắc chuyện tiết kiệm.', phu: 'Lứa đôi vui vẻ như bạn bè. Chuyện nghiêm túc nên nói sớm, đừng né.' },
    'Liêm Trinh': { hanh: 'Hỏa', tom: 'Nguyên tắc và đam mê cùng trong một sao.',
      menh: 'Bạn nghiêm khắc, có lửa, yêu ghét rạch ròi. Biết dùng kỷ luật để giữ cảm xúc thì rất nên việc.',
      nguoi: 'Người trong cung này ngay thẳng, nóng nảy, coi trọng ranh giới. Đùa quá trớn dễ mất lòng.',
      phuc: 'Nội tâm mạnh và nhiều giằng co. Vận động thể chất giúp cân bằng.', dien: 'Giấy tờ nhà đất cần kỹ từng chữ. Tự gây dựng chắc hơn chờ thừa kế.',
      quan: 'Hợp pháp lý, kiểm soát, kỹ thuật, ngoại giao, nơi có quy tắc rõ.', di: 'Ra ngoài sắc sảo, dễ gây ấn tượng và cũng dễ gây tranh cãi.',
      tat: 'Để ý tim mạch, viêm nóng trong người. Tránh thức khuya và chất kích thích.', tai: 'Kiếm tiền trong cạnh tranh. Rõ ràng hợp đồng thì tránh được rắc rối.', phu: 'Tình cảm mãnh liệt, dễ ghen. Tôn trọng riêng tư là chìa khóa.' },
    'Thiên Phủ': { hanh: 'Thổ', tom: 'Kho của: bao dung, giữ gìn, ổn định.',
      menh: 'Điềm tĩnh, rộng lượng, biết lo xa. Bạn giỏi giữ hơn giỏi phá, nên đôi khi bỏ lỡ cơ hội vì quá thận trọng.',
      nguoi: 'Người trong cung này chín chắn, đáng dựa vào, hơi bảo thủ.', phuc: 'Phúc dày, sống thong thả, được che chở lúc khó.',
      dien: 'Vị trí đẹp cho nhà đất: có của để dành, giữ được tài sản gia đình.', quan: 'Hợp quản trị, ngân hàng, hành chính, kho vận, vai trò hậu phương then chốt.',
      di: 'Ra ngoài được tin cậy, đi xa vẫn chu toàn.', tat: 'Thể trạng khá, hồi phục tốt. Để ý dạ dày và lười vận động.', tai: 'Tài chính vững, chi tiêu có kế hoạch. Hợp tích sản dài hạn.', phu: 'Bạn đời đảm đang, biết vun vén. Đừng để sự yên ổn thành nhàm chán.' },
    'Thái Âm': { hanh: 'Thủy', tom: 'Mặt trăng: tinh tế, của chìm, nữ tính.',
      menh: 'Nhạy cảm, tinh ý, có gu và ưa sự yên tĩnh. Bạn hay giữ chuyện trong lòng, cần một người thật sự biết nghe.',
      nguoi: 'Người trong cung này dịu dàng, kín đáo, dễ tủi. Để ý giọng điệu khi góp ý.', phuc: 'Đời sống tinh thần phong phú, hợp nghệ thuật. Phúc thường đến từ phía nữ.',
      dien: 'Rất hợp: duyên mua nhà, đất cát sinh lời âm thầm.', quan: 'Hợp thiết kế, kế toán, bất động sản, y tế, nghiên cứu, làm việc độc lập.',
      di: 'Ra ngoài gặp quý nhân nữ. Hợp nơi yên, ít hợp chốn ồn ã.', tat: 'Để ý giấc ngủ, mắt và nội tiết. Tâm trạng ảnh hưởng rõ tới sức khỏe.', tai: 'Tích tiểu thành đại, có khoản để dành ít ai biết.', phu: 'Bạn đời tình cảm, chu đáo. Những cử chỉ nhỏ đều đặn giữ lửa tốt nhất.' },
    'Tham Lang': { hanh: 'Thủy', tom: 'Khát vọng: đa tài, ham trải nghiệm.',
      menh: 'Nhiều tài lẻ, giao thiệp rộng, muốn thử mọi thứ. Chọn được một mục tiêu đủ lớn thì năng lượng ấy thành thành tựu.',
      nguoi: 'Người trong cung này hoạt bát, lôi cuốn, khó đoán. Nên rõ ràng về kỳ vọng.', phuc: 'Ham vui, khó ngồi yên. Học một bộ môn lâu dài giúp tâm lắng lại.',
      dien: 'Nhà đất lúc có lúc không, về sau mới giữ được. Tránh mua theo hứng.', quan: 'Hợp kinh doanh, giải trí, ẩm thực, làm đẹp, đối ngoại.', di: 'Giỏi xã giao, đi đâu cũng có mối quen.',
      tat: 'Để ý gan, thận và tiệc tùng quá độ.', tai: 'Tiền đến nhanh nhờ quan hệ và cơ hội, đi cũng nhanh. Nên khóa một phần vào tích lũy.', phu: 'Bạn đời cuốn hút. Sự chung thủy cần được nói thành cam kết.' },
    'Cự Môn': { hanh: 'Thủy', tom: 'Cửa lớn: lời nói, tranh biện, điều khuất.',
      menh: 'Giỏi lý lẽ, hay đặt câu hỏi và nhìn ra chỗ sai. Dùng lời để xây thì được trọng, dùng để hơn thua thì lắm thị phi.',
      nguoi: 'Người trong cung này thẳng miệng, đa nghi, nhưng góp ý thường đúng. Tránh cãi lúc nóng.', phuc: 'Hay nghĩ điều chưa xảy ra. Viết ra giấy giúp nhẹ đầu.',
      dien: 'Kiểm tra kỹ tranh chấp, lối đi chung, giấy tờ trước khi mua.', quan: 'Hợp luật, giảng dạy, bán hàng, truyền thông, tư vấn, nghiên cứu.', di: 'Ra ngoài nhờ khéo nói mà nên việc, cũng vì lời mà mất lòng.',
      tat: 'Để ý dạ dày, răng miệng, cổ họng.', tai: 'Kiếm tiền bằng lời nói và chuyên môn. Cho vay phải có giấy tờ.', phu: 'Dễ cãi vặt. Quy ước không nhắc chuyện cũ sẽ giúp nhiều.' },
    'Thiên Tướng': { hanh: 'Thủy', tom: 'Ấn tín: chính trực, chỉn chu, ưa giúp đỡ.',
      menh: 'Bạn công bằng, coi trọng hình thức và chữ tín, hay đứng ra giúp người. Đôi khi nể nang nên nhận cả việc không phải của mình.',
      nguoi: 'Người trong cung này tử tế, có trách nhiệm, thích sự tươm tất.', phuc: 'Sống ngay thẳng nên ít lo. Có người đỡ đầu lúc cần.', dien: 'Nhà cửa gọn đẹp, giấy tờ minh bạch. Tài sản tăng đều.',
      quan: 'Hợp vai trò phó tướng đắc lực, nhân sự, hành chính, y tế, thời trang.', di: 'Ra ngoài được tiếp đón, có phong thái.', tat: 'Để ý da, tiết niệu và chế độ ăn.', tai: 'Thu nhập ổn định, chi cho ăn mặc kha khá.', phu: 'Bạn đời lịch sự, biết điều. Hôn nhân bền nhờ tôn trọng nhau.' },
    'Thiên Lương': { hanh: 'Mộc', tom: 'Sao che chở: đạo đức, kinh nghiệm, tuổi thọ.',
      menh: 'Già dặn, nhân hậu, thích chỉ bảo và bênh người yếu. Cẩn thận kẻo lời khuyên thành giáo huấn.',
      nguoi: 'Người trong cung này đứng đắn, biết lo, hơi khó tính.', phuc: 'Gốc phúc tốt, gặp nạn thường có đường gỡ.', dien: 'Có duyên với nhà cũ, đất tổ tiên.',
      quan: 'Hợp y dược, giáo dục, pháp luật, công tác xã hội, cố vấn.', di: 'Ra ngoài gặp người lớn tuổi giúp. Hợp đi học, đi làm thiện nguyện.', tat: 'Khả năng hồi phục tốt. Duy trì khám định kỳ và nếp sống điều độ.', tai: 'Không ham làm giàu nhanh, đủ đầy nhờ chuyên môn lâu năm.', phu: 'Bạn đời chín chắn, có thể chênh tuổi hoặc chênh tính. Bao dung là nền.' },
    'Thất Sát': { hanh: 'Kim', tom: 'Tướng trận: quyết liệt, độc lập, chịu thử thách.',
      menh: 'Dám nghĩ dám làm, không ưa bị gò bó. Đời nhiều khúc ngoặt, mỗi lần vượt qua lại cứng cáp hơn.',
      nguoi: 'Người trong cung này mạnh mẽ, ít nói, thích tự lập. Giữ khoảng cách vừa phải thì hòa.', phuc: 'Khó ngồi yên, tự tạo phúc bằng nỗ lực. Cần chỗ xả áp lực.',
      dien: 'Tự tay gây dựng; đầu đời ít nhờ được. Tránh vay quá sức để mua.', quan: 'Hợp khởi nghiệp, quân đội, kỹ thuật, thể thao, việc nhiều áp lực.', di: 'Đi xa lập nghiệp hợp hơn ở gần. Cẩn thận khi đi lại.',
      tat: 'Để ý chấn thương, hô hấp. Khởi động kỹ khi tập luyện.', tai: 'Được mất theo từng đợt lớn. Luôn giữ quỹ dự phòng.', phu: 'Hai cá tính mạnh. Kết hôn muộn và cho nhau không gian thường tốt hơn.' },
    'Phá Quân': { hanh: 'Thủy', tom: 'Phá cũ dựng mới: táo bạo, biến động.',
      menh: 'Ghét lối mòn, gan dạ, sẵn sàng làm lại từ đầu. Trước khi đập bỏ, hãy chắc rằng đã có bản vẽ mới.',
      nguoi: 'Người trong cung này phóng khoáng, thất thường. Đừng ép họ vào khuôn.', phuc: 'Đời sống tinh thần nhiều sóng. Một nếp sinh hoạt cố định sẽ là mỏ neo.',
      dien: 'Hay bán đi mua lại, sửa sang. Về sau mới ổn định.', quan: 'Hợp đổi mới, xây dựng, vận tải, kỹ thuật, tái cấu trúc.', di: 'Đi nhiều, gặp nhiều bất ngờ, có cơ hội lớn nơi xa.',
      tat: 'Để ý tiết niệu, chấn thương. Tránh mạo hiểm không cần thiết.', tai: 'Tiêu trước kiếm sau, dòng tiền lên xuống. Nên tách riêng tiền vốn và tiền sống.', phu: 'Tình cảm nhiều thử thách. Đồng lòng trước thay đổi thì lại rất bền.' },
  };

  // tên: hành | sắc thái (c cát, h hung, t trung tính) | nhóm | ý nghĩa
  const raw = `
Tả Phù|Thổ|c|Trợ tinh|Trợ thủ thẳng thắn: thêm người giúp, thêm sức làm việc.
Hữu Bật|Thổ|c|Trợ tinh|Trợ thủ khéo léo: có người đỡ phía sau, giỏi dàn xếp.
Văn Xương|Kim|c|Văn tinh|Học hành, thi cử, câu chữ mạch lạc.
Văn Khúc|Thủy|c|Văn tinh|Tài ăn nói, năng khiếu nghệ thuật.
Thiên Khôi|Hỏa|c|Quý tinh|Quý nhân lộ mặt, hợp thi cử và vị trí đứng đầu.
Thiên Việt|Hỏa|c|Quý tinh|Quý nhân âm thầm, hay được giúp đúng lúc.
Lộc Tồn|Thổ|c|Lộc tinh|Của cải bền, biết giữ gìn; hơi khép kín.
Hóa Lộc|Mộc|c|Tứ hóa|Dòng chảy tài lộc và thiện cảm, việc dễ trôi.
Hóa Quyền|Mộc|c|Tứ hóa|Thêm quyền chủ động, quyết đoán, cũng thêm áp lực.
Hóa Khoa|Mộc|c|Tứ hóa|Danh thơm, học vấn, có khả năng giải bớt rắc rối.
Hóa Kỵ|Thủy|h|Tứ hóa|Điểm vướng mắc và ám ảnh; chỗ cần kiên nhẫn nhất trên lá số.
Kình Dương|Kim|h|Sát tinh|Va chạm, cạnh tranh, nóng vội; đắc địa thì thành sức bật.
Đà La|Kim|h|Sát tinh|Trì hoãn, lòng vòng; đắc địa thì thành sự lì đòn.
Hỏa Tinh|Hỏa|h|Sát tinh|Bùng nổ, nôn nóng, việc đến bất ngờ.
Linh Tinh|Hỏa|h|Sát tinh|Âm ỉ, dồn nén, lo ngầm.
Địa Không|Hỏa|h|Sát tinh|Hụt hẫng vật chất, nhưng mở ra tư duy khác lạ.
Địa Kiếp|Hỏa|h|Sát tinh|Biến động, hao tán; nhắc nên phòng xa.
Thiên Mã|Hỏa|c|Trợ tinh|Di chuyển, năng động, thay đổi đem lại cơ hội.
Đào Hoa|Mộc|t|Đào hoa|Duyên dáng, được yêu mến, dễ vướng chuyện tình cảm.
Hồng Loan|Thủy|c|Đào hoa|Duyên cưới hỏi, tin vui tình cảm.
Thiên Hỷ|Thủy|c|Đào hoa|Vui vẻ, hỷ sự, gần gũi trẻ nhỏ.
Thiên Riêu|Thủy|t|Đào hoa|Lãng mạn, trực giác mạnh, dễ buông theo cảm xúc.
Thiên Y|Thủy|c|Phúc tinh|Duyên với y dược, gặp thầy gặp thuốc.
Hoa Cái|Kim|t|Đài các|Phong thái riêng, yêu nghệ thuật và tâm linh, thích một mình.
Long Trì|Thủy|c|Đài các|Thanh nhã, có khiếu thẩm mỹ, nhà cửa đẹp.
Phượng Các|Mộc|c|Đài các|Tươi tắn, ưa cái đẹp, tiếng tốt.
Tam Thai|Thủy|c|Đài các|Thêm bậc thang cho địa vị, nhà cửa.
Bát Tọa|Mộc|c|Đài các|Thêm chỗ dựa vững cho địa vị.
Ân Quang|Mộc|c|Quý tinh|Ơn trên, được người giúp vì mến.
Thiên Quý|Thổ|c|Quý tinh|Sống có trước có sau nên được quý trọng.
Thai Phụ|Kim|c|Văn tinh|Bằng cấp, sự ghi nhận chính thức.
Phong Cáo|Thổ|c|Văn tinh|Khen thưởng, giấy khen, danh vị.
Quốc Ấn|Thổ|c|Quý tinh|Con dấu, sự tin cậy giao quyền.
Đường Phù|Mộc|c|Đài các|Đường bệ, nhà cửa khang trang.
Thiên Quan|Hỏa|c|Phúc tinh|Phúc đến từ lòng thành và việc nghĩa.
Thiên Phúc|Hỏa|c|Phúc tinh|Nhân hậu, gặp may lúc ngặt.
Thiên Đức|Hỏa|c|Phúc tinh|Đức độ, làm dịu điều xấu.
Nguyệt Đức|Hỏa|c|Phúc tinh|Dịu dàng, được phù trợ, hóa giải thị phi.
Long Đức|Thủy|c|Phúc tinh|Ngay thẳng, được che chở.
Phúc Đức|Thổ|c|Phúc tinh|Phúc lành từ nếp sống thiện.
Giải Thần|Mộc|c|Phúc tinh|Tháo gỡ khó khăn, việc căng được nới.
Thiên Giải|Hỏa|c|Phúc tinh|Gỡ rối từ bên trên, gặp dữ hóa nhẹ.
Địa Giải|Thổ|c|Phúc tinh|Gỡ rối chuyện đất cát, đời thường.
Thiên Thọ|Thổ|c|Phúc tinh|Bền bỉ, điềm đạm, tốt cho tuổi già.
Thiên Tài|Thổ|t|Trợ tinh|Tài năng riêng, hợp vị trí thì phát huy.
Cô Thần|Thổ|h|Cô quả|Thích độc lập, có lúc cô đơn.
Quả Tú|Thổ|h|Cô quả|Khép lòng, kén chọn, giữ của giỏi.
Thiên Khốc|Thủy|h|Bại tinh|Nỗi buồn, nhạy cảm; sau gian khó mới thành danh.
Thiên Hư|Thủy|h|Bại tinh|Lo xa, hụt hơi, chóng mệt.
Thiên Hình|Hỏa|t|Hình tinh|Kỷ luật, nguyên tắc; hợp y khoa, pháp luật, kỹ thuật.
Kiếp Sát|Hỏa|h|Sát tinh|Trở ngại đột ngột, cần cẩn trọng.
Phá Toái|Hỏa|h|Bại tinh|Đổ vỡ nhỏ, hao lặt vặt.
Thiên Không|Hỏa|h|Sát tinh|Kế hoạch dễ hẫng giữa chừng, bù lại óc sáng tạo.
Lưu Hà|Thủy|h|Hình tinh|Cẩn thận sông nước, đường sá.
Đẩu Quân|Hỏa|t|Hình tinh|Nghiêm nghị, kín kẽ, giữ phép tắc.
Thiên Thương|Thổ|h|Hình tinh|Điểm hao tổn cố định tại cung Nô Bộc, nhắc chọn bạn.
Thiên Sứ|Thủy|h|Hình tinh|Điểm nhắc giữ sức khỏe, cố định tại cung Tật Ách.
Thiên La|Thổ|t|Hình tinh|Lưới trời tại Thìn: gò bó, buộc phải bền chí.
Địa Võng|Thổ|t|Hình tinh|Lưới đất tại Tuất: gò bó, buộc phải bền chí.
Bác Sĩ|Thủy|c|Vòng Lộc Tồn|Thông minh, ham hiểu biết.
Lực Sĩ|Hỏa|c|Vòng Lộc Tồn|Có sức, có uy, gánh vác được.
Thanh Long|Thủy|c|Vòng Lộc Tồn|Tin vui, uyển chuyển, hanh thông.
Tiểu Hao|Hỏa|h|Vòng Lộc Tồn|Tiêu vặt, dịch chuyển nhỏ.
Tướng Quân|Mộc|t|Vòng Lộc Tồn|Can đảm, ưa dẫn đầu, nóng tính.
Tấu Thư|Kim|c|Vòng Lộc Tồn|Giấy tờ, lời văn, tiếng nói được lắng nghe.
Phi Liêm|Hỏa|t|Vòng Lộc Tồn|Nhanh nhẹn, việc đến gấp, dễ có lời ra tiếng vào.
Hỷ Thần|Hỏa|c|Vòng Lộc Tồn|Niềm vui, hỷ sự.
Bệnh Phù|Thổ|h|Vòng Lộc Tồn|Mệt mỏi, cần nghỉ ngơi.
Đại Hao|Hỏa|h|Vòng Lộc Tồn|Chi lớn, thay đổi mạnh; tiêu đúng chỗ thì thành đầu tư.
Phục Binh|Hỏa|h|Vòng Lộc Tồn|Cạnh tranh ngầm, nên kín tiếng.
Quan Phủ|Hỏa|h|Vòng Lộc Tồn|Giấy tờ, tranh cãi pháp lý cần rõ ràng.
Thái Tuế|Hỏa|t|Vòng Thái Tuế|Chính danh, lý lẽ, trách nhiệm; dễ vướng lời qua tiếng lại.
Thiếu Dương|Hỏa|c|Vòng Thái Tuế|Sáng ý, nhanh nhạy, có người giúp.
Tang Môn|Mộc|h|Vòng Thái Tuế|Ưu tư, việc buồn; nhắc quan tâm người thân.
Thiếu Âm|Thủy|c|Vòng Thái Tuế|Mềm mỏng, chi tiết, được nữ giới giúp.
Quan Phù|Hỏa|t|Vòng Thái Tuế|Suy xét, lý luận, dễ dính giấy tờ.
Tử Phù|Kim|h|Vòng Thái Tuế|Trì trệ, việc cũ cần khép lại.
Tuế Phá|Hỏa|h|Vòng Thái Tuế|Chống đối, phá lệ, thay đổi bất ngờ.
Bạch Hổ|Kim|h|Vòng Thái Tuế|Gan góc, áp lực công việc, cẩn thận va chạm.
Điếu Khách|Hỏa|h|Vòng Thái Tuế|Hay nói, hay lo chuyện người; cẩn thận lời.
Trực Phù|Kim|h|Vòng Thái Tuế|Phải nhường nhịn, thiệt trước được sau.`;
  const PHU_TINH = Object.fromEntries(raw.trim().split('\n').map(line => { const [ten, hanh, sac, nhom, nghia] = line.split('|'); return [ten, { hanh, sac, nhom, nghia }]; }));

  const TRANG_SINH = {
    'Tràng Sinh': 'khởi đầu tươi mới, sức sống dồi dào', 'Mộc Dục': 'còn non trẻ, dễ dao động', 'Quan Đới': 'trưởng thành, bắt đầu có vị trí', 'Lâm Quan': 'sung sức, tự lập', 'Đế Vượng': 'đỉnh cao năng lượng', 'Suy': 'chậm lại, nên củng cố',
    'Bệnh': 'yếu sức, cần chăm sóc', 'Tử': 'khép lại một giai đoạn', 'Mộ': 'cất giữ, tích trữ', 'Tuyệt': 'cạn đáy trước khi đổi chiều', 'Thai': 'ấp ủ mầm mới', 'Dưỡng': 'nuôi dưỡng, chuẩn bị',
  };
  const SANG = { M: 'Miếu', V: 'Vượng', Đ: 'Đắc địa', B: 'Bình hòa', H: 'Hãm địa' };

  const NAP_AM = {
    'Hải Trung Kim': 'Vàng dưới đáy biển: tài năng ẩn sâu, kín đáo, cần người phát hiện hoặc thời cơ để lộ ra.', 'Lư Trung Hỏa': 'Lửa trong lò: nhiệt tình có kiểm soát, bền khi được tiếp nhiên liệu.',
    'Đại Lâm Mộc': 'Cây trong rừng lớn: rộng lượng, che chở người khác, mạnh khi có tập thể.', 'Lộ Bàng Thổ': 'Đất ven đường: cứng cỏi, thực tế, chịu được mưa nắng.',
    'Kiếm Phong Kim': 'Thép mũi kiếm: sắc bén, quyết đoán, cần rèn tính nhẫn.', 'Sơn Đầu Hỏa': 'Lửa đầu núi: bừng sáng, khó đoán, thích tự do.',
    'Giản Hạ Thủy': 'Nước khe suối: trong, kín, lúc êm lúc xiết.', 'Thành Đầu Thổ': 'Đất tường thành: trung thành, vững chãi, giỏi bảo vệ.',
    'Bạch Lạp Kim': 'Kim loại đang nung chảy: trong sáng, đang thành hình, cần khuôn tốt.', 'Dương Liễu Mộc': 'Cây dương liễu: mềm mại, thích nghi giỏi, nặng tình.',
    'Tuyền Trung Thủy': 'Nước trong nguồn: dồi dào, điềm tĩnh, cho đi không cạn.', 'Ốc Thượng Thổ': 'Đất trên mái (ngói): đã qua lửa, đáng tin, che chở gia đình.',
    'Tích Lịch Hỏa': 'Lửa sấm sét: bùng nổ, mạnh mẽ, tạo bước ngoặt.', 'Tùng Bách Mộc': 'Cây tùng bách: kiên định, càng rét càng xanh.',
    'Trường Lưu Thủy': 'Dòng nước dài: bền bỉ, đi xa, nhiều mối giao lưu.', 'Sa Trung Kim': 'Vàng lẫn trong cát: cần sàng lọc, thành công đến sau rèn giũa.',
    'Sơn Hạ Hỏa': 'Lửa chân núi: ấm áp, lặng lẽ, sáng nhất lúc chiều tà.', 'Bình Địa Mộc': 'Cây đồng bằng: hiền hòa, hữu dụng, cần đất lành.',
    'Bích Thượng Thổ': 'Đất trên vách: cần chỗ dựa, dựa đúng chỗ thì rất chắc.', 'Kim Bạch Kim': 'Vàng lá: tinh xảo, ưa cái đẹp, hợp tô điểm cho việc lớn.',
    'Phúc Đăng Hỏa': 'Lửa ngọn đèn: soi đường cho người, sáng trong tối.', 'Thiên Hà Thủy': 'Nước mưa trời: ban phát, cao thượng, không vướng bờ bãi.',
    'Đại Trạch Thổ': 'Đất khu lớn, đường cái: rộng mở, nhiều người qua lại, giỏi kết nối.', 'Thoa Xuyến Kim': 'Vàng trang sức: tinh tế, quý giá, cần được nâng niu.',
    'Tang Đố Mộc': 'Cây dâu: khiêm nhường mà nhiều công dụng, sống vì người khác.', 'Đại Khê Thủy': 'Nước suối lớn: mạnh mẽ, có hướng đi, khó bị ngăn.',
    'Sa Trung Thổ': 'Đất pha cát: linh hoạt, tơi xốp, cần thứ kết dính để thành khối.', 'Thiên Thượng Hỏa': 'Lửa mặt trời: rực rỡ, rộng rãi, sưởi ấm số đông.',
    'Thạch Lựu Mộc': 'Cây thạch lựu: cá tính, gan lì, kết quả ngọt bên trong vỏ cứng.', 'Đại Hải Thủy': 'Nước biển lớn: bao dung, sâu rộng, nhiều sóng ngầm.',
  };

  // Ngưỡng tổng lượng (đơn vị chỉ) và lời bình
  const CAN_XUONG = [
    [30, 'Khởi đầu vất vả', 'Phần số nhẹ theo phép cân xưa: tuổi trẻ phải tự xoay xở, ít chỗ dựa. Bù lại, nghề trong tay và tính cần kiệm là vốn quý, càng về sau càng nhẹ gánh.'],
    [38, 'Tự lập thành thân', 'Cuộc sống lên dần bằng sức mình. Nửa đầu nhiều lần đổi hướng, qua tuổi trung niên thì ổn. Nên giữ một nghề chính và tránh tin lời hứa lớn.'],
    [46, 'Bình ổn, có hậu', 'Đủ ăn đủ mặc, có người giúp vào lúc cần. Vận tốt đến sau khi kiên trì, hợp làm ăn chắc chắn hơn mạo hiểm.'],
    [54, 'Khá giả, được trọng', 'Có năng lực, có tiếng nói, tài chính dư dả dần. Việc cần giữ là sự khiêm tốn và sức khỏe khi bận rộn.'],
    [62, 'Phúc lộc dày', 'Nhiều thuận lợi về danh và tài, dễ được giao việc lớn. Phúc bền khi biết chia sẻ.'],
    [99, 'Hiếm gặp', 'Tổng lượng rất cao, người xưa coi là số quyền quý. Trách nhiệm cũng lớn theo, cần giữ đức để giữ phúc.'],
  ];

  const k = (ten, moTa, tot, ky) => ({ ten, moTa, tot: tot.split(' '), ky: ky.split(' ') });
  const VIEC = {
    'cuoi-hoi': k('Cưới hỏi', 'Ngày ăn hỏi, đón dâu hợp tuổi hai người', 'Kiến Định Thành Khai Mãn', 'Phá Bế Nguy Thu'),
    'khai-truong': k('Khai trương', 'Mở hàng, ra mắt, nhậm chức', 'Mãn Thành Khai Kiến', 'Phá Bế Nguy Trừ'),
    'dong-tho': k('Động thổ, khởi công', 'Đặt móng, sửa chữa lớn', 'Định Thành Khai Chấp', 'Kiến Phá Bế Thu'),
    'nhap-trach': k('Nhập trạch', 'Dọn về nhà mới', 'Thành Khai Định Mãn', 'Phá Nguy Bế Kiến'),
    'mua-nha': k('Mua nhà đất', 'Đặt cọc, giao dịch, nhận nhà', 'Thành Thu Định Mãn', 'Phá Nguy Trừ'),
    'ky-hop-dong': k('Ký hợp đồng', 'Ký kết, hợp tác, giao dịch', 'Thành Định Khai Chấp', 'Phá Nguy Bế'),
    'mua-xe': k('Mua xe, tài sản', 'Nhận xe, mua đồ giá trị', 'Thành Khai Thu Mãn', 'Phá Nguy Bế'),
    'xuat-hanh': k('Xuất hành', 'Đi xa, du lịch, công tác', 'Khai Thành Kiến Trừ', 'Phá Bế Nguy Thu'),
  };
  const TRUC = {
    'Kiến': 'Khởi đầu. Hợp nhậm chức, xuất hành; kiêng động thổ.', 'Trừ': 'Bỏ cũ. Hợp dọn dẹp, chữa bệnh; kiêng khai trương.', 'Mãn': 'Đầy đủ. Hợp mở hàng, cất giữ.', 'Bình': 'Bằng phẳng. Hợp việc thường ngày.', 'Định': 'Ổn định. Hợp ký kết, cưới hỏi; kiêng kiện tụng.', 'Chấp': 'Nắm giữ. Hợp khởi công, tuyển người.',
    'Phá': 'Phá bỏ. Chỉ hợp tháo dỡ; kiêng việc lớn.', 'Nguy': 'Bấp bênh. Nên thận trọng, tránh mạo hiểm.', 'Thành': 'Hoàn thành. Hợp hầu hết việc lớn; kiêng tranh tụng.', 'Thu': 'Thu về. Hợp thu nợ, mua bán; kiêng xuất hành.', 'Khai': 'Mở ra. Hợp khai trương, nhập học, cưới hỏi.', 'Bế': 'Đóng lại. Hợp lấp hố, đắp đê; kiêng mở đầu.',
  };
  // cung: trọng số từng cung khi chấm điểm; doc: các cung được đọc lời luận; cao, vua, thap: lời khuyên theo mức điểm
  const v = (ten, cung, doc, cao, vua, thap) => ({ ten, cung, doc, cao, vua, thap });
  const VAN_DE = [
    v('Tính cách và bản lĩnh', { 'Mệnh': .7, 'Thân': .3 }, ['Mệnh'],
      'Khí chất rõ nét, dễ tự đứng vững. Hãy chọn việc khó vừa đủ để không phí sức mạnh sẵn có.',
      'Mạnh yếu đan xen. Biết mình hay vấp ở đâu và nhờ người bù đúng chỗ đó là cách đi nhanh nhất.',
      'Bản lĩnh của bạn được rèn chứ không có sẵn. Giữ vài thói quen nhỏ thật đều sẽ đổi được nhiều hơn những quyết tâm lớn.'),
    v('Công danh, sự nghiệp', { 'Quan Lộc': .6, 'Mệnh': .2, 'Thiên Di': .2 }, ['Quan Lộc'],
      'Đường nghề có đà. Nên nhận vai trò chịu trách nhiệm sớm và xây uy tín trong một lĩnh vực.',
      'Tiến đều, ít nhảy vọt. Mỗi vài năm nên học thêm một kỹ năng liền kề để mở cửa mới.',
      'Nghề nghiệp dễ đổi hướng. Giữ một chuyên môn gốc làm chỗ dựa, tránh nghỉ việc khi chưa có bước kế tiếp.'),
    v('Tiền tài', { 'Tài Bạch': .6, 'Điền Trạch': .2, 'Quan Lộc': .2 }, ['Tài Bạch'],
      'Nguồn tiền khá thuận. Thử thách nằm ở chỗ giữ: để dành trước, tiêu sau.',
      'Đủ dùng và dư dần khi có kế hoạch. Ghi chép thu chi sẽ cho thấy chỗ rò rỉ.',
      'Tiền vào ra thất thường. Ưu tiên quỹ dự phòng, hạn chế vay mượn và bảo lãnh cho người khác.'),
    v('Tình duyên, hôn nhân', { 'Phu Thê': .7, 'Mệnh': .15, 'Phúc Đức': .15 }, ['Phu Thê'],
      'Duyên lứa đôi sáng. Giữ lửa bằng sự quan tâm đều đặn, đừng xem yên ấm là đương nhiên.',
      'Tình cảm cần thời gian để hiểu nhau. Nói sớm về tiền bạc, con cái, hai bên gia đình thì bớt va chạm.',
      'Chuyện lứa đôi nhiều thử thách. Không vội cam kết, chọn người cùng cách sống và tập nói khi còn bình tĩnh.'),
    v('Con cái', { 'Tử Tức': .75, 'Phúc Đức': .25 }, ['Tử Tức'],
      'Duyên con cái tốt, cha mẹ và con dễ gần. Hãy để con được tự chọn.',
      'Con có cá tính riêng. Lắng nghe trước khi dạy bảo sẽ giữ được sự gần gũi.',
      'Việc nuôi dạy đòi hỏi nhiều kiên nhẫn. Đây là quan niệm xưa, chuyện sinh nở hãy hỏi bác sĩ.'),
    v('Sức khỏe', { 'Tật Ách': .6, 'Mệnh': .2, 'Phúc Đức': .2 }, ['Tật Ách'],
      'Theo quan niệm xưa, thể trạng khá và dễ hồi phục. Đừng vì thế mà bỏ qua khám định kỳ.',
      'Sức khỏe phụ thuộc nhiều vào nếp sống. Ngủ đủ và vận động đều là hai việc đáng giữ nhất.',
      'Lá số nhắc bạn chăm thân kỹ hơn. Điểm này không phải chẩn đoán; có dấu hiệu lạ thì đi khám.'),
    v('Nhà cửa, đất đai', { 'Điền Trạch': .7, 'Tài Bạch': .3 }, ['Điền Trạch'],
      'Có duyên với nhà đất và khả năng giữ của. Hợp tích lũy dài hạn.',
      'Nhà cửa đến theo công sức. Tính kỹ khả năng trả nợ trước khi mua.',
      'Chỗ ở dễ thay đổi. Kiểm tra pháp lý thật kỹ và đừng mua vì sợ lỡ.'),
    v('Cha mẹ, anh em, phúc phần', { 'Phụ Mẫu': .35, 'Huynh Đệ': .3, 'Phúc Đức': .35 }, ['Phụ Mẫu', 'Huynh Đệ', 'Phúc Đức'],
      'Gia đình là chỗ dựa thật sự. Giữ nếp sum họp để phúc ấy bền.',
      'Tình thân có lúc gần lúc xa. Chủ động hỏi han và rạch ròi tiền bạc sẽ êm hơn.',
      'Người thân ít đỡ được nhau như mong muốn. Giảm kỳ vọng, giữ lễ, và tạo phúc bằng việc của mình.'),
    v('Giao thiệp, đi xa', { 'Thiên Di': .6, 'Nô Bộc': .4 }, ['Thiên Di', 'Nô Bộc'],
      'Ra ngoài gặp người tốt, hợp đi xa học hỏi hoặc mở rộng quan hệ.',
      'Bạn bè nhiều kiểu. Chọn ít người thân và rõ ràng khi hợp tác.',
      'Dễ gặp người không hợp. Chậm tin, viết rõ thỏa thuận, chuẩn bị kỹ khi đi xa.'),
  ];
  const MUC = { cao: ['Thuận lợi', true], vua: ['Cân bằng'], thap: ['Cần vun đắp', false] };
  const mucDiem = d => d >= 72 ? 'cao' : d >= 62 ? 'vua' : 'thap';

  // Lời giải cho từng tiêu chí hợp tuổi, theo điểm 0, 1, 2
  const HOP_TUOI = {
    'Ngũ hành bản mệnh': ['Hai hành khắc nhau: dễ lệch về nhịp sống. Nên chia việc theo sở trường thay vì bắt người kia giống mình.', 'Cùng một hành: hiểu nhau nhanh, nhưng cũng giống nhau ở điểm yếu.', 'Hai hành tương sinh: một người cho, một người nhận. Nhớ đổi vai để người cho không mệt.'],
    'Thiên can': ['Can xung khắc: quan điểm hay trái chiều, nhất là khi quyết việc lớn. Nên bàn khi cả hai đã nghỉ ngơi.', 'Can bình hòa: không nâng đỡ rõ, cũng không cản trở.', 'Can tương hợp: dễ đồng thuận về hướng đi chung.'],
    'Địa chi': ['Chi xung, hại hoặc hình: va chạm trong sinh hoạt hằng ngày. Một vài quy ước nhỏ trong nhà sẽ giúp nhiều.', 'Chi bình hòa: sống cạnh nhau ổn, sự gắn bó do hai người tự tạo.', 'Chi hợp: quý mến tự nhiên, dễ gắn với hai bên gia đình.'],
    'Cung phi bát trạch': ['Cung phối rơi vào nhóm xấu: người xưa thường hóa giải bằng hướng nhà, hướng bếp. Đừng quá lo vì đây chỉ là một tiêu chí.', '', 'Cung phối rơi vào nhóm tốt: gia đạo được xem là êm ấm, biết đỡ nhau.'],
    'Ngũ hành cung phi': ['Hành của hai cung khắc nhau: cần thêm nhường nhịn trong việc nhà.', 'Hai cung đồng hành: nếp sống khá giống nhau.', 'Hành của hai cung sinh nhau: cùng vun vén thì nhà cửa khởi sắc.'],
  };
  return { VAN_DE, MUC, mucDiem, HOP_TUOI, CUNG, CHINH_TINH, PHU_TINH, TRANG_SINH, SANG, NAP_AM, CAN_XUONG, VIEC, TRUC };
})();
if (typeof module !== 'undefined') module.exports = Data;
