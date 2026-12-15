// TẬP 2 (HỌC KỲ 2): NHÓM VẦN MỞ RỘNG & 8 CHỦ ĐIỂM LUYỆN ĐỌC - ĐỌC HIỂU VĂN BẢN
// Bộ SGK "Tiếng Việt 1 - Tập 2 - Kết nối tri thức với cuộc sống"

(function () {
    const ALL_TONES = ['ngang', 'huyen', 'sac', 'hoi', 'nang', 'nga'];

    function makeUnits(rhymes) {
        const V = window.TV1_PHONETICS.VOWELS;
        return rhymes.map(r => {
            const obj = V[r];
            const sp = obj && obj.spellParts ? obj.spellParts.join(' - ') : r;
            return {
                upper: r.toUpperCase(),
                lower: r,
                label: sp,
                speak: obj && obj.spellParts ? `${obj.spellParts.join(', ')}, ${obj.letterName}` : `vần ${r}`,
                isRhyme: true
            };
        });
    }

    window.TV1_LESSONS_TAP2 = [
        // ==================== VẦN MỞ RỘNG TẬP 2 ====================
        {
            id: 't2-van-1', section: 'tap2', week: 'Tập 2 • Vần mở rộng', code: 'Vần khó 1', title: 'oang, oăng, oac', cardBig: 'oang oac',
            newUnits: makeUnits(['oang', 'oăng', 'oac']),
            recognition: { emoji: '🧥🦌', html: 'Bé kh<span class="hl">oác</span> áo ch<span class="hl">oàng</span> ấm, ngắm chú h<span class="hl">oẵng</span>.', speak: 'Bé khoác áo choàng ấm, ngắm chú hoẵng' },
            modelExamples: [{ c: 'ch', v: 'oang', t: 'huyen' }, { c: 'h', v: 'oăng', t: 'nga' }, { c: 'kh', v: 'oac', t: 'sac' }],
            allowedC: ['ch', 'đ', 'h', 'kh', 'l', 'ng', 't', 'th', 'x'], allowedV: ['oang', 'oăng', 'oac'], allowedT: ALL_TONES,
            words: [
                { text: 'áo choàng', hl: 'oang', emoji: '🧥', note: 'Vần oang' },
                { text: 'con hoẵng', hl: 'oăng', emoji: '🦌', note: 'Vần oăng' },
                { text: 'khoác áo', hl: 'oac', emoji: '🧥', note: 'Vần oac' },
                { text: 'rộng thoáng', hl: 'oang', emoji: '🏞️', note: 'Vần oang' }
            ],
            sentences: ['Mùa đông lạnh, mẹ dặn bé khoác áo choàng ấm trước khi ra ngoài sân.'],
            writingSamples: [{ text: 'choàng', guide: 'Dấu huyền đặt trên âm chính a của vần oang.' }],
            quizzes: [
                { type: 'listen_pick', target: 'áo choàng', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['áo choàng', 'khoác áo', 'con hoẵng', 'rộng thoáng'] },
                { type: 'listen_pick', target: 'khoác', prompt: 'Phân biệt oac / oang / oat:', options: ['khoác', 'khoang', 'thoát', 'khác'] },
                { type: 'rule_check', prompt: 'Vần "oac" chỉ kết hợp được với những dấu thanh nào?', speakPrompt: 'Vần oac chỉ đi với hai dấu thanh nào?', options: ['Dấu sắc và dấu nặng', 'Đủ 6 dấu thanh'], answer: 'Dấu sắc và dấu nặng' }
            ]
        },
        {
            id: 't2-van-2', section: 'tap2', week: 'Tập 2 • Vần mở rộng', code: 'Vần khó 2', title: 'oanh, oach, oay, oeo', cardBig: 'oanh oach',
            newUnits: makeUnits(['oanh', 'oach', 'oay', 'oeo']),
            recognition: { emoji: '🐦🌾', html: 'Chim <span class="hl">oanh</span> hót mừng mùa thu h<span class="hl">oạch</span>.', speak: 'Chim oanh hót mừng mùa thu hoạch' },
            modelExamples: [{ c: '', v: 'oanh', t: 'ngang' }, { c: 'h', v: 'oach', t: 'nang' }, { c: 'x', v: 'oay', t: 'ngang' }, { c: 'ng', v: 'oeo', t: 'huyen' }],
            allowedC: ['', 'ch', 'd', 'h', 'kh', 'l', 'ng', 'qu', 't', 'th', 'x'], allowedV: ['oanh', 'oach', 'oay', 'oeo'], allowedT: ALL_TONES,
            words: [
                { text: 'chim oanh', hl: 'oanh', emoji: '🐦', note: 'Vần oanh' },
                { text: 'thu hoạch', hl: 'oach', emoji: '🌾', note: 'Vần oach' },
                { text: 'xoay tròn', hl: 'oay', emoji: '🔄', note: 'Vần oay' },
                { text: 'ngoằn ngoèo', hl: 'oeo', emoji: '〰️', note: 'Vần oeo' }
            ],
            sentences: ['Con đường nhỏ ngoằn ngoèo dẫn ra cánh đồng đang vào mùa thu hoạch lúa chín.'],
            writingSamples: [{ text: 'thu hoạch', guide: 'Dấu nặng đặt dưới âm chính a của vần oach.' }],
            quizzes: [
                { type: 'listen_pick', target: 'thu hoạch', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['thu hoạch', 'chim oanh', 'xoay tròn', 'ngoằn ngoèo'] },
                { type: 'pic_pick', emoji: '🌾', target: 'thu hoạch', prompt: 'Hình này ứng với từ nào?', options: ['thu hoạch', 'xoay tròn', 'chim oanh', 'áo choàng'] },
                { type: 'listen_pick', target: 'xoay', prompt: 'Phân biệt oay / oai / ay:', options: ['xoay', 'xoài', 'xây', 'xem'] }
            ]
        },
        {
            id: 't2-van-3', section: 'tap2', week: 'Tập 2 • Vần mở rộng', code: 'Vần khó 3', title: 'uơ, uya, uynh, uych', cardBig: 'uya uynh',
            newUnits: makeUnits(['uơ', 'uya', 'uynh', 'uych']),
            recognition: { emoji: '🌙👨‍👩‍👧', html: 'Đêm kh<span class="hl">uya</span>, phụ h<span class="hl">uynh</span> vẫn thức chăm con.', speak: 'Đêm khuya, phụ huynh vẫn thức chăm con' },
            modelExamples: [{ c: 'th', v: 'uơ', t: 'hoi' }, { c: 'kh', v: 'uya', t: 'ngang' }, { c: 'h', v: 'uynh', t: 'ngang' }, { c: 'h', v: 'uych', t: 'nang' }],
            allowedC: ['h', 'kh', 'ph', 'qu', 'th'], allowedV: ['uơ', 'uya', 'uynh', 'uych', 'uyu'], allowedT: ALL_TONES,
            words: [
                { text: 'thuở xưa', hl: 'uơ', emoji: '📜', note: 'Vần uơ' },
                { text: 'đêm khuya', hl: 'uya', emoji: '🌙', note: 'Vần uya' },
                { text: 'phụ huynh', hl: 'uynh', emoji: '👨‍👩‍👧', note: 'Vần uynh' },
                { text: 'chạy huỵch', hl: 'uych', emoji: '🏃', note: 'Vần uych' }
            ],
            sentences: ['Đêm đã khuya mà vầng trăng vẫn sáng. Chủ nhật, bố mẹ đi họp phụ huynh cho bé.'],
            writingSamples: [{ text: 'đêm khuya', guide: 'Vần uya viết liền ba chữ u-y-a, không thêm dấu phụ.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '🌙', target: 'đêm khuya', prompt: 'Cảnh trong tranh là từ nào?', options: ['đêm khuya', 'phụ huynh', 'thuở xưa', 'chạy huỵch'] },
                { type: 'listen_pick', target: 'phụ huynh', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['phụ huynh', 'đêm khuya', 'thuở xưa', 'khuỷu tay'] },
                { type: 'listen_pick', target: 'khuya', prompt: 'Phân biệt uya / uy / ia:', options: ['khuya', 'khuy', 'chia', 'khuyên'] }
            ]
        },

        // ==================== 8 CHỦ ĐIỂM LUYỆN ĐỌC & ĐỌC HIỂU TẬP 2 ====================
        {
            id: 't2-cd1', section: 'tap2', week: 'Chủ điểm 1 • Tôi và các bạn', code: 'Chủ điểm 1', title: 'Tôi là học sinh lớp 1', cardBig: 'Lớp 1',
            newUnits: makeUnits(['inh', 'ơp', 'iên']),
            recognition: { emoji: '🎒👧', html: 'Từ hôm nay, tôi đã là <span class="hl">học sinh lớp một</span>!', speak: 'Từ hôm nay, tôi đã là học sinh lớp một' },
            modelExamples: [{ c: 's', v: 'inh', t: 'ngang' }, { c: 'l', v: 'ơp', t: 'sac' }, { c: 'h', v: 'iên', t: 'huyen' }],
            allowedC: ['b', 'c', 'ch', 'đ', 'g', 'h', 'k', 'kh', 'l', 'm', 'n', 'nh', 'ph', 'r', 's', 't', 'th', 'tr', 'v', 'x'],
            allowedV: ['inh', 'ơp', 'iên', 'ương', 'oan'], allowedT: ALL_TONES,
            words: [
                { text: 'học sinh', hl: 'inh', emoji: '🎒', note: 'Từ ngữ chủ điểm' },
                { text: 'bạn hiền', hl: 'iên', emoji: '🤝', note: 'Từ ngữ chủ điểm' },
                { text: 'chia sẻ', hl: 'ia', emoji: '💝', note: 'Đức tính đẹp' },
                { text: 'đoàn kết', hl: 'oan', emoji: '👫', note: 'Tình bạn đẹp' }
            ],
            sentences: ['Năm nay em vào lớp một. Ở lớp, em có cô giáo hiền và biết bao bạn mới. Chúng em luôn đoàn kết, chia sẻ đồ chơi cùng nhau.'],
            writingSamples: [{ text: 'học sinh', guide: 'Luyện viết chữ cỡ nhỏ đều nét, khoảng cách đúng 1 con chữ o.' }],
            quizzes: [
                { type: 'rule_check', prompt: 'Đọc hiểu: Ở lớp một, bạn nhỏ có ai?', speakPrompt: 'Ở lớp một, bạn nhỏ có những ai?', options: ['Cô giáo hiền và bạn mới', 'Chỉ có một mình'], answer: 'Cô giáo hiền và bạn mới' },
                { type: 'rule_check', prompt: 'Chính tả s / x: Điền vào chỗ chấm "...ia sẻ"', speakPrompt: 'Trong từ chia sẻ, tiếng sẻ dùng sờ nặng hay xờ nhẹ?', options: ['s (chia sẻ)', 'x (chia xẻ)'], answer: 's (chia sẻ)' },
                { type: 'listen_pick', target: 'đoàn kết', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['đoàn kết', 'học sinh', 'bạn hiền', 'chia sẻ'] }
            ]
        },
        {
            id: 't2-cd2', section: 'tap2', week: 'Chủ điểm 2 • Mái ấm gia đình', code: 'Chủ điểm 2', title: 'Quạt cho bà ngủ', cardBig: 'Gia đình',
            newUnits: makeUnits(['at', 'ương', 'âm']),
            recognition: { emoji: '👵🪭', html: 'Ơi chích choè ơi, chim đừng hót nữa, <span class="hl">bà em ốm rồi</span>, lặng cho bà ngủ.', speak: 'Ơi chích chòe ơi, chim đừng hót nữa, bà em ốm rồi, lặng cho bà ngủ' },
            modelExamples: [{ c: 'qu', v: 'at', t: 'nang' }, { c: 'th', v: 'ương', t: 'ngang' }, { c: '', v: 'âm', t: 'sac' }],
            allowedC: ['', 'b', 'c', 'ch', 'đ', 'g', 'h', 'l', 'm', 'n', 'ng', 'nh', 'qu', 's', 't', 'th', 'tr', 'v'],
            allowedV: ['at', 'ương', 'âm', 'inh', 'oe'], allowedT: ALL_TONES,
            words: [
                { text: 'quạt nan', hl: 'at', emoji: '🪭', note: 'qu + at = quạt' },
                { text: 'mái ấm', hl: 'âm', emoji: '🏡', note: 'Gia đình thân yêu' },
                { text: 'yêu thương', hl: 'ương', emoji: '❤️', note: 'Tình cảm gia đình' },
                { text: 'chăm sóc', hl: 'oc', emoji: '🤲', note: 'Hiếu thảo' }
            ],
            sentences: ['Bà bị ốm, bàn tay nhỏ của bé cầm quạt nan quạt nhẹ cho bà ngủ ngon giấc. Căn nhà tràn ngập tình yêu thương.'],
            writingSamples: [{ text: 'mái ấm', guide: 'Nắn nót nét chữ đều đặn thể hiện tình yêu gia đình.' }],
            quizzes: [
                { type: 'rule_check', prompt: 'Đọc hiểu: Khi bà bị ốm, bạn nhỏ đã làm gì?', speakPrompt: 'Khi bà bị ốm, bạn nhỏ trong bài đã làm gì?', options: ['Quạt nhẹ cho bà ngủ', 'Chạy ra sân đùa nghịch'], answer: 'Quạt nhẹ cho bà ngủ' },
                { type: 'listen_pick', target: 'yêu thương', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['yêu thương', 'quạt nan', 'mái ấm', 'chăm sóc'] },
                { type: 'rule_check', prompt: 'Từ nào viết ĐÚNG chính tả?', speakPrompt: 'Từ nào dưới đây viết đúng chính tả?', options: ['quạt nan', 'coạt nan', 'qoạt nan', 'koạt nan'], answer: 'quạt nan' }
            ]
        },
        {
            id: 't2-cd3', section: 'tap2', week: 'Chủ điểm 3 • Mái trường mến yêu', code: 'Chủ điểm 3', title: 'Bác trống trường', cardBig: 'Trường học',
            newUnits: makeUnits(['ông', 'ương', 'ơi']),
            recognition: { emoji: '🏫🥁', html: 'Tùng! Tùng! Tùng! Tiếng <span class="hl">trống trường</span> vang lên báo giờ vào lớp.', speak: 'Tùng tùng tùng, tiếng trống trường vang lên báo giờ vào lớp' },
            modelExamples: [{ c: 'tr', v: 'ông', t: 'sac' }, { c: 'tr', v: 'ương', t: 'huyen' }, { c: 'ch', v: 'ơi', t: 'ngang' }],
            allowedC: ['b', 'c', 'ch', 'đ', 'g', 'gh', 'h', 'k', 'l', 'm', 'n', 'ng', 'ngh', 'nh', 'r', 's', 't', 'th', 'tr', 'v'],
            allowedV: ['ông', 'ương', 'ơi', 'ang', 'ăng'], allowedT: ALL_TONES,
            words: [
                { text: 'trống trường', hl: 'ông', emoji: '🥁', note: 'Tiếng trống thân quen' },
                { text: 'cây bàng', hl: 'ang', emoji: '🌳', note: 'Bóng mát sân trường' },
                { text: 'giờ ra chơi', hl: 'ơi', emoji: '🤸', note: 'Hoạt động sân trường' },
                { text: 'nghe giảng', hl: 'ang', emoji: '👩‍🏫', note: 'ngh + e = nghe' }
            ],
            sentences: ['Giờ ra chơi, sân trường rộn rã tiếng cười dưới tán cây bàng xanh mát. Khi tiếng trống vang lên, học sinh mau chóng vào lớp nghe cô giảng bài.'],
            writingSamples: [{ text: 'trống trường', guide: 'Phân biệt âm đầu tr (trờ) với ch (chờ).' }],
            quizzes: [
                { type: 'rule_check', prompt: 'Đọc hiểu: Tiếng trống trường vang lên báo hiệu điều gì?', speakPrompt: 'Tiếng trống trường báo hiệu điều gì?', options: ['Giờ học và giờ ra chơi', 'Giờ đi ngủ tối'], answer: 'Giờ học và giờ ra chơi' },
                { type: 'rule_check', prompt: 'Chính tả ng / ngh: Điền vào chỗ chấm "...e cô giảng"', speakPrompt: 'Trước chữ e trong tiếng nghe, con dùng ngờ đơn hay ngờ ghép?', options: ['ngh (nghe)', 'ng (nge)'], answer: 'ngh (nghe)' },
                { type: 'listen_pick', target: 'giờ ra chơi', prompt: 'Nghe cô đọc và chọn đúng cụm từ:', options: ['giờ ra chơi', 'trống trường', 'cây bàng', 'nghe giảng'] }
            ]
        },
        {
            id: 't2-cd4', section: 'tap2', week: 'Chủ điểm 4 • Điều em cần biết', code: 'Chủ điểm 4', title: 'Đèn giao thông & Lời chào', cardBig: 'Kĩ năng',
            newUnits: makeUnits(['ao', 'ông', 'ươc']),
            recognition: { emoji: '🚦🧼', html: '<span class="hl">Đèn đỏ</span> dừng lại, <span class="hl">đèn xanh</span> mới đi. Rửa tay sạch trước khi ăn!', speak: 'Đèn đỏ dừng lại, đèn xanh mới đi' },
            modelExamples: [{ c: 'g', v: 'ao', t: 'ngang' }, { c: 'th', v: 'ông', t: 'ngang' }, { c: 'tr', v: 'ươc', t: 'sac' }],
            allowedC: ['b', 'c', 'ch', 'đ', 'g', 'gi', 'h', 'kh', 'l', 'm', 'n', 'nh', 'ph', 'r', 's', 't', 'th', 'tr', 'v', 'x'],
            allowedV: ['ao', 'ông', 'ươc', 'ach', 'anh'], allowedT: ALL_TONES,
            words: [
                { text: 'đèn đỏ', hl: 'o', emoji: '🔴', note: 'Dừng lại' },
                { text: 'đèn xanh', hl: 'anh', emoji: '🟢', note: 'Được đi' },
                { text: 'rửa tay sạch', hl: 'ach', emoji: '🧼', note: 'Giữ vệ sinh' },
                { text: 'lời chào', hl: 'ao', emoji: '🙇', note: 'Lễ phép' }
            ],
            sentences: ['Qua ngã tư đường phố, bé nhớ nhìn đèn tín hiệu: đèn đỏ dừng lại, đèn xanh mới đi. Đi đến nơi, về đến chốn, bé luôn lễ phép thưa gửi, chào hỏi ông bà, cha mẹ.'],
            writingSamples: [{ text: 'lời chào', guide: 'Viết nét chữ tròn đẹp, đặt dấu huyền ngay ngắn.' }],
            quizzes: [
                { type: 'rule_check', prompt: 'Đọc hiểu: Khi gặp đèn đỏ ở ngã tư, chúng ta phải làm gì?', speakPrompt: 'Khi gặp đèn đỏ ở ngã tư, con phải làm gì?', options: ['Dừng lại ngay ngắn', 'Cứ chạy băng qua'], answer: 'Dừng lại ngay ngắn' },
                { type: 'listen_pick', target: 'rửa tay sạch', prompt: 'Nghe cô đọc và chọn đúng cụm từ:', options: ['rửa tay sạch', 'lời chào', 'đèn xanh', 'đèn đỏ'] },
                { type: 'pic_pick', emoji: '🧼', target: 'rửa tay sạch', prompt: 'Thói quen tốt trong tranh là gì?', options: ['rửa tay sạch', 'trống trường', 'cánh diều', 'đọc truyện'] }
            ]
        },
        {
            id: 't2-cd5', section: 'tap2', week: 'Chủ điểm 5 • Bài học từ cuộc sống', code: 'Chủ điểm 5', title: 'Kiến và chim bồ câu', cardBig: 'Bài học quý',
            newUnits: makeUnits(['iên', 'âu', 'up']),
            recognition: { emoji: '🕊️🐜', html: 'Chim bồ c<span class="hl">âu</span> thả chiếc lá cứu chú k<span class="hl">iến</span> nhỏ.', speak: 'Chim bồ câu thả chiếc lá cứu chú kiến nhỏ' },
            modelExamples: [{ c: 'k', v: 'iên', t: 'sac' }, { c: 'c', v: 'âu', t: 'ngang' }, { c: 'gi', v: 'up', t: 'sac' }],
            allowedC: ['b', 'c', 'ch', 'đ', 'gi', 'h', 'k', 'kh', 'l', 'm', 'n', 'ng', 'nh', 'r', 's', 't', 'th', 'tr', 'v'],
            allowedV: ['iên', 'âu', 'up', 'ưu', 'ơn'], allowedT: ALL_TONES,
            words: [
                { text: 'bồ câu', hl: 'âu', emoji: '🕊️', note: 'Chim tốt bụng' },
                { text: 'giúp đỡ', hl: 'up', emoji: '🤝', note: 'Thương yêu bạn bè' },
                { text: 'biết ơn', hl: 'ơn', emoji: '🙏', note: 'Đền đáp nghĩa tình' },
                { text: 'dũng cảm', hl: 'am', emoji: '🦁', note: 'Đức tính tốt' }
            ],
            sentences: ['Kiến nhỏ chẳng may rơi xuống suối. Chim bồ câu liền thả cành lá xuống cứu kiến lên bờ. Hôm sau, kiến dũng cảm cắn vào chân bác thợ săn để cứu lại chim bồ câu.'],
            writingSamples: [{ text: 'giúp đỡ', guide: 'Luyện viết dấu sắc trên tiếng giúp và dấu ngã trên tiếng đỡ.' }],
            quizzes: [
                { type: 'rule_check', prompt: 'Đọc hiểu: Câu chuyện Kiến và chim bồ câu khuyên chúng ta điều gì?', speakPrompt: 'Câu chuyện khuyên chúng ta điều gì?', options: ['Biết giúp đỡ và biết ơn bạn bè', 'Không cần quan tâm đến ai'], answer: 'Biết giúp đỡ và biết ơn bạn bè' },
                { type: 'listen_pick', target: 'giúp đỡ', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['giúp đỡ', 'biết ơn', 'dũng cảm', 'bồ câu'] },
                { type: 'rule_check', prompt: 'Chính tả dấu hỏi / ngã: Từ nào viết ĐÚNG?', speakPrompt: 'Từ nào dưới đây viết đúng dấu thanh?', options: ['dũng cảm', 'dủng cảm', 'giúp đở', 'vất vã'], answer: 'dũng cảm' }
            ]
        },
        {
            id: 't2-cd6', section: 'tap2', week: 'Chủ điểm 6 • Thiên nhiên kì thú', code: 'Chủ điểm 6', title: 'Bảy sắc cầu vồng', cardBig: 'Thiên nhiên',
            newUnits: makeUnits(['ăc', 'ông', 'inh']),
            recognition: { emoji: '🌈☀️', html: 'Sau cơn mưa rào, <span class="hl">cầu vồng bảy sắc</span> rực rỡ hiện lên trên bầu trời.', speak: 'Sau cơn mưa rào, cầu vồng bảy sắc rực rỡ hiện lên trên bầu trời' },
            modelExamples: [{ c: 's', v: 'ăc', t: 'sac' }, { c: 'v', v: 'ông', t: 'huyen' }, { c: 'l', v: 'inh', t: 'ngang' }],
            allowedC: ['b', 'c', 'ch', 'đ', 'g', 'h', 'k', 'kh', 'l', 'm', 'n', 'ng', 'nh', 'qu', 'r', 's', 't', 'th', 'tr', 'v', 'x'],
            allowedV: ['ăc', 'ông', 'inh', 'ương', 'ang'], allowedT: ALL_TONES,
            words: [
                { text: 'cầu vồng', hl: 'ông', emoji: '🌈', note: 'Đỏ, cam, vàng, lục, lam, chàm, tím' },
                { text: 'lung linh', hl: 'inh', emoji: '✨', note: 'Vẻ đẹp thiên nhiên' },
                { text: 'rừng xanh', hl: 'anh', emoji: '🌳', note: 'Bảo vệ rừng' },
                { text: 'biển cả', hl: 'iên', emoji: '🌊', note: 'Biển rộng mênh mông' }
            ],
            sentences: ['Cơn mưa vừa tạnh, ông mặt trời ló rạng. Một chiếc cầu vồng bảy sắc đỏ, cam, vàng, lục, lam, chàm, tím bắc ngang bầu trời trông thật lung linh, kì diệu.'],
            writingSamples: [{ text: 'cầu vồng', guide: 'Viết đều hai chữ vần âu và vần ông.' }],
            quizzes: [
                { type: 'rule_check', prompt: 'Đọc hiểu: Cầu vồng thường xuất hiện khi nào và có mấy màu sắc?', speakPrompt: 'Cầu vồng có mấy màu sắc chính?', options: ['Sau cơn mưa, có 7 màu sắc', 'Giữa đêm tối, có 2 màu'], answer: 'Sau cơn mưa, có 7 màu sắc' },
                { type: 'pic_pick', emoji: '🌈', target: 'cầu vồng', prompt: 'Hiện tượng thiên nhiên trong tranh là gì?', options: ['cầu vồng', 'vầng trăng', 'đám mây', 'bông tuyết'] },
                { type: 'rule_check', prompt: 'Chính tả l / n: Từ nào viết ĐÚNG?', speakPrompt: 'Con chọn từ viết đúng âm lờ và nờ nhé', options: ['lung linh', 'nung ninh', 'lắng vàng', 'ngọn lúi'], answer: 'lung linh' }
            ]
        },
        {
            id: 't2-cd7', section: 'tap2', week: 'Chủ điểm 7 • Thế giới trong mắt em', code: 'Chủ điểm 7', title: 'Cánh cò & Hoa phượng', cardBig: 'Mùa hè',
            newUnits: makeUnits(['ương', 'ăng', 'anh']),
            recognition: { emoji: '🌺🦩', html: 'H<span class="hl">oa phượng</span> nở đỏ góc sân trường báo mùa hè sang.', speak: 'Hoa phượng nở đỏ góc sân trường báo mùa hè sang' },
            modelExamples: [{ c: 'ph', v: 'ương', t: 'nang' }, { c: 'n', v: 'ăng', t: 'sac' }, { c: 'c', v: 'anh', t: 'sac' }],
            allowedC: ['b', 'c', 'ch', 'đ', 'g', 'h', 'kh', 'l', 'm', 'n', 'ng', 'nh', 'ph', 'r', 's', 't', 'th', 'tr', 'v', 'x'],
            allowedV: ['ương', 'ăng', 'anh', 'oa', 'ao'], allowedT: ALL_TONES,
            words: [
                { text: 'hoa phượng', hl: 'ương', emoji: '🌺', note: 'Hoa học trò' },
                { text: 'tia nắng', hl: 'ăng', emoji: '☀️', note: 'Nắng sớm mùa hè' },
                { text: 'cánh cò', hl: 'anh', emoji: '🦩', note: 'Cánh cò trắng đồng quê' },
                { text: 'tiếng ve', hl: 'iêng', emoji: '🎶', note: 'Dàn nhạc mùa hè' }
            ],
            sentences: ['Tháng năm về, hoa phượng nở đỏ rực cả góc sân trường. Tiếng ve ngân vang trong vòm lá như dàn đồng ca đón chào mùa hè vui tươi.'],
            writingSamples: [{ text: 'hoa phượng', guide: 'Dấu nặng đặt gọn dưới chữ ơ của tiếng phượng.' }],
            quizzes: [
                { type: 'rule_check', prompt: 'Đọc hiểu: Hoa phượng nở đỏ và tiếng ve kêu báo hiệu mùa nào tới?', speakPrompt: 'Hoa phượng nở báo hiệu mùa nào đã tới?', options: ['Mùa hè tới', 'Mùa đông lạnh'], answer: 'Mùa hè tới' },
                { type: 'listen_pick', target: 'hoa phượng', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['hoa phượng', 'tia nắng', 'cánh cò', 'tiếng ve'] },
                { type: 'pic_pick', emoji: '☀️', target: 'tia nắng', prompt: 'Hình này ứng với từ nào?', options: ['tia nắng', 'cánh cò', 'hoa phượng', 'cầu vồng'] }
            ]
        },
        {
            id: 't2-cd8', section: 'tap2', week: 'Chủ điểm 8 • Đất nước và con người', code: 'Chủ điểm 8', title: 'Yêu lắm Việt Nam ơi!', cardBig: 'Việt Nam',
            newUnits: makeUnits(['iêt', 'am', 'ương']),
            recognition: { emoji: '🇻🇳🏞️', html: 'Đất nước <span class="hl">Việt Nam</span> tươi đẹp từ ruộng bậc thang Sa Pa tới biển đảo bao la.', speak: 'Đất nước Việt Nam tươi đẹp từ ruộng bậc thang Sa Pa tới biển đảo bao la' },
            modelExamples: [{ c: 'v', v: 'iêt', t: 'nang' }, { c: 'n', v: 'am', t: 'ngang' }, { c: 'h', v: 'ương', t: 'ngang' }],
            allowedC: ['', 'b', 'c', 'ch', 'đ', 'g', 'gi', 'h', 'k', 'kh', 'l', 'm', 'n', 'ng', 'ngh', 'nh', 'p', 'ph', 'qu', 'r', 's', 't', 'th', 'tr', 'v', 'x'],
            allowedV: ['iêt', 'am', 'ương', 'uông', 'iên'], allowedT: ALL_TONES,
            words: [
                { text: 'Việt Nam', hl: 'iêt', emoji: '🇻🇳', note: 'Tổ quốc thân yêu' },
                { text: 'quê hương', hl: 'ương', emoji: '🏡', note: 'Nơi chôn nhau cắt rốn' },
                { text: 'Sa Pa', hl: 'a', emoji: '⛰️', note: 'Ruộng bậc thang vàng óng' },
                { text: 'nhớ ơn', hl: 'ơn', emoji: '🙏', note: 'Ăn quả nhớ kẻ trồng cây' }
            ],
            sentences: ['Đất nước Việt Nam mình thật tươi đẹp với đồng lúa chín vàng, ruộng bậc thang Sa Pa và biển xanh cát trắng. Em chăm ngoan học giỏi để mai sau dựng xây quê hương.'],
            writingSamples: [{ text: 'quê hương', guide: 'Tổng kết chữ viết Lớp 1: nét đều, đúng độ cao và khoảng cách.' }],
            quizzes: [
                { type: 'rule_check', prompt: 'Đọc hiểu: Bạn nhỏ hứa làm gì để mai sau dựng xây quê hương Việt Nam?', speakPrompt: 'Bạn nhỏ hứa làm gì để mai sau dựng xây quê hương?', options: ['Chăm ngoan, học giỏi', 'Lười học, ham chơi'], answer: 'Chăm ngoan, học giỏi' },
                { type: 'pic_pick', emoji: '🇻🇳', target: 'Việt Nam', prompt: 'Lá cờ đỏ sao vàng là quốc kì của đất nước nào?', options: ['Việt Nam', 'Sa Pa', 'quê hương', 'nhớ ơn'] },
                { type: 'listen_pick', target: 'quê hương', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['quê hương', 'Việt Nam', 'nhớ ơn', 'biển đảo'] }
            ]
        }
    ];
})();
