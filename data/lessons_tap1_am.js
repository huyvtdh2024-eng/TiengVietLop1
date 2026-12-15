// TẬP 1 - PHẦN 1: HỌC ÂM & CHỮ CÁI (ĐẦY ĐỦ TỪNG BÀI TỪ BÀI 1 ĐẾN BÀI 30 - TUẦN 1 ĐẾN TUẦN 6)
// Bộ SGK "Tiếng Việt 1 - Kết nối tri thức với cuộc sống"

window.TV1_LESSONS_TAP1_AM = [
    // ==================== TUẦN 1 ====================
    {
        id: 'bai-1', section: 'tap1-am', week: 'Tuần 1', code: 'Bài 1', title: 'A a', cardBig: 'A a',
        newUnits: [{ upper: 'A', lower: 'a', label: 'Âm a', speak: 'âm a, chữ a' }],
        recognition: { emoji: '🎶', html: 'N<span class="hl">a</span>m v<span class="hl">à</span> H<span class="hl">à</span> c<span class="hl">a</span> h<span class="hl">á</span>t.', speak: 'Nam và Hà ca hát' },
        modelExamples: [{ c: '', v: 'a', t: 'ngang' }],
        allowedC: [''], allowedV: ['a'], allowedT: ['ngang'],
        words: [
            { text: 'a', hl: 'a', emoji: '😮', note: 'Tiếng reo a' },
            { text: 'ca', hl: 'a', emoji: '☕', note: 'Tiếng có âm a (cô đọc mẫu)', teacherReadOnly: true },
            { text: 'lá', hl: 'a', emoji: '🍃', note: 'Tiếng có âm a (cô đọc mẫu)', teacherReadOnly: true }
        ],
        sentences: ['a'],
        writingSamples: [{ text: 'a', guide: 'Chữ a cao 2 ô ly: nét cong kín + nét móc ngược dừng ở ĐK 2.' }],
        quizzes: [
            { type: 'find_sound', prompt: 'Tiếng nào có chứa âm a?', speakPrompt: 'Con hãy tìm hình có tiếng chứa âm a nhé', options: [{ label: '☕ ca', correct: true }, { label: '🐮 bê', correct: false }, { label: '🔮 bi', correct: false }, { label: '☂️ ô', correct: false }] },
            { type: 'listen_pick', target: 'a', prompt: 'Nghe cô đọc và chọn chữ cái vừa học:', options: ['a', 'o', 'e', 'ô'] },
            { type: 'case_match', prompt: 'Chữ in thường của chữ "A" là chữ nào?', speakPrompt: 'Chữ in thường của chữ A là chữ nào?', options: ['a', 'e', 'o', 'c'], answer: 'a' }
        ]
    },
    {
        id: 'bai-2', section: 'tap1-am', week: 'Tuần 1', code: 'Bài 2', title: 'B b, dấu huyền', cardBig: 'B b  ˋ',
        newUnits: [
            { upper: 'B', lower: 'b', label: 'Âm bờ', speak: 'âm bờ, chữ bờ' },
            { upper: 'ˋ', lower: 'ˋ', label: 'Dấu huyền', speak: 'dấu huyền', isTone: true }
        ],
        recognition: { emoji: '👵👶', html: '<span class="hl">Bà</span> cho <span class="hl">b</span>é <span class="hl">b</span>úp <span class="hl">b</span>ê.', speak: 'Bà cho bé búp bê' },
        modelExamples: [{ c: 'b', v: 'a', t: 'ngang' }, { c: 'b', v: 'a', t: 'huyen' }],
        allowedC: ['b'], allowedV: ['a'], allowedT: ['ngang', 'huyen'],
        words: [
            { text: 'ba', hl: 'b', emoji: '3️⃣', note: 'Số ba' },
            { text: 'bà', hl: 'b', emoji: '👵', note: 'Bà của bé' },
            { text: 'ba ba', hl: 'b', emoji: '🐢', note: 'Con ba ba' }
        ],
        sentences: ['Bà, ba ba.'],
        writingSamples: [
            { text: 'b', guide: 'Chữ b cao 5 ô ly (chạm ĐK 6), có nét khuyết trên và nét thắt.' },
            { text: 'bà', guide: 'Chữ b cao 5 ly nối sang chữ a cao 2 ly, dấu huyền trên a.' }
        ],
        quizzes: [
            { type: 'listen_pick', target: 'bà', prompt: 'Nghe cô đọc và chọn đúng tiếng:', options: ['ba', 'bà', 'a'] },
            { type: 'pic_pick', emoji: '🐢', target: 'ba ba', prompt: 'Hình này ứng với từ nào?', options: ['ba ba', 'bà', 'a'] },
            { type: 'listen_pick', target: 'ba', prompt: 'Nghe cô đọc và chọn đúng tiếng:', options: ['bà', 'ba', 'a'] }
        ]
    },
    {
        id: 'bai-3', section: 'tap1-am', week: 'Tuần 1', code: 'Bài 3', title: 'C c, dấu sắc', cardBig: 'C c  ˊ',
        newUnits: [
            { upper: 'C', lower: 'c', label: 'Âm cờ', speak: 'âm cờ, chữ cờ' },
            { upper: 'ˊ', lower: 'ˊ', label: 'Dấu sắc', speak: 'dấu sắc', isTone: true }
        ],
        recognition: { emoji: '🎣🐟', html: 'Nam và bố <span class="hl">c</span>âu <span class="hl">cá</span>.', speak: 'Nam và bố câu cá' },
        modelExamples: [{ c: 'c', v: 'a', t: 'ngang' }, { c: 'c', v: 'a', t: 'huyen' }, { c: 'c', v: 'a', t: 'sac' }],
        allowedC: ['b', 'c'], allowedV: ['a'], allowedT: ['ngang', 'huyen', 'sac'],
        words: [
            { text: 'ca', hl: 'c', emoji: '☕', note: 'Cái ca' },
            { text: 'cà', hl: 'c', emoji: '🍆', note: 'Quả cà tím' },
            { text: 'cá', hl: 'c', emoji: '🐟', note: 'Con cá' }
        ],
        sentences: ['Bà, cá, cà.'],
        writingSamples: [
            { text: 'c', guide: 'Chữ c cao 2 ô ly, là một nét cong trái mềm mại.' },
            { text: 'cá', guide: 'Chữ c nối sang chữ a đều cao 2 ô ly, dấu sắc trên đầu chữ a.' }
        ],
        quizzes: [
            { type: 'listen_pick', target: 'cá', prompt: 'Nghe cô đọc và chọn đúng tiếng:', options: ['ca', 'cà', 'cá', 'bà'] },
            { type: 'pic_pick', emoji: '🍆', target: 'cà', prompt: 'Quả trong tranh là tiếng nào?', options: ['cá', 'cà', 'ca', 'ba'] },
            { type: 'listen_pick', target: 'cà', prompt: 'Nghe cô đọc và chọn đúng tiếng:', options: ['cà', 'cá', 'bá', 'ba'] }
        ]
    },
    {
        id: 'bai-4', section: 'tap1-am', week: 'Tuần 1', code: 'Bài 4', title: 'E e, Ê ê', cardBig: 'E e  Ê ê',
        newUnits: [
            { upper: 'E', lower: 'e', label: 'Âm e', speak: 'âm e, chữ e' },
            { upper: 'Ê', lower: 'ê', label: 'Âm ê', speak: 'âm ê, chữ ê' }
        ],
        recognition: { emoji: '👶🤱', html: 'B<span class="hl">é</span> k<span class="hl">ể</span> m<span class="hl">ẹ</span> ngh<span class="hl">e</span> v<span class="hl">ề</span> bạn b<span class="hl">è</span>.', speak: 'Bé kể mẹ nghe về bạn bè' },
        modelExamples: [{ c: 'b', v: 'e', t: 'huyen' }, { c: 'b', v: 'e', t: 'sac' }, { c: 'b', v: 'ê', t: 'sac' }],
        allowedC: ['b', 'c'], allowedV: ['a', 'e', 'ê'], allowedT: ['ngang', 'huyen', 'sac'],
        words: [
            { text: 'bè', hl: 'e', emoji: '🛶', note: 'Bè gỗ' },
            { text: 'bé', hl: 'e', emoji: '👶', note: 'Em bé' },
            { text: 'bê', hl: 'ê', emoji: '🐮', note: 'Con bê' },
            { text: 'bế bé', hl: 'ê', emoji: '🤱', note: 'Bà bế bé' }
        ],
        sentences: ['Bà bế bé.'],
        writingSamples: [
            { text: 'e', guide: 'Chữ e cao 2 ô ly, đặt bút trên ĐK 1 viết nét thắt cong.' },
            { text: 'ê', guide: 'Viết chữ e cao 2 ô ly, thêm dấu mũ cân đối phía trên.' },
            { text: 'bế', guide: 'Chữ b cao 5 ly nối sang chữ ê cao 2 ly, dấu sắc bên phải mũ ê.' }
        ],
        quizzes: [
            { type: 'listen_pick', target: 'bế', prompt: 'Nghe cô đọc và chọn đúng tiếng:', options: ['bé', 'bè', 'bế', 'bê'] },
            { type: 'pic_pick', emoji: '🐮', target: 'bê', prompt: 'Con vật trong tranh là chữ nào?', options: ['bê', 'be', 'cá', 'bà'] },
            { type: 'rule_check', prompt: 'Chữ "c" có đứng trước "e, ê" được không?', speakPrompt: 'Chữ cờ có đứng trước e và ê được không?', options: ['Không ghép được', 'Ghép được'], answer: 'Không ghép được' }
        ]
    },
    {
        id: 'bai-5', section: 'tap1-am', week: 'Tuần 1', code: 'Bài 5', title: 'Ôn tập Tuần 1', cardBig: 'Ôn tập 1',
        newUnits: [
            { upper: 'A', lower: 'a', label: 'Âm a', speak: 'âm a' },
            { upper: 'B', lower: 'b', label: 'Âm bờ', speak: 'âm bờ' },
            { upper: 'C', lower: 'c', label: 'Âm cờ', speak: 'âm cờ' },
            { upper: 'E', lower: 'e', label: 'Âm e', speak: 'âm e' },
            { upper: 'Ê', lower: 'ê', label: 'Âm ê', speak: 'âm ê' }
        ],
        recognition: { emoji: '📖⭐', html: 'Ôn tập tuần 1: <span class="hl">a, b, c, e, ê</span> và dấu huyền, dấu sắc.', speak: 'Ôn tập các âm a, bờ, cờ, e, ê, dấu huyền, dấu sắc' },
        modelExamples: [{ c: 'b', v: 'a', t: 'huyen' }, { c: 'c', v: 'a', t: 'sac' }, { c: 'b', v: 'ê', t: 'sac' }],
        allowedC: ['b', 'c'], allowedV: ['a', 'e', 'ê'], allowedT: ['ngang', 'huyen', 'sac'],
        words: [
            { text: 'ba ba', hl: 'a', emoji: '🐢', note: 'Ôn âm a, b' },
            { text: 'bè cá', hl: 'e', emoji: '🐟', note: 'Ôn âm e, c' },
            { text: 'bế bé', hl: 'ê', emoji: '🤱', note: 'Ôn âm ê, e' }
        ],
        sentences: ['Bà bế bé. Bà, bé, bè cá.'],
        writingSamples: [{ text: 'bế bé', guide: 'Luyện viết cụm từ bế bé đúng khoảng cách 1 con chữ o.' }],
        quizzes: [
            { type: 'listen_pick', target: 'bè cá', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['bè cá', 'ba ba', 'bế bé', 'cà cá'] },
            { type: 'pic_pick', emoji: '🤱', target: 'bế bé', prompt: 'Chọn từ phù hợp với tranh:', options: ['bế bé', 'ba ba', 'bè cá', 'cái ca'] },
            { type: 'listen_pick', target: 'cá', prompt: 'Nghe cô đọc và chọn đúng tiếng:', options: ['cá', 'cà', 'bá', 'bé'] }
        ]
    },

    // ==================== TUẦN 2 ====================
    {
        id: 'bai-6', section: 'tap1-am', week: 'Tuần 2', code: 'Bài 6', title: 'O o, dấu hỏi', cardBig: 'O o  ?',
        newUnits: [
            { upper: 'O', lower: 'o', label: 'Âm o', speak: 'âm o, chữ o' },
            { upper: '?', lower: '?', label: 'Dấu hỏi', speak: 'dấu hỏi', isTone: true }
        ],
        recognition: { emoji: '🐄🌿', html: 'B<span class="hl">ò</span> ăn <span class="hl">cỏ</span>.', speak: 'Bò ăn cỏ' },
        modelExamples: [{ c: 'b', v: 'o', t: 'huyen' }, { c: 'c', v: 'o', t: 'hoi' }],
        allowedC: ['b', 'c'], allowedV: ['a', 'e', 'ê', 'o'], allowedT: ['ngang', 'huyen', 'sac', 'hoi'],
        words: [
            { text: 'bò', hl: 'o', emoji: '🐄', note: 'Con bò' },
            { text: 'cò', hl: 'o', emoji: '🦩', note: 'Con cò' },
            { text: 'cỏ', hl: 'o', emoji: '🌿', note: 'Đám cỏ' },
            { text: 'bó cỏ', hl: 'o', emoji: '🌾', note: 'Bó cỏ tươi' }
        ],
        sentences: ['Bò có cỏ.'],
        writingSamples: [
            { text: 'o', guide: 'Chữ o cao 2 ô ly, rộng 1,5 ô ly, là nét cong kín tròn đều.' },
            { text: 'cỏ', guide: 'Chữ c nối sang chữ o đều cao 2 ô ly, dấu hỏi trên o.' }
        ],
        quizzes: [
            { type: 'listen_pick', target: 'cỏ', prompt: 'Nghe cô đọc và chọn đúng tiếng:', options: ['co', 'cò', 'có', 'cỏ'] },
            { type: 'pic_pick', emoji: '🐄', target: 'bò', prompt: 'Chọn tiếng đúng với tranh:', options: ['bò', 'bó', 'bỏ', 'cò'] },
            { type: 'listen_pick', target: 'bó cỏ', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['bó cỏ', 'cò có', 'ba ba', 'bế bé'] }
        ]
    },
    {
        id: 'bai-7', section: 'tap1-am', week: 'Tuần 2', code: 'Bài 7', title: 'Ô ô, dấu nặng', cardBig: 'Ô ô  .',
        newUnits: [
            { upper: 'Ô', lower: 'ô', label: 'Âm ô', speak: 'âm ô, chữ ô' },
            { upper: '.', lower: '.', label: 'Dấu nặng', speak: 'dấu nặng', isTone: true }
        ],
        recognition: { emoji: '👵☂️', html: 'Bà có <span class="hl">ô</span>.', speak: 'Bà có ô' },
        modelExamples: [{ c: 'c', v: 'ô', t: 'ngang' }, { c: 'b', v: 'ô', t: 'sac' }, { c: 'c', v: 'o', t: 'nang' }],
        allowedC: ['b', 'c'], allowedV: ['a', 'e', 'ê', 'o', 'ô'], allowedT: ['ngang', 'huyen', 'sac', 'hoi', 'nang'],
        words: [
            { text: 'ô', hl: 'ô', emoji: '☂️', note: 'Cái ô' },
            { text: 'bố', hl: 'ô', emoji: '👨', note: 'Bố của bé' },
            { text: 'cổ cò', hl: 'ô', emoji: '🦩', note: 'Cổ con cò' },
            { text: 'cọ', hl: 'o', emoji: '🌴', note: 'Cây cọ' }
        ],
        sentences: ['Bố bế bé. Bà có ô.'],
        writingSamples: [
            { text: 'ô', guide: 'Viết chữ o cao 2 ô ly, thêm dấu mũ cân đối trên đầu.' },
            { text: 'bố', guide: 'Chữ b cao 5 ly nối sang chữ ô cao 2 ly, dấu sắc trên mũ ô.' }
        ],
        quizzes: [
            { type: 'listen_pick', target: 'bố', prompt: 'Nghe cô đọc và chọn đúng tiếng:', options: ['bô', 'bồ', 'bố', 'bộ'] },
            { type: 'listen_pick', target: 'cọ', prompt: 'Chọn tiếng có thanh nặng:', options: ['co', 'cò', 'cỏ', 'cọ'] },
            { type: 'pic_pick', emoji: '☂️', target: 'ô', prompt: 'Đồ vật trong tranh là gì?', options: ['ô', 'o', 'cá', 'bê'] }
        ]
    },
    {
        id: 'bai-8', section: 'tap1-am', week: 'Tuần 2', code: 'Bài 8', title: 'D d, Đ đ', cardBig: 'D d  Đ đ',
        newUnits: [
            { upper: 'D', lower: 'd', label: 'Âm dờ', speak: 'âm dờ, chữ dờ' },
            { upper: 'Đ', lower: 'đ', label: 'Âm đờ', speak: 'âm đờ, chữ đờ' }
        ],
        recognition: { emoji: '🐐🌳', html: '<span class="hl">D</span>ê ở dưới gốc <span class="hl">đ</span>a.', speak: 'Dê ở dưới gốc đa' },
        modelExamples: [{ c: 'd', v: 'ê', t: 'ngang' }, { c: 'đ', v: 'o', t: 'huyen' }, { c: 'đ', v: 'o', t: 'hoi' }],
        allowedC: ['b', 'c', 'd', 'đ'], allowedV: ['a', 'e', 'ê', 'o', 'ô'], allowedT: ['ngang', 'huyen', 'sac', 'hoi', 'nang'],
        words: [
            { text: 'dê', hl: 'd', emoji: '🐐', note: 'Con dê' },
            { text: 'dế', hl: 'd', emoji: '🦗', note: 'Chú dế' },
            { text: 'đò', hl: 'đ', emoji: '🚣', note: 'Con đò' },
            { text: 'đỏ', hl: 'đ', emoji: '🔴', note: 'Màu đỏ' }
        ],
        sentences: ['Bố có đò đỏ. Bò, dê có cỏ.'],
        writingSamples: [
            { text: 'd', guide: 'Chữ d cao 4 ô ly (chạm ĐK 5): nét cong kín + nét móc ngược dài.' },
            { text: 'đ', guide: 'Viết chữ d cao 4 ô ly, thêm nét ngang ngắn trên ĐK 4.' }
        ],
        quizzes: [
            { type: 'listen_pick', target: 'đỏ', prompt: 'Nghe cô đọc và phân biệt d / đ:', options: ['đỏ', 'dỏ', 'đò', 'đá'] },
            { type: 'pic_pick', emoji: '🐐', target: 'dê', prompt: 'Con vật trong tranh là chữ nào?', options: ['dê', 'đê', 'bê', 'cá'] },
            { type: 'listen_pick', target: 'đò', prompt: 'Nghe cô đọc và chọn đúng tiếng:', options: ['dò', 'đò', 'đỏ', 'bò'] }
        ]
    },
    {
        id: 'bai-9', section: 'tap1-am', week: 'Tuần 2', code: 'Bài 9', title: 'Ơ ơ, dấu ngã', cardBig: 'Ơ ơ  ~',
        newUnits: [
            { upper: 'Ơ', lower: 'ơ', label: 'Âm ơ', speak: 'âm ơ, chữ ơ' },
            { upper: '~', lower: '~', label: 'Dấu ngã', speak: 'dấu ngã', isTone: true }
        ],
        recognition: { emoji: '🇻🇳🏞️', html: 'B<span class="hl">ờ</span> hồ có lá c<span class="hl">ờ</span>.', speak: 'Bờ hồ có lá cờ' },
        modelExamples: [{ c: 'b', v: 'ơ', t: 'ngang' }, { c: 'c', v: 'ơ', t: 'huyen' }, { c: 'đ', v: 'ô', t: 'nga' }],
        allowedC: ['b', 'c', 'd', 'đ'], allowedV: ['a', 'e', 'ê', 'o', 'ô', 'ơ'], allowedT: ['ngang', 'huyen', 'sac', 'hoi', 'nang', 'nga'],
        words: [
            { text: 'bơ', hl: 'ơ', emoji: '🥑', note: 'Quả bơ' },
            { text: 'bờ đê', hl: 'ơ', emoji: '🏞️', note: 'Bờ đê' },
            { text: 'cờ đỏ', hl: 'ơ', emoji: '🇻🇳', note: 'Lá cờ đỏ' },
            { text: 'đỗ', hl: 'ô', emoji: '🫘', note: 'Hạt đỗ' }
        ],
        sentences: ['Bà có bơ, đỗ. Bé có cờ đỏ.'],
        writingSamples: [
            { text: 'ơ', guide: 'Viết chữ o cao 2 ô ly, thêm nét râu nhỏ bên phải đỉnh chữ.' },
            { text: 'cờ', guide: 'Chữ c nối sang chữ ơ đều cao 2 ô ly, dấu huyền trên chữ ơ.' }
        ],
        quizzes: [
            { type: 'listen_pick', target: 'đỗ', prompt: 'Phân biệt dấu hỏi / dấu ngã:', options: ['đổ', 'đỗ', 'độ', 'đố'] },
            { type: 'pic_pick', emoji: '🇻🇳', target: 'cờ đỏ', prompt: 'Hình này ứng với từ nào?', options: ['cờ đỏ', 'bờ đê', 'bó cỏ', 'ba ba'] },
            { type: 'listen_pick', target: 'bơ', prompt: 'Nghe cô đọc và chọn đúng tiếng:', options: ['bơ', 'bô', 'bo', 'ba'] }
        ]
    },
    {
        id: 'bai-10', section: 'tap1-am', week: 'Tuần 2', code: 'Bài 10', title: 'Ôn tập Tuần 2', cardBig: 'Ôn tập 2',
        newUnits: [
            { upper: 'O', lower: 'o', label: 'Âm o', speak: 'âm o' },
            { upper: 'Ô', lower: 'ô', label: 'Âm ô', speak: 'âm ô' },
            { upper: 'Ơ', lower: 'ơ', label: 'Âm ơ', speak: 'âm ơ' },
            { upper: 'D', lower: 'd', label: 'Âm dờ', speak: 'âm dờ' },
            { upper: 'Đ', lower: 'đ', label: 'Âm đờ', speak: 'âm đờ' }
        ],
        recognition: { emoji: '📚🌟', html: 'Ôn tập tuần 2: <span class="hl">o, ô, ơ, d, đ</span> và đủ 5 dấu thanh.', speak: 'Ôn tập tuần hai: o, ô, ơ, dờ, đờ và năm dấu thanh' },
        modelExamples: [{ c: 'b', v: 'o', t: 'sac' }, { c: 'c', v: 'ô', t: 'hoi' }, { c: 'đ', v: 'ơ', t: 'nga' }],
        allowedC: ['', 'b', 'c', 'd', 'đ'], allowedV: ['a', 'e', 'ê', 'o', 'ô', 'ơ'], allowedT: ['ngang', 'huyen', 'sac', 'hoi', 'nang', 'nga'],
        words: [
            { text: 'bó cỏ', hl: 'o', emoji: '🌾', note: 'Ôn âm o' },
            { text: 'cổ cò', hl: 'ô', emoji: '🦩', note: 'Ôn âm ô' },
            { text: 'bờ đê', hl: 'đ', emoji: '🏞️', note: 'Ôn âm ơ, đ' },
            { text: 'cờ đỏ', hl: 'ơ', emoji: '🇻🇳', note: 'Ôn âm ơ, đ' }
        ],
        sentences: ['Bố đỡ bà. Bé có ô đỏ. Bê ở bờ đê.'],
        writingSamples: [{ text: 'cờ đỏ', guide: 'Luyện viết từ cờ đỏ đúng độ cao chữ c, ơ (2 ly) và đ (4 ly).' }],
        quizzes: [
            { type: 'listen_pick', target: 'đỡ', prompt: 'Nghe cô đọc và chọn đúng tiếng:', options: ['đỡ', 'đở', 'đợ', 'dỡ'] },
            { type: 'pic_pick', emoji: '🏞️', target: 'bờ đê', prompt: 'Chọn từ đúng với tranh:', options: ['bờ đê', 'cổ cò', 'bó cỏ', 'ba ba'] },
            { type: 'listen_pick', target: 'cổ cò', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['cổ cò', 'cờ đỏ', 'bó cỏ', 'bờ đê'] }
        ]
    },

    // ==================== TUẦN 3 ====================
    {
        id: 'bai-11', section: 'tap1-am', week: 'Tuần 3', code: 'Bài 11', title: 'I i, K k', cardBig: 'I i  K k',
        newUnits: [
            { upper: 'I', lower: 'i', label: 'Âm i', speak: 'âm i, chữ i ngắn' },
            { upper: 'K', lower: 'k', label: 'Âm cờ (chữ ca)', speak: 'âm cờ, chữ ca. Chữ ca luôn đứng trước e, ê, i' }
        ],
        ruleTip: '📌 Quy tắc vàng: Đứng trước e, ê, i phải viết chữ k (không viết chữ c).',
        recognition: { emoji: '🔮📚', html: 'Chị <span class="hl">k</span>ê <span class="hl">k</span>ệ cho bé B<span class="hl">i</span>.', speak: 'Chị kê kệ cho bé Bi' },
        modelExamples: [{ c: 'b', v: 'i', t: 'ngang' }, { c: 'k', v: 'e', t: 'hoi' }, { c: 'k', v: 'ê', t: 'nang' }],
        allowedC: ['b', 'c', 'k', 'd', 'đ'], allowedV: ['a', 'e', 'ê', 'o', 'ô', 'ơ', 'i'], allowedT: ['ngang', 'huyen', 'sac', 'hoi', 'nang', 'nga'],
        words: [
            { text: 'bi', hl: 'i', emoji: '🔮', note: 'Viên bi' },
            { text: 'bí đỏ', hl: 'i', emoji: '🎃', note: 'Quả bí đỏ' },
            { text: 'bờ kè', hl: 'k', emoji: '🧱', note: 'Bờ kè đá' },
            { text: 'kệ', hl: 'k', emoji: '📚', note: 'Kệ gỗ' }
        ],
        sentences: ['Bà bế bé Bi. Bố kê kệ.'],
        writingSamples: [
            { text: 'i', guide: 'Chữ i cao 2 ô ly: nét hất + nét móc ngược + dấu chấm trên đầu.' },
            { text: 'k', guide: 'Chữ k cao 5 ô ly: nét khuyết trên chạm ĐK 6 + nét thắt giữa.' }
        ],
        quizzes: [
            { type: 'rule_check', prompt: 'Điền chữ đúng vào chỗ chấm: "...ẻ vở"', speakPrompt: 'Trước chữ e, con điền chữ cờ hay chữ ca?', options: ['k', 'c'], answer: 'k' },
            { type: 'rule_check', prompt: 'Điền chữ đúng vào chỗ chấm: "...á cờ"', speakPrompt: 'Trước chữ a, con điền chữ cờ hay chữ ca?', options: ['c', 'k'], answer: 'c' },
            { type: 'listen_pick', target: 'bí đỏ', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['bí đỏ', 'bờ kè', 'bó cỏ', 'cờ đỏ'] }
        ]
    },
    {
        id: 'bai-12', section: 'tap1-am', week: 'Tuần 3', code: 'Bài 12', title: 'H h, L l', cardBig: 'H h  L l',
        newUnits: [
            { upper: 'H', lower: 'h', label: 'Âm hờ', speak: 'âm hờ, chữ hờ' },
            { upper: 'L', lower: 'l', label: 'Âm lờ', speak: 'âm lờ, chữ lờ' }
        ],
        recognition: { emoji: '🌊🍃', html: 'Bờ <span class="hl">h</span>ồ có <span class="hl">l</span>á vàng.', speak: 'Bờ hồ có lá vàng' },
        modelExamples: [{ c: 'h', v: 'ô', t: 'huyen' }, { c: 'l', v: 'a', t: 'sac' }, { c: 'l', v: 'ê', t: 'ngang' }],
        allowedC: ['b', 'c', 'k', 'd', 'đ', 'h', 'l'], allowedV: ['a', 'e', 'ê', 'o', 'ô', 'ơ', 'i'], allowedT: ['ngang', 'huyen', 'sac', 'hoi', 'nang', 'nga'],
        words: [
            { text: 'bờ hồ', hl: 'h', emoji: '🌊', note: 'Bờ hồ' },
            { text: 'hổ', hl: 'h', emoji: '🐯', note: 'Con hổ' },
            { text: 'lá', hl: 'l', emoji: '🍃', note: 'Chiếc lá' },
            { text: 'lê', hl: 'l', emoji: '🍐', note: 'Quả lê' }
        ],
        sentences: ['Hà có lá cờ đỏ. Bờ hồ có cỏ.'],
        writingSamples: [
            { text: 'h', guide: 'Chữ h cao 5 ô ly: nét khuyết trên chạm ĐK 6 + nét móc hai đầu.' },
            { text: 'l', guide: 'Chữ l cao 5 ô ly: nét khuyết trên kéo thẳng nối móc ngược.' }
        ],
        quizzes: [
            { type: 'listen_pick', target: 'lá', prompt: 'Nghe cô đọc và chọn đúng tiếng:', options: ['lá', 'há', 'bá', 'đá'] },
            { type: 'pic_pick', emoji: '🐯', target: 'hổ', prompt: 'Con vật trong tranh là tiếng nào?', options: ['hổ', 'hồ', 'lọ', 'bò'] },
            { type: 'listen_pick', target: 'lê', prompt: 'Nghe cô đọc và chọn đúng tiếng:', options: ['lê', 'hê', 'bê', 'dê'] }
        ]
    },
    {
        id: 'bai-13', section: 'tap1-am', week: 'Tuần 3', code: 'Bài 13', title: 'U u, Ư ư', cardBig: 'U u  Ư ư',
        newUnits: [
            { upper: 'U', lower: 'u', label: 'Âm u', speak: 'âm u, chữ u' },
            { upper: 'Ư', lower: 'ư', label: 'Âm ư', speak: 'âm ư, chữ ư' }
        ],
        recognition: { emoji: '🍈🦁', html: 'Bà cho bé đ<span class="hl">u</span> đ<span class="hl">ủ</span>.', speak: 'Bà cho bé đu đủ' },
        modelExamples: [{ c: 'đ', v: 'u', t: 'hoi' }, { c: 'c', v: 'u', t: 'hoi' }, { c: 'l', v: 'ư', t: 'huyen' }],
        allowedC: ['b', 'c', 'k', 'd', 'đ', 'h', 'l'], allowedV: ['a', 'e', 'ê', 'o', 'ô', 'ơ', 'i', 'u', 'ư'], allowedT: ['ngang', 'huyen', 'sac', 'hoi', 'nang', 'nga'],
        words: [
            { text: 'đu đủ', hl: 'u', emoji: '🍈', note: 'Quả đu đủ' },
            { text: 'củ', hl: 'u', emoji: '🥔', note: 'Củ khoai, củ từ' },
            { text: 'lừ đừ', hl: 'ư', emoji: '🐢', note: 'Đi chậm lừ đừ' }
        ],
        sentences: ['Bà có đu đủ, lê, bí đỏ.'],
        writingSamples: [
            { text: 'u', guide: 'Chữ u cao 2 ô ly: nét hất + hai nét móc ngược.' },
            { text: 'ư', guide: 'Viết chữ u cao 2 ô ly, thêm nét râu nhỏ bên phải.' }
        ],
        quizzes: [
            { type: 'listen_pick', target: 'đu đủ', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['đu đủ', 'lừ đừ', 'bí đỏ', 'cổ cò'] },
            { type: 'listen_pick', target: 'lừ đừ', prompt: 'Phân biệt u / ư: Chọn đúng từ cô đọc:', options: ['lừ đừ', 'lu đu', 'đu đủ', 'bờ hồ'] },
            { type: 'pic_pick', emoji: '🍈', target: 'đu đủ', prompt: 'Quả trong tranh là gì?', options: ['đu đủ', 'bí đỏ', 'lê', 'bơ'] }
        ]
    },
    {
        id: 'bai-14', section: 'tap1-am', week: 'Tuần 3', code: 'Bài 14', title: 'Ch ch, Kh kh', cardBig: 'Ch  Kh',
        newUnits: [
            { upper: 'Ch', lower: 'ch', label: 'Âm chờ', speak: 'âm chờ' },
            { upper: 'Kh', lower: 'kh', label: 'Âm khờ', speak: 'âm khờ' }
        ],
        recognition: { emoji: '🐒⭐', html: '<span class="hl">Ch</span>ú <span class="hl">kh</span>ỉ hái <span class="hl">kh</span>ế.', speak: 'Chú khỉ hái khế' },
        modelExamples: [{ c: 'ch', v: 'ơ', t: 'nang' }, { c: 'kh', v: 'ê', t: 'sac' }, { c: 'kh', v: 'i', t: 'hoi' }],
        allowedC: ['b', 'c', 'k', 'đ', 'h', 'l', 'ch', 'kh'], allowedV: ['a', 'e', 'ê', 'o', 'ô', 'ơ', 'i', 'u', 'ư'], allowedT: ['ngang', 'huyen', 'sac', 'hoi', 'nang', 'nga'],
        words: [
            { text: 'chợ', hl: 'ch', emoji: '🛒', note: 'Đi chợ' },
            { text: 'chả cá', hl: 'ch', emoji: '🍥', note: 'Món chả cá' },
            { text: 'khế', hl: 'kh', emoji: '⭐', note: 'Quả khế' },
            { text: 'khỉ', hl: 'kh', emoji: '🐒', note: 'Con khỉ' }
        ],
        sentences: ['Bà đi chợ. Bà cho bé khế, đu đủ.'],
        writingSamples: [
            { text: 'ch', guide: 'Chữ c cao 2 ly nối liền nét sang chữ h cao 5 ly.' },
            { text: 'kh', guide: 'Chữ k cao 5 ly nối liền nét sang chữ h cao 5 ly.' }
        ],
        quizzes: [
            { type: 'pic_pick', emoji: '🐒', target: 'khỉ', prompt: 'Con vật trong tranh là chữ nào?', options: ['khỉ', 'chỉ', 'bí', 'hổ'] },
            { type: 'listen_pick', target: 'chả cá', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['chả cá', 'cá kho', 'bờ kè', 'đu đủ'] },
            { type: 'listen_pick', target: 'khế', prompt: 'Nghe cô đọc và chọn đúng tiếng:', options: ['khế', 'chế', 'bế', 'kế'] }
        ]
    },
    {
        id: 'bai-15', section: 'tap1-am', week: 'Tuần 3', code: 'Bài 15', title: 'Ôn tập Tuần 3', cardBig: 'Ôn tập 3',
        newUnits: [
            { upper: 'I', lower: 'i', label: 'Âm i', speak: 'âm i' },
            { upper: 'K', lower: 'k', label: 'Chữ ca', speak: 'âm cờ, chữ ca' },
            { upper: 'H', lower: 'h', label: 'Âm hờ', speak: 'âm hờ' },
            { upper: 'L', lower: 'l', label: 'Âm lờ', speak: 'âm lờ' },
            { upper: 'Ch', lower: 'ch', label: 'Âm chờ', speak: 'âm chờ' },
            { upper: 'Kh', lower: 'kh', label: 'Âm khờ', speak: 'âm khờ' }
        ],
        recognition: { emoji: '📖⭐', html: 'Ôn tập tuần 3: <span class="hl">i, k, h, l, u, ư, ch, kh</span>.', speak: 'Ôn tập tuần ba: i, ca, hờ, lờ, u, ư, chờ, khờ' },
        modelExamples: [{ c: 'k', v: 'ê', t: 'nang' }, { c: 'ch', v: 'a', t: 'hoi' }, { c: 'kh', v: 'o', t: 'ngang' }],
        allowedC: ['', 'b', 'c', 'k', 'd', 'đ', 'h', 'l', 'ch', 'kh'], allowedV: ['a', 'e', 'ê', 'o', 'ô', 'ơ', 'i', 'u', 'ư'], allowedT: ['ngang', 'huyen', 'sac', 'hoi', 'nang', 'nga'],
        words: [
            { text: 'bờ kè', hl: 'k', emoji: '🧱', note: 'Ôn luật c/k' },
            { text: 'đu đủ', hl: 'u', emoji: '🍈', note: 'Ôn âm u' },
            { text: 'cá kho', hl: 'kh', emoji: '🍲', note: 'Ôn âm kh' },
            { text: 'chả cá', hl: 'ch', emoji: '🍥', note: 'Ôn âm ch' }
        ],
        sentences: ['Chị Hà bế bé Bi đi bộ ở bờ hồ.'],
        writingSamples: [{ text: 'cá kho', guide: 'Viết chữ cá cách chữ kho một con chữ o.' }],
        quizzes: [
            { type: 'rule_check', prompt: 'Điền c hay k vào chỗ chấm: "bờ ...è"', speakPrompt: 'Trước chữ e trong từ bờ kè, con điền chữ cờ hay chữ ca?', options: ['k', 'c'], answer: 'k' },
            { type: 'listen_pick', target: 'cá kho', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['cá kho', 'chả cá', 'đu đủ', 'bờ hồ'] },
            { type: 'pic_pick', emoji: '🛒', target: 'chợ', prompt: 'Hình này ứng với tiếng nào?', options: ['chợ', 'hồ', 'kệ', 'lá'] }
        ]
    },

    // ==================== TUẦN 4 ====================
    {
        id: 'bai-16', section: 'tap1-am', week: 'Tuần 4', code: 'Bài 16', title: 'M m, N n', cardBig: 'M m  N n',
        newUnits: [
            { upper: 'M', lower: 'm', label: 'Âm mờ', speak: 'âm mờ, chữ mờ' },
            { upper: 'N', lower: 'n', label: 'Âm nờ', speak: 'âm nờ, chữ nờ' }
        ],
        recognition: { emoji: '👩🍑', html: '<span class="hl">M</span>ẹ mua <span class="hl">n</span>a, <span class="hl">m</span>ơ cho bé.', speak: 'Mẹ mua na, mơ cho bé' },
        modelExamples: [{ c: 'm', v: 'e', t: 'nang' }, { c: 'n', v: 'a', t: 'ngang' }, { c: 'n', v: 'ô', t: 'ngang' }],
        allowedC: ['b', 'c', 'k', 'h', 'l', 'ch', 'kh', 'm', 'n'], allowedV: ['a', 'e', 'ê', 'o', 'ô', 'ơ', 'i', 'u', 'ư'], allowedT: ['ngang', 'huyen', 'sac', 'hoi', 'nang', 'nga'],
        words: [
            { text: 'mẹ', hl: 'm', emoji: '👩', note: 'Mẹ của bé' },
            { text: 'cá mè', hl: 'm', emoji: '🐟', note: 'Con cá mè' },
            { text: 'na', hl: 'n', emoji: '🍈', note: 'Quả na' },
            { text: 'ca nô', hl: 'n', emoji: '🚤', note: 'Chiếc ca nô' }
        ],
        sentences: ['Mẹ đi chợ. Mẹ cho bé na, mơ.'],
        writingSamples: [
            { text: 'm', guide: 'Chữ m cao 2 ô ly: hai nét móc xuôi + một nét móc hai đầu.' },
            { text: 'n', guide: 'Chữ n cao 2 ô ly: một nét móc xuôi + một nét móc hai đầu.' }
        ],
        quizzes: [
            { type: 'listen_pick', target: 'na', prompt: 'Phân biệt l / n: Nghe cô đọc và chọn đúng tiếng:', options: ['na', 'la', 'ma', 'ba'] },
            { type: 'pic_pick', emoji: '🚤', target: 'ca nô', prompt: 'Phương tiện trong tranh là gì?', options: ['ca nô', 'cá mè', 'bờ đê', 'đu đủ'] },
            { type: 'listen_pick', target: 'cá mè', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['cá mè', 'ca nô', 'chả cá', 'lá cờ'] }
        ]
    },
    {
        id: 'bai-17', section: 'tap1-am', week: 'Tuần 4', code: 'Bài 17', title: 'G g, Gi gi', cardBig: 'G g  Gi gi',
        newUnits: [
            { upper: 'G', lower: 'g', label: 'Âm gờ đơn', speak: 'âm gờ, chữ gờ đơn' },
            { upper: 'Gi', lower: 'gi', label: 'Âm gi', speak: 'âm di, chữ gi' }
        ],
        recognition: { emoji: '🐔🧺', html: 'Bà có <span class="hl">gi</span>ỏ khế, <span class="hl">g</span>à <span class="hl">g</span>ô.', speak: 'Bà có giỏ khế, gà gô' },
        modelExamples: [{ c: 'g', v: 'a', t: 'huyen' }, { c: 'g', v: 'ô', t: 'nga' }, { c: 'gi', v: 'o', t: 'hoi' }],
        allowedC: ['b', 'c', 'k', 'đ', 'l', 'm', 'n', 'g', 'gi'], allowedV: ['a', 'e', 'ê', 'o', 'ô', 'ơ', 'i', 'u', 'ư'], allowedT: ['ngang', 'huyen', 'sac', 'hoi', 'nang', 'nga'],
        words: [
            { text: 'gà gô', hl: 'g', emoji: '🐔', note: 'Con gà gô' },
            { text: 'gỗ', hl: 'g', emoji: '🪵', note: 'Khúc gỗ' },
            { text: 'giỏ cá', hl: 'gi', emoji: '🧺', note: 'Giỏ đựng cá' },
            { text: 'giá đỗ', hl: 'gi', emoji: '🌱', note: 'Rau giá đỗ' }
        ],
        sentences: ['Bà có giỏ khế, giá đỗ. Mẹ có gà gô.'],
        writingSamples: [
            { text: 'g', guide: 'Chữ g cao 5 ly (2 ly trên ĐK 1 và nét khuyết dưới kéo xuống 3 ly).' },
            { text: 'giỏ', guide: 'Chữ gi nối sang o thành gio, đặt dấu hỏi trên chữ o.' }
        ],
        quizzes: [
            { type: 'pic_pick', emoji: '🐔', target: 'gà gô', prompt: 'Chọn từ đúng với hình:', options: ['gà gô', 'cá mè', 'ca nô', 'đu đủ'] },
            { type: 'listen_pick', target: 'giá đỗ', prompt: 'Phân biệt d / gi: Chọn đúng từ cô đọc:', options: ['giá đỗ', 'da đỗ', 'gà gô', 'giỏ cá'] },
            { type: 'listen_pick', target: 'gỗ', prompt: 'Nghe cô đọc và chọn đúng tiếng:', options: ['gỗ', 'gổ', 'cỗ', 'đỗ'] }
        ]
    },
    {
        id: 'bai-18', section: 'tap1-am', week: 'Tuần 4', code: 'Bài 18', title: 'Gh gh, Nh nh', cardBig: 'Gh  Nh',
        newUnits: [
            { upper: 'Gh', lower: 'gh', label: 'Gờ ghép', speak: 'âm gờ, chữ gờ ghép, luôn đứng trước e, ê, i' },
            { upper: 'Nh', lower: 'nh', label: 'Âm nhờ', speak: 'âm nhờ' }
        ],
        ruleTip: '📌 Quy tắc chính tả: Trước e, ê, i phải viết "gh" (gờ ghép), không viết "g" đơn.',
        recognition: { emoji: '🪑🏠', html: 'Ở <span class="hl">nh</span>à bà có <span class="hl">gh</span>ế gỗ.', speak: 'Ở nhà bà có ghế gỗ' },
        modelExamples: [{ c: 'gh', v: 'ê', t: 'sac' }, { c: 'gh', v: 'e', t: 'nang' }, { c: 'nh', v: 'a', t: 'huyen' }],
        allowedC: ['b', 'c', 'k', 'g', 'gh', 'nh', 'm', 'n'], allowedV: ['a', 'e', 'ê', 'o', 'ô', 'ơ', 'i', 'u', 'ư'], allowedT: ['ngang', 'huyen', 'sac', 'hoi', 'nang', 'nga'],
        words: [
            { text: 'ghế gỗ', hl: 'gh', emoji: '🪑', note: 'Ghế dùng gh, gỗ dùng g' },
            { text: 'ghẹ', hl: 'gh', emoji: '🦀', note: 'Con ghẹ biển' },
            { text: 'nhà', hl: 'nh', emoji: '🏠', note: 'Ngôi nhà' },
            { text: 'nho', hl: 'nh', emoji: '🍇', note: 'Quả nho' }
        ],
        sentences: ['Nhà bà có ghế gỗ, có nho.'],
        writingSamples: [
            { text: 'ghế', guide: 'Trước ê viết gh (g nối liền sang h) rồi nối sang chữ ê, dấu sắc.' },
            { text: 'nhà', guide: 'Chữ n cao 2 ly nối sang h cao 5 ly và chữ a cao 2 ly.' }
        ],
        quizzes: [
            { type: 'rule_check', prompt: 'Điền g hay gh vào chỗ chấm: "...ế gỗ"', speakPrompt: 'Trước chữ ê trong từ ghế gỗ, con điền gờ đơn hay gờ ghép?', options: ['gh', 'g'], answer: 'gh' },
            { type: 'rule_check', prompt: 'Điền g hay gh vào chỗ chấm: "con ...à"', speakPrompt: 'Trước chữ a trong từ con gà, con điền gờ đơn hay gờ ghép?', options: ['g', 'gh'], answer: 'g' },
            { type: 'pic_pick', emoji: '🍇', target: 'nho', prompt: 'Quả trong tranh là gì?', options: ['nho', 'na', 'khế', 'lê'] }
        ]
    },
    {
        id: 'bai-19', section: 'tap1-am', week: 'Tuần 4', code: 'Bài 19', title: 'Ng ng, Ngh ngh', cardBig: 'Ng  Ngh',
        newUnits: [
            { upper: 'Ng', lower: 'ng', label: 'Ngờ đơn', speak: 'âm ngờ, chữ ngờ đơn' },
            { upper: 'Ngh', lower: 'ngh', label: 'Ngờ ghép', speak: 'âm ngờ, chữ ngờ ghép, luôn đứng trước e, ê, i' }
        ],
        ruleTip: '📌 Quy tắc chính tả: Trước e, ê, i phải viết "ngh" (ngờ ghép 3 con chữ), không viết "ng" đơn.',
        recognition: { emoji: '🐃🌽', html: 'Chú <span class="hl">ngh</span>é ăn cỏ, ăn <span class="hl">ng</span>ô.', speak: 'Chú nghé ăn cỏ, ăn ngô' },
        modelExamples: [{ c: 'ng', v: 'ô', t: 'ngang' }, { c: 'ngh', v: 'e', t: 'sac' }, { c: 'ngh', v: 'i', t: 'hoi' }],
        allowedC: ['c', 'k', 'g', 'gh', 'ng', 'ngh', 'nh'], allowedV: ['a', 'e', 'ê', 'o', 'ô', 'ơ', 'i', 'u', 'ư'], allowedT: ['ngang', 'huyen', 'sac', 'hoi', 'nang', 'nga'],
        words: [
            { text: 'ngô', hl: 'ng', emoji: '🌽', note: 'Bắp ngô' },
            { text: 'cá ngừ', hl: 'ng', emoji: '🐟', note: 'Cá ngừ biển' },
            { text: 'nghé', hl: 'ngh', emoji: '🐃', note: 'Con nghé' },
            { text: 'củ nghệ', hl: 'ngh', emoji: '🫚', note: 'Củ nghệ vàng' }
        ],
        sentences: ['Nghé ở bờ đê. Bà có ngô, củ nghệ.'],
        writingSamples: [
            { text: 'ngô', guide: 'Trước ô dùng ng đơn (n nối g) ghép với chữ ô.' },
            { text: 'nghé', guide: 'Trước e dùng ngh ghép (n-g-h nối liền) ghép với e, dấu sắc.' }
        ],
        quizzes: [
            { type: 'rule_check', prompt: 'Điền ng hay ngh vào chỗ chấm: "củ ...ệ"', speakPrompt: 'Trước chữ ê trong từ củ nghệ, con điền ngờ đơn hay ngờ ghép?', options: ['ngh', 'ng'], answer: 'ngh' },
            { type: 'rule_check', prompt: 'Điền ng hay ngh vào chỗ chấm: "cá ...ừ"', speakPrompt: 'Trước chữ ư trong từ cá ngừ, con điền ngờ đơn hay ngờ ghép?', options: ['ng', 'ngh'], answer: 'ng' },
            { type: 'pic_pick', emoji: '🐃', target: 'nghé', prompt: 'Con vật trong tranh là chữ nào?', options: ['nghé', 'dê', 'bò', 'hổ'] }
        ]
    },
    {
        id: 'bai-20', section: 'tap1-am', week: 'Tuần 4', code: 'Bài 20', title: 'Ôn tập Tuần 4', cardBig: 'Ôn tập 4',
        newUnits: [
            { upper: 'M', lower: 'm', label: 'Âm mờ', speak: 'âm mờ' },
            { upper: 'N', lower: 'n', label: 'Âm nờ', speak: 'âm nờ' },
            { upper: 'Gh', lower: 'gh', label: 'Gờ ghép', speak: 'gờ ghép' },
            { upper: 'Ngh', lower: 'ngh', label: 'Ngờ ghép', speak: 'ngờ ghép' }
        ],
        recognition: { emoji: '📖⭐', html: 'Ôn tập tuần 4: <span class="hl">m, n, g, gi, gh, nh, ng, ngh</span>.', speak: 'Ôn tập tuần bốn và quy tắc gờ ghép, ngờ ghép' },
        modelExamples: [{ c: 'gh', v: 'ê', t: 'sac' }, { c: 'ngh', v: 'ê', t: 'nang' }, { c: 'gi', v: 'a', t: 'sac' }],
        allowedC: ['', 'b', 'c', 'k', 'g', 'gh', 'gi', 'ng', 'ngh', 'nh', 'm', 'n', 'kh'], allowedV: ['a', 'e', 'ê', 'o', 'ô', 'ơ', 'i', 'u', 'ư'], allowedT: ['ngang', 'huyen', 'sac', 'hoi', 'nang', 'nga'],
        words: [
            { text: 'ghế gỗ', hl: 'gh', emoji: '🪑', note: 'Ôn g / gh' },
            { text: 'chú nghé', hl: 'ngh', emoji: '🐃', note: 'Ôn ngh' },
            { text: 'nho khô', hl: 'nh', emoji: '🍇', note: 'Ôn nh, kh' },
            { text: 'giá đỗ', hl: 'gi', emoji: '🌱', note: 'Ôn gi' }
        ],
        sentences: ['Nhà cô Nga ở bờ hồ. Cô cho bé nho khô, ngô.'],
        writingSamples: [{ text: 'ghế gỗ', guide: 'Phân biệt chính tả: ghế viết gh, gỗ viết g đơn.' }],
        quizzes: [
            { type: 'rule_check', prompt: 'Từ nào viết ĐÚNG chính tả?', speakPrompt: 'Con hãy nhìn kỹ xem từ nào viết đúng chính tả nhé', options: ['ghế gỗ', 'gế gỗ', 'ghế ghỗ', 'ngế gỗ'], answer: 'ghế gỗ' },
            { type: 'rule_check', prompt: 'Từ nào viết ĐÚNG chính tả?', speakPrompt: 'Từ nào dưới đây viết đúng quy tắc ngờ ghép?', options: ['chú nghé', 'chú ngé', 'nghô nếp', 'cá nghừ'], answer: 'chú nghé' },
            { type: 'listen_pick', target: 'nho khô', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['nho khô', 'ca nô', 'gà gô', 'giá đỗ'] }
        ]
    },

    // ==================== TUẦN 5 ====================
    {
        id: 'bai-21', section: 'tap1-am', week: 'Tuần 5', code: 'Bài 21', title: 'R r, S s', cardBig: 'R r  S s',
        newUnits: [
            { upper: 'R', lower: 'r', label: 'Âm rờ', speak: 'âm rờ, chữ rờ' },
            { upper: 'S', lower: 's', label: 'Âm sờ', speak: 'âm sờ, chữ sờ' }
        ],
        recognition: { emoji: '🧺🐦', html: 'Chim <span class="hl">s</span>ẻ đỗ ở <span class="hl">r</span>ổ cá.', speak: 'Chim sẻ đỗ ở rổ cá' },
        modelExamples: [{ c: 'r', v: 'ô', t: 'hoi' }, { c: 's', v: 'e', t: 'hoi' }, { c: 's', v: 'u', t: 'ngang' }],
        allowedC: ['b', 'c', 'k', 'h', 'l', 'm', 'n', 'r', 's'], allowedV: ['a', 'e', 'ê', 'o', 'ô', 'ơ', 'i', 'u', 'ư'], allowedT: ['ngang', 'huyen', 'sac', 'hoi', 'nang', 'nga'],
        words: [
            { text: 'rổ cá', hl: 'r', emoji: '🧺', note: 'Rổ đựng cá' },
            { text: 'cá rô', hl: 'r', emoji: '🐟', note: 'Con cá rô' },
            { text: 'sẻ', hl: 's', emoji: '🐦', note: 'Chim sẻ nhỏ' },
            { text: 'su su', hl: 's', emoji: '🥒', note: 'Quả su su' }
        ],
        sentences: ['Mẹ đi chợ có rổ cá rô, su su.'],
        writingSamples: [
            { text: 'r', guide: 'Chữ r cao 2,25 ô ly (nét thắt nhô nhẹ lên trên ĐK 3).' },
            { text: 's', guide: 'Chữ s cao 2,25 ô ly, có vòng thắt nhỏ trên ĐK 3.' }
        ],
        quizzes: [
            { type: 'listen_pick', target: 'cá rô', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['cá rô', 'su su', 'cá mè', 'ca nô'] },
            { type: 'pic_pick', emoji: '🥒', target: 'su su', prompt: 'Quả trong tranh là từ nào?', options: ['su su', 'bí đỏ', 'đu đủ', 'cà'] },
            { type: 'listen_pick', target: 'rổ', prompt: 'Phân biệt r / g: Chọn đúng tiếng cô đọc:', options: ['rổ', 'gỗ', 'hổ', 'cổ'] }
        ]
    },
    {
        id: 'bai-22', section: 'tap1-am', week: 'Tuần 5', code: 'Bài 22', title: 'T t, Tr tr', cardBig: 'T t  Tr tr',
        newUnits: [
            { upper: 'T', lower: 't', label: 'Âm tờ', speak: 'âm tờ, chữ tờ' },
            { upper: 'Tr', lower: 'tr', label: 'Âm trờ', speak: 'âm trờ' }
        ],
        recognition: { emoji: '🎍🪺', html: 'Bờ hồ có khóm <span class="hl">tr</span>e, có <span class="hl">t</span>ổ cò.', speak: 'Bờ hồ có khóm tre, có tổ cò' },
        modelExamples: [{ c: 't', v: 'ô', t: 'hoi' }, { c: 'tr', v: 'e', t: 'ngang' }, { c: 'tr', v: 'ê', t: 'ngang' }],
        allowedC: ['c', 'ch', 'h', 'l', 'r', 's', 't', 'tr'], allowedV: ['a', 'e', 'ê', 'o', 'ô', 'ơ', 'i', 'u', 'ư'], allowedT: ['ngang', 'huyen', 'sac', 'hoi', 'nang', 'nga'],
        words: [
            { text: 'tổ cò', hl: 't', emoji: '🪺', note: 'Tổ chim cò' },
            { text: 'sư tử', hl: 't', emoji: '🦁', note: 'Con sư tử' },
            { text: 'tre', hl: 'tr', emoji: '🎍', note: 'Cây tre xanh' },
            { text: 'cá trê', hl: 'tr', emoji: '🐟', note: 'Con cá trê' }
        ],
        sentences: ['Bờ hồ có tre, có tổ cò. Hồ có cá rô, cá trê.'],
        writingSamples: [
            { text: 't', guide: 'Chữ t cao 3 ô ly (chạm ĐK 4), nét gạch ngang nằm trên ĐK 3.' },
            { text: 'tre', guide: 'Chữ t cao 3 ly nối liền nét sang chữ r và chữ e.' }
        ],
        quizzes: [
            { type: 'listen_pick', target: 'cá trê', prompt: 'Phân biệt ch / tr: Chọn đúng từ cô đọc:', options: ['cá trê', 'cá chê', 'cá mè', 'cá rô'] },
            { type: 'pic_pick', emoji: '🦁', target: 'sư tử', prompt: 'Con vật trong tranh là gì?', options: ['sư tử', 'cá trê', 'tổ cò', 'gà gô'] },
            { type: 'listen_pick', target: 'tổ cò', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['tổ cò', 'cổ cò', 'rổ cá', 'bờ hồ'] }
        ]
    },
    {
        id: 'bai-23', section: 'tap1-am', week: 'Tuần 5', code: 'Bài 23', title: 'Th th, ia', cardBig: 'Th  ia',
        newUnits: [
            { upper: 'Th', lower: 'th', label: 'Âm thờ', speak: 'âm thờ' },
            { upper: 'IA', lower: 'ia', label: 'Vần ia (i - a - ia)', speak: 'i, a, ia, vần ia', isRhyme: true }
        ],
        recognition: { emoji: '🐰🎋', html: '<span class="hl">Th</span>ỏ thích ăn m<span class="hl">ía</span>.', speak: 'Thỏ thích ăn mía' },
        modelExamples: [{ c: 'th', v: 'o', t: 'hoi' }, { c: 'm', v: 'ia', t: 'sac' }, { c: 'đ', v: 'ia', t: 'nga' }],
        allowedC: ['b', 'c', 'ch', 'đ', 'm', 'n', 't', 'th', 'tr'], allowedV: ['a', 'o', 'ô', 'ơ', 'e', 'i', 'ư', 'ia'], allowedT: ['ngang', 'huyen', 'sac', 'hoi', 'nang', 'nga'],
        words: [
            { text: 'thỏ', hl: 'th', emoji: '🐰', note: 'Con thỏ' },
            { text: 'lá thư', hl: 'th', emoji: '✉️', note: 'Bức thư' },
            { text: 'mía', hl: 'ia', emoji: '🎋', note: 'Cây mía ngọt' },
            { text: 'đĩa', hl: 'ia', emoji: '🍽️', note: 'Cái đĩa' }
        ],
        sentences: ['Thỏ có bó cỏ. Bà chia mía cho bé.'],
        writingSamples: [
            { text: 'th', guide: 'Chữ t cao 3 ly nối liền nét sang chữ h cao 5 ly.' },
            { text: 'mía', guide: 'Vần ia không có âm cuối nên dấu sắc đặt trên chữ i.' }
        ],
        quizzes: [
            { type: 'pic_pick', emoji: '🐰', target: 'thỏ', prompt: 'Con vật trong tranh là tiếng nào?', options: ['thỏ', 'tổ', 'hổ', 'rổ'] },
            { type: 'listen_pick', target: 'lá thư', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['lá thư', 'sư tử', 'tổ cò', 'bờ đê'] },
            { type: 'listen_pick', target: 'mía', prompt: 'Nghe cô đọc và chọn tiếng có vần ia:', options: ['mía', 'mơ', 'má', 'mè'] }
        ]
    },
    {
        id: 'bai-24', section: 'tap1-am', week: 'Tuần 5', code: 'Bài 24', title: 'ua, ưa', cardBig: 'ua  ưa',
        newUnits: [
            { upper: 'UA', lower: 'ua', label: 'Vần ua (u - a - ua)', speak: 'u, a, ua, vần ua', isRhyme: true },
            { upper: 'ƯA', lower: 'ưa', label: 'Vần ưa (ư - a - ưa)', speak: 'ư, a, ưa, vần ưa', isRhyme: true }
        ],
        recognition: { emoji: '🐢🍉', html: 'Mẹ đi chợ m<span class="hl">ua</span> d<span class="hl">ưa</span>, cà ch<span class="hl">ua</span>.', speak: 'Mẹ đi chợ mua dưa, cà chua' },
        modelExamples: [{ c: 'c', v: 'ua', t: 'ngang' }, { c: 'r', v: 'ua', t: 'huyen' }, { c: 'd', v: 'ưa', t: 'ngang' }],
        allowedC: ['c', 'ch', 'd', 'đ', 'm', 'r', 's', 'th', 'tr'], allowedV: ['a', 'ia', 'ua', 'ưa'], allowedT: ['ngang', 'huyen', 'sac', 'hoi', 'nang', 'nga'],
        words: [
            { text: 'cua', hl: 'ua', emoji: '🦀', note: 'Con cua' },
            { text: 'cà chua', hl: 'ua', emoji: '🍅', note: 'Quả cà chua' },
            { text: 'dưa', hl: 'ưa', emoji: '🍉', note: 'Quả dưa' },
            { text: 'sữa chua', hl: 'ưa', emoji: '🥛', note: 'Hộp sữa chua' }
        ],
        sentences: ['Mẹ đi chợ mua cua, mía, dưa, cà chua.'],
        writingSamples: [
            { text: 'cua', guide: 'Chữ c nối liền sang vần ua đều cao 2 ô ly.' },
            { text: 'sữa', guide: 'Vần ưa đặt dấu ngã ngay trên chữ ư.' }
        ],
        quizzes: [
            { type: 'listen_pick', target: 'cà chua', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['cà chua', 'sữa chua', 'rổ cua', 'lá thư'] },
            { type: 'pic_pick', emoji: '🍉', target: 'dưa', prompt: 'Quả trong tranh là tiếng nào?', options: ['dưa', 'dua', 'mía', 'cua'] },
            { type: 'listen_pick', target: 'sữa', prompt: 'Phân biệt ua / ưa: Chọn đúng tiếng cô đọc:', options: ['sữa', 'sua', 'chưa', 'mưa'] }
        ]
    },
    {
        id: 'bai-25', section: 'tap1-am', week: 'Tuần 5', code: 'Bài 25', title: 'Ôn tập Tuần 5', cardBig: 'Ôn tập 5',
        newUnits: [
            { upper: 'Tr', lower: 'tr', label: 'Âm trờ', speak: 'âm trờ' },
            { upper: 'Th', lower: 'th', label: 'Âm thờ', speak: 'âm thờ' },
            { upper: 'IA', lower: 'ia', label: 'Vần ia', speak: 'vần ia', isRhyme: true },
            { upper: 'UA', lower: 'ua', label: 'Vần ua', speak: 'vần ua', isRhyme: true },
            { upper: 'ƯA', lower: 'ưa', label: 'Vần ưa', speak: 'vần ưa', isRhyme: true }
        ],
        recognition: { emoji: '📖⭐', html: 'Ôn tập tuần 5: <span class="hl">r, s, t, tr, th</span> và <span class="hl">ia, ua, ưa</span>.', speak: 'Ôn tập tuần năm: rờ, sờ, tờ, trờ, thờ và ia, ua, ưa' },
        modelExamples: [{ c: 'm', v: 'ia', t: 'sac' }, { c: 'm', v: 'ua', t: 'ngang' }, { c: 'm', v: 'ưa', t: 'ngang' }],
        allowedC: ['b', 'c', 'ch', 'd', 'đ', 'm', 'r', 's', 't', 'th', 'tr'], allowedV: ['a', 'e', 'ê', 'o', 'ô', 'ơ', 'u', 'ư', 'ia', 'ua', 'ưa'], allowedT: ['ngang', 'huyen', 'sac', 'hoi', 'nang', 'nga'],
        words: [
            { text: 'sư tử', hl: 't', emoji: '🦁', note: 'Ôn s, t' },
            { text: 'lá thư', hl: 'th', emoji: '✉️', note: 'Ôn th' },
            { text: 'cà chua', hl: 'ua', emoji: '🍅', note: 'Ôn ua' },
            { text: 'sữa chua', hl: 'ưa', emoji: '🥛', note: 'Ôn ưa, ua' }
        ],
        sentences: ['Trưa hè, bà bổ dưa cho bé. Mẹ mua sữa chua.'],
        writingSamples: [{ text: 'mùa mưa', guide: 'Đặt dấu huyền của tiếng mùa trên chữ u (vần ua).' }],
        quizzes: [
            { type: 'listen_pick', target: 'sữa chua', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['sữa chua', 'cà chua', 'lá thư', 'sư tử'] },
            { type: 'listen_pick', target: 'trưa', prompt: 'Phân biệt tr / ch: Chọn đúng tiếng cô đọc:', options: ['trưa', 'chưa', 'mưa', 'dưa'] },
            { type: 'pic_pick', emoji: '🍅', target: 'cà chua', prompt: 'Chọn từ phù hợp với tranh:', options: ['cà chua', 'su su', 'đu đủ', 'bí đỏ'] }
        ]
    },

    // ==================== TUẦN 6 ====================
    {
        id: 'bai-26', section: 'tap1-am', week: 'Tuần 6', code: 'Bài 26', title: 'Ph ph, Qu qu', cardBig: 'Ph  Qu',
        newUnits: [
            { upper: 'Ph', lower: 'ph', label: 'Âm phờ', speak: 'âm phờ' },
            { upper: 'Qu', lower: 'qu', label: 'Âm quờ', speak: 'âm quờ, chữ q luôn đi liền với chữ u' }
        ],
        recognition: { emoji: '🍜🎁', html: 'Bố đưa bé ra <span class="hl">ph</span>ố, bà gửi <span class="hl">qu</span>à <span class="hl">qu</span>ê.', speak: 'Bố đưa bé ra phố, bà gửi quà quê' },
        modelExamples: [{ c: 'ph', v: 'ơ', t: 'hoi' }, { c: 'qu', v: 'a', t: 'hoi' }, { c: 'qu', v: 'ê', t: 'ngang' }],
        allowedC: ['b', 'c', 'k', 'ph', 'qu', 'l', 'm', 'nh'], allowedV: ['a', 'e', 'ê', 'o', 'ô', 'ơ', 'i'], allowedT: ['ngang', 'huyen', 'sac', 'hoi', 'nang', 'nga'],
        words: [
            { text: 'phố cổ', hl: 'ph', emoji: '🏙️', note: 'Khu phố cổ' },
            { text: 'phở bò', hl: 'ph', emoji: '🍜', note: 'Tô phở bò' },
            { text: 'quà quê', hl: 'qu', emoji: '🎁', note: 'Món quà quê' },
            { text: 'quả lê', hl: 'qu', emoji: '🍐', note: 'Quả lê ngọt' }
        ],
        sentences: ['Bố đưa bé ra phố. Bà ở quê cho bé giỏ quả lê.'],
        writingSamples: [
            { text: 'ph', guide: 'Chữ p (cao 4 ly: 2 trên, 2 dưới) nối liền sang chữ h cao 5 ly.' },
            { text: 'quả', guide: 'Chữ q kéo xuống 2 ly dưới ĐK 1, hất lên nối chữ u và chữ a.' }
        ],
        quizzes: [
            { type: 'pic_pick', emoji: '🍜', target: 'phở bò', prompt: 'Món ăn trong tranh là gì?', options: ['phở bò', 'chả cá', 'sữa chua', 'cá kho'] },
            { type: 'listen_pick', target: 'quà quê', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['quà quê', 'quả lê', 'phố cổ', 'bờ đê'] },
            { type: 'rule_check', prompt: 'Chữ "q" trong Tiếng Việt luôn phải đi kèm chữ nào ngay sau nó?', speakPrompt: 'Chữ cu luôn có chữ nào đi kèm ngay sau nó?', options: ['Chữ u (thành qu)', 'Chữ a', 'Chữ o', 'Đứng một mình'], answer: 'Chữ u (thành qu)' }
        ]
    },
    {
        id: 'bai-27', section: 'tap1-am', week: 'Tuần 6', code: 'Bài 27', title: 'V v, X x', cardBig: 'V v  X x',
        newUnits: [
            { upper: 'V', lower: 'v', label: 'Âm vờ', speak: 'âm vờ, chữ vờ' },
            { upper: 'X', lower: 'x', label: 'Âm xờ', speak: 'âm xờ, chữ xờ' }
        ],
        recognition: { emoji: '📓🚲', html: 'Bé <span class="hl">v</span>ẽ <span class="hl">x</span>e đạp vào <span class="hl">v</span>ở.', speak: 'Bé vẽ xe đạp vào vở' },
        modelExamples: [{ c: 'v', v: 'ơ', t: 'hoi' }, { c: 'v', v: 'e', t: 'nga' }, { c: 'x', v: 'e', t: 'ngang' }],
        allowedC: ['b', 'c', 's', 'v', 'x', 'l', 'm'], allowedV: ['a', 'e', 'ê', 'o', 'ô', 'ơ', 'i', 'u', 'ư'], allowedT: ['ngang', 'huyen', 'sac', 'hoi', 'nang', 'nga'],
        words: [
            { text: 'vở', hl: 'v', emoji: '📓', note: 'Quyển vở' },
            { text: 'vẽ', hl: 'v', emoji: '🎨', note: 'Bé tập vẽ' },
            { text: 'xe', hl: 'x', emoji: '🚲', note: 'Chiếc xe' },
            { text: 'xổ số', hl: 'x', emoji: '🎟️', note: 'Phân biệt x / s' }
        ],
        sentences: ['Bố mua cho bé vở, chì đỏ. Bé vẽ xe, vẽ lá cờ.'],
        writingSamples: [
            { text: 'v', guide: 'Chữ v cao 2 ô ly: nét móc hai đầu kết hợp nét thắt trên gần ĐK 3.' },
            { text: 'x', guide: 'Chữ x cao 2 ô ly: gồm 2 nét cong phải và cong trái chạm lưng nhau.' }
        ],
        quizzes: [
            { type: 'listen_pick', target: 'xe', prompt: 'Phân biệt s / x: Chọn đúng tiếng cô đọc:', options: ['xe', 'se', 'vẽ', 'kẻ'] },
            { type: 'pic_pick', emoji: '📓', target: 'vở', prompt: 'Đồ dùng học tập trong tranh là gì?', options: ['vở', 'rổ', 'cờ', 'thư'] },
            { type: 'listen_pick', target: 'vẽ', prompt: 'Nghe cô đọc và chọn đúng tiếng:', options: ['vẽ', 'vẻ', 'xẻ', 'sẻ'] }
        ]
    },
    {
        id: 'bai-28', section: 'tap1-am', week: 'Tuần 6', code: 'Bài 28', title: 'Y y', cardBig: 'Y y',
        newUnits: [
            { upper: 'Y', lower: 'y', label: 'Âm i – chữ y dài', speak: 'âm i, chữ i dài' }
        ],
        recognition: { emoji: '🩺👩‍⚕️', html: 'Mẹ của Hà là <span class="hl">y</span> sĩ.', speak: 'Mẹ của Hà là y sĩ' },
        modelExamples: [{ c: '', v: 'y', t: 'ngang' }, { c: '', v: 'y', t: 'sac' }, { c: 'qu', v: 'y', t: 'sac' }],
        allowedC: ['', 'qu', 't', 's', 'ch'], allowedV: ['a', 'i', 'y'], allowedT: ['ngang', 'huyen', 'sac', 'hoi', 'nang', 'nga'],
        words: [
            { text: 'y tá', hl: 'y', emoji: '🩺', note: 'Cô y tá' },
            { text: 'y sĩ', hl: 'y', emoji: '👩‍⚕️', note: 'Bác y sĩ' },
            { text: 'chú ý', hl: 'y', emoji: '👀', note: 'Chăm chú nghe giảng' },
            { text: 'quý', hl: 'y', emoji: '💝', note: 'Yêu quý' }
        ],
        sentences: ['Cô Hà là y tá ở xã. Cả nhà quý cô Hà.'],
        writingSamples: [
            { text: 'y', guide: 'Chữ y cao 5 ly: 2 ly trên ĐK 1 và nét khuyết dưới kéo xuống 3 ly.' },
            { text: 'y tá', guide: 'Viết chữ y dài đứng độc lập, cách chữ tá một con chữ o.' }
        ],
        quizzes: [
            { type: 'pic_pick', emoji: '🩺', target: 'y tá', prompt: 'Nghề nghiệp trong tranh là từ nào?', options: ['y tá', 'i ta', 'ca sĩ', 'đi chợ'] },
            { type: 'listen_pick', target: 'chú ý', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['chú ý', 'y sĩ', 'quà quê', 'sư tử'] },
            { type: 'rule_check', prompt: 'Từ nào viết đúng chính tả với chữ y dài?', speakPrompt: 'Từ nào dưới đây viết đúng chính tả?', options: ['y tá', 'i tá', 'bác sỹ', 'vỉa hè'], answer: 'y tá' }
        ]
    },
    {
        id: 'bai-29', section: 'tap1-am', week: 'Tuần 6', code: 'Bài 29', title: 'Luyện tập chính tả', cardBig: 'c/k g/gh ng/ngh',
        newUnits: [
            { upper: 'K', lower: 'k', label: 'k + e, ê, i', speak: 'chữ ca đi với e, ê, i' },
            { upper: 'Gh', lower: 'gh', label: 'gh + e, ê, i', speak: 'gờ ghép đi với e, ê, i' },
            { upper: 'Ngh', lower: 'ngh', label: 'ngh + e, ê, i', speak: 'ngờ ghép đi với e, ê, i' },
            { upper: 'Qu', lower: 'qu', label: 'q luôn đi với u', speak: 'chữ cu luôn đi với u' }
        ],
        ruleTip: '🌟 Ghi nhớ tổng kết: k, gh, ngh CHỈ đứng trước e, ê, i • c, g, ng đứng trước các âm còn lại!',
        recognition: { emoji: '✍️🏆', html: 'Tổng kết luật chính tả: <span class="hl">c/k/qu</span> • <span class="hl">g/gh</span> • <span class="hl">ng/ngh</span>.', speak: 'Luyện tập tổng kết quy tắc chính tả tiếng Việt lớp một' },
        modelExamples: [{ c: 'k', v: 'e', t: 'hoi' }, { c: 'gh', v: 'ê', t: 'sac' }, { c: 'ngh', v: 'ê', t: 'nang' }, { c: 'qu', v: 'ê', t: 'ngang' }],
        allowedC: ['c', 'k', 'qu', 'g', 'gh', 'ng', 'ngh'], allowedV: ['a', 'e', 'ê', 'i', 'o', 'ô', 'ơ', 'u', 'ư'], allowedT: ['ngang', 'huyen', 'sac', 'hoi', 'nang', 'nga'],
        words: [
            { text: 'kẻ vở', hl: 'k', emoji: '📏', note: 'k đi với e' },
            { text: 'ghế gỗ', hl: 'gh', emoji: '🪑', note: 'gh + ê, g + ô' },
            { text: 'củ nghệ', hl: 'ngh', emoji: '🫚', note: 'ngh đi với ê' },
            { text: 'quả mơ', hl: 'qu', emoji: '🍑', note: 'qu + a' }
        ],
        sentences: ['Mẹ kê ghế gỗ ở nhà. Bé kẻ vở, vẽ chú nghé ở quê.'],
        writingSamples: [
            { text: 'kẻ vở', guide: 'Trước e dùng k cao 5 ly.' },
            { text: 'củ nghệ', guide: 'Trước ê dùng ngh ghép 3 con chữ.' }
        ],
        quizzes: [
            { type: 'rule_check', prompt: 'Điền c hay k: "...ì cọ"', speakPrompt: 'Trước chữ i trong từ kì cọ, con điền chữ cờ hay chữ ca?', options: ['k', 'c'], answer: 'k' },
            { type: 'rule_check', prompt: 'Điền g hay gh: "...ồ ghề"', speakPrompt: 'Trước chữ ô đứng đầu trong từ gồ ghề, con điền gờ đơn hay gờ ghép?', options: ['g', 'gh'], answer: 'g' },
            { type: 'rule_check', prompt: 'Điền ng hay ngh: "...ỉ hè"', speakPrompt: 'Trước chữ i trong từ nghỉ hè, con điền ngờ đơn hay ngờ ghép?', options: ['ngh', 'ng'], answer: 'ngh' }
        ]
    },
    {
        id: 'bai-30', section: 'tap1-am', week: 'Tuần 6', code: 'Bài 30', title: 'Ôn tập Phần Âm', cardBig: 'Ôn tập 6',
        newUnits: [
            { upper: 'Ph', lower: 'ph', label: 'Âm phờ', speak: 'âm phờ' },
            { upper: 'Qu', lower: 'qu', label: 'Âm quờ', speak: 'âm quờ' },
            { upper: 'V', lower: 'v', label: 'Âm vờ', speak: 'âm vờ' },
            { upper: 'X', lower: 'x', label: 'Âm xờ', speak: 'âm xờ' },
            { upper: 'Y', lower: 'y', label: 'Chữ y dài', speak: 'chữ i dài' }
        ],
        recognition: { emoji: '🎓🎉', html: 'Chúc mừng con hoàn thành toàn bộ <span class="hl">Bảng chữ cái & Âm Tiếng Việt</span>!', speak: 'Chúc mừng con đã học xong toàn bộ phần âm và bảng chữ cái tiếng Việt' },
        modelExamples: [{ c: 'ph', v: 'ô', t: 'sac' }, { c: 'qu', v: 'ê', t: 'ngang' }, { c: 'v', v: 'ơ', t: 'hoi' }],
        allowedC: ['', 'b', 'c', 'k', 'g', 'gh', 'ng', 'ngh', 'ph', 'qu', 'tr', 'th', 'ch', 'nh', 'v', 'x'], allowedV: ['a', 'e', 'ê', 'i', 'o', 'ô', 'ơ', 'u', 'ư', 'y', 'ia', 'ua', 'ưa'], allowedT: ['ngang', 'huyen', 'sac', 'hoi', 'nang', 'nga'],
        words: [
            { text: 'phở bò', hl: 'ph', emoji: '🍜', note: 'Ôn ph' },
            { text: 'quà quê', hl: 'qu', emoji: '🎁', note: 'Ôn qu' },
            { text: 'vở vẽ', hl: 'v', emoji: '🎨', note: 'Ôn v' },
            { text: 'y tá', hl: 'y', emoji: '🩺', note: 'Ôn y' }
        ],
        sentences: ['Nghỉ hè, bố mẹ đưa bé về quê. Bà cho bé mía, dưa, giỏ quả.'],
        writingSamples: [{ text: 'về quê', guide: 'Viết liền mạch tiếng về và tiếng quê cách nhau 1 con chữ o.' }],
        quizzes: [
            { type: 'listen_pick', target: 'vở vẽ', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['vở vẽ', 'phở bò', 'quà quê', 'xổ số'] },
            { type: 'pic_pick', emoji: '🎁', target: 'quà quê', prompt: 'Chọn từ phù hợp với tranh:', options: ['quà quê', 'cà chua', 'ghế gỗ', 'ca nô'] },
            { type: 'rule_check', prompt: 'Nhóm chữ nào CHỈ đứng trước e, ê, i?', speakPrompt: 'Nhóm ba chữ nào chỉ kết bạn với e, ê, i?', options: ['k, gh, ngh', 'c, g, ng', 'b, d, đ', 'ph, th, tr'], answer: 'k, gh, ngh' }
        ]
    }
];
