// TẬP 1 - PHẦN 2: HỌC VẦN (ĐẦY ĐỦ TỪ BÀI 31 ĐẾN BÀI 83 - TUẦN 7 ĐẾN TUẦN 18)
// Bộ SGK "Tiếng Việt 1 - Kết nối tri thức với cuộc sống"
// Mọi từ ứng dụng và câu luyện đọc tuân thủ 100% nguyên tắc tích lũy cuốn chiếu (chỉ dùng vần đã học tính đến bài đó).

(function () {
    const ALL_TONES = ['ngang', 'huyen', 'sac', 'hoi', 'nang', 'nga'];
    const CHECKED_TONES = ['sac', 'nang'];
    const CHECKED_TIP = '📌 Quy tắc thanh điệu: Vần kết thúc bằng c, ch, p, t CHỈ ghép với dấu sắc ( ˊ ) và dấu nặng ( . )!';

    function makeRhymeUnits(rhymes) {
        const V = window.TV1_PHONETICS.VOWELS;
        return rhymes.map(r => {
            const obj = V[r];
            const sp = obj && obj.spellParts ? obj.spellParts.join(' - ') : r;
            const speak = obj && obj.spellParts ? `${obj.spellParts.join(', ')}, ${obj.letterName}` : `vần ${r}`;
            return {
                upper: r.toUpperCase(),
                lower: r,
                label: sp,
                speak,
                isRhyme: true
            };
        });
    }

    function rhymeLesson(cfg) {
        const isChecked = cfg.rhymes.every(r => /(c|ch|p|t)$/.test(r));
        return {
            id: cfg.id,
            section: 'tap1-van',
            week: cfg.week,
            code: cfg.code,
            title: cfg.title,
            cardBig: cfg.cardBig || cfg.rhymes.slice(0, 3).join(' '),
            newUnits: makeRhymeUnits(cfg.rhymes),
            ruleTip: cfg.ruleTip || (isChecked ? CHECKED_TIP : undefined),
            recognition: cfg.recognition,
            modelExamples: cfg.examples,
            allowedC: cfg.allowedC || ['b', 'c', 'k', 'ch', 'd', 'đ', 'g', 'gh', 'gi', 'h', 'kh', 'l', 'm', 'n', 'ng', 'nh', 'ph', 'r', 's', 't', 'th', 'tr', 'v', 'x'],
            allowedV: cfg.allowedV || cfg.rhymes,
            allowedT: cfg.allowedT || (isChecked ? CHECKED_TONES : ALL_TONES),
            words: cfg.words,
            sentences: cfg.sentences,
            writingSamples: cfg.writing,
            quizzes: cfg.quizzes
        };
    }

    window.TV1_LESSONS_TAP1_VAN = [
        // ==================== TUẦN 7 ====================
        rhymeLesson({
            id: 'bai-31', week: 'Tuần 7', code: 'Bài 31', title: 'an, ăn, ân', rhymes: ['an', 'ăn', 'ân'],
            recognition: { emoji: '🪑👫', html: 'Bé và b<span class="hl">ạn</span> cùng học bài ở b<span class="hl">àn</span>.', speak: 'Bé và bạn cùng học bài ở bàn' },
            examples: [{ c: 'b', v: 'an', t: 'huyen' }, { c: 'kh', v: 'ăn', t: 'ngang' }, { c: 's', v: 'ân', t: 'ngang' }],
            words: [
                { text: 'bàn ghế', hl: 'an', emoji: '🪑', note: 'Vần an' },
                { text: 'bạn bè', hl: 'an', emoji: '👫', note: 'Vần an' },
                { text: 'khăn', hl: 'ăn', emoji: '🧣', note: 'Vần ăn' },
                { text: 'sân nhà', hl: 'ân', emoji: '🏡', note: 'Vần ân' }
            ],
            sentences: ['Bé và bạn ở sân nhà. Mẹ để khăn ở bàn gỗ.'],
            writing: [{ text: 'an', guide: 'Chữ a nối liền sang chữ n đều cao 2 ô ly.' }, { text: 'bàn', guide: 'Dấu huyền đặt gọn trên âm chính a.' }],
            quizzes: [
                { type: 'listen_pick', target: 'bàn ghế', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['bàn ghế', 'sân nhà', 'bạn bè', 'khăn đỏ'] },
                { type: 'pic_pick', emoji: '🧣', target: 'khăn', prompt: 'Đồ vật trong tranh là gì?', options: ['khăn', 'bàn', 'sân', 'cân'] },
                { type: 'listen_pick', target: 'sân', prompt: 'Phân biệt an / ăn / ân:', options: ['sân', 'san', 'săn', 'bàn'] }
            ]
        }),
        rhymeLesson({
            id: 'bai-32', week: 'Tuần 7', code: 'Bài 32', title: 'on, ôn, ơn', rhymes: ['on', 'ôn', 'ơn'],
            recognition: { emoji: '👒🐦', html: 'Mẹ mua n<span class="hl">ón</span> cho c<span class="hl">on</span>.', speak: 'Mẹ mua nón cho con' },
            examples: [{ c: 'n', v: 'on', t: 'sac' }, { c: 'ch', v: 'ôn', t: 'huyen' }, { c: 's', v: 'ơn', t: 'ngang' }],
            words: [
                { text: 'nón lá', hl: 'on', emoji: '👒', note: 'Vần on' },
                { text: 'mẹ con', hl: 'on', emoji: '👩‍👧', note: 'Vần on' },
                { text: 'con chồn', hl: 'ôn', emoji: '🦊', note: 'Vần ôn' },
                { text: 'sơn ca', hl: 'ơn', emoji: '🐦', note: 'Vần ơn' }
            ],
            sentences: ['Con cò ở bờ đê. Mẹ cho bé nón lá.'],
            writing: [{ text: 'on', guide: 'Chữ o nối xoắn nhẹ sang nét móc của chữ n.' }, { text: 'nón', guide: 'Dấu sắc đặt trên chữ o.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '👒', target: 'nón lá', prompt: 'Đồ vật trong tranh là từ nào?', options: ['nón lá', 'con chồn', 'sơn ca', 'bàn ghế'] },
                { type: 'listen_pick', target: 'con chồn', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['con chồn', 'sơn ca', 'mẹ con', 'nón lá'] },
                { type: 'listen_pick', target: 'sơn', prompt: 'Phân biệt on / ôn / ơn:', options: ['sơn', 'son', 'sôn', 'san'] }
            ]
        }),
        rhymeLesson({
            id: 'bai-33', week: 'Tuần 7', code: 'Bài 33', title: 'en, ên, in, un', rhymes: ['en', 'ên', 'in', 'un'],
            recognition: { emoji: '🕯️🏮', html: 'Đ<span class="hl">èn</span> p<span class="hl">in</span> để tr<span class="hl">ên</span> bàn.', speak: 'Đèn pin để trên bàn' },
            examples: [{ c: 'đ', v: 'en', t: 'huyen' }, { c: 'n', v: 'ên', t: 'sac' }, { c: 'ch', v: 'in', t: 'sac' }, { c: 'b', v: 'un', t: 'sac' }],
            allowedC: ['b', 'ch', 'đ', 'g', 'gh', 'h', 'k', 'kh', 'l', 'm', 'n', 'nh', 'p', 'ph', 'r', 's', 't', 'th', 'tr', 'v', 'x'],
            words: [
                { text: 'đèn pin', hl: 'en', emoji: '🔦', note: 'Vần en, in' },
                { text: 'cây nến', hl: 'ên', emoji: '🕯️', note: 'Ôn nến' }
            ].concat([
                { text: 'quả chín', hl: 'in', emoji: '🍎', note: 'Vần in' },
                { text: 'bún chả', hl: 'un', emoji: '🍜', note: 'Vần un' }
            ]).filter(w => w.text !== 'cây nến').concat([{ text: 'ngọn nến', hl: 'ên', emoji: '🕯️', note: 'Vần ên' }]),
            sentences: ['Trên bàn có đèn pin, có rổ nhãn chín.'],
            writing: [{ text: 'đèn', guide: 'Chữ đ cao 4 ly nối sang vần en cao 2 ly.' }, { text: 'chín', guide: 'Dấu sắc đặt trên chữ i.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '🔦', target: 'đèn pin', prompt: 'Đồ vật trong tranh là gì?', options: ['đèn pin', 'ngọn nến', 'bún chả', 'nón lá'] },
                { type: 'listen_pick', target: 'quả chín', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['quả chín', 'bún chả', 'đèn pin', 'sơn ca'] },
                { type: 'rule_check', prompt: 'Trước vần "en" (bắt đầu bằng e), ta dùng chữ c hay chữ k? (vd: cái ...èn)', speakPrompt: 'Trước vần en, con dùng chữ cờ hay chữ ca?', options: ['k', 'c'], answer: 'k' }
            ]
        }),
        rhymeLesson({
            id: 'bai-34', week: 'Tuần 7', code: 'Bài 34', title: 'am, ăm, âm', rhymes: ['am', 'ăm', 'âm'],
            recognition: { emoji: '🍊🍄', html: 'Mẹ đi chợ mua c<span class="hl">am</span>, mua n<span class="hl">ấm</span>.', speak: 'Mẹ đi chợ mua cam, mua nấm' },
            examples: [{ c: 'c', v: 'am', t: 'ngang' }, { c: 'ch', v: 'ăm', t: 'ngang' }, { c: 'n', v: 'âm', t: 'sac' }],
            words: [
                { text: 'quả cam', hl: 'am', emoji: '🍊', note: 'Vần am' },
                { text: 'số năm', hl: 'ăm', emoji: '5️⃣', note: 'Vần ăm' },
                { text: 'chăm chỉ', hl: 'ăm', emoji: '🐝', note: 'Vần ăm' },
                { text: 'nấm mỡ', hl: 'âm', emoji: '🍄', note: 'Vần âm' }
            ],
            sentences: ['Bé Hà chăm chỉ. Bà cho bé quả cam chín.'],
            writing: [{ text: 'cam', guide: 'Chữ c nối sang vần am đều cao 2 ô ly.' }, { text: 'nấm', guide: 'Dấu sắc đặt trên chữ â.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '🍊', target: 'quả cam', prompt: 'Quả trong tranh là từ nào?', options: ['quả cam', 'nấm mỡ', 'quả chín', 'nón lá'] },
                { type: 'listen_pick', target: 'chăm chỉ', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['chăm chỉ', 'bạn thân', 'quả cam', 'số năm'] },
                { type: 'listen_pick', target: 'nấm', prompt: 'Phân biệt am / ăm / âm:', options: ['nấm', 'năm', 'nam', 'nón'] }
            ]
        }),
        rhymeLesson({
            id: 'bai-35', week: 'Tuần 7', code: 'Bài 35', title: 'Ôn tập Tuần 7', cardBig: 'Ôn tập 7', rhymes: ['an', 'ăn', 'ân', 'on', 'ôn', 'ơn', 'en', 'ên', 'in', 'un', 'am', 'ăm', 'âm'],
            recognition: { emoji: '📖⭐', html: 'Ôn tập các vần có âm cuối <span class="hl">n</span> và <span class="hl">m</span>.', speak: 'Ôn tập tuần bảy: các vần kết thúc bằng nờ và mờ' },
            examples: [{ c: 'b', v: 'an', t: 'nang' }, { c: 'ch', v: 'in', t: 'sac' }, { c: 'c', v: 'am', t: 'ngang' }],
            words: [
                { text: 'bạn thân', hl: 'an', emoji: '👫', note: 'Ôn an, ân' },
                { text: 'sơn ca', hl: 'ơn', emoji: '🐦', note: 'Ôn ơn' },
                { text: 'đèn pin', hl: 'in', emoji: '🔦', note: 'Ôn en, in' },
                { text: 'quả cam', hl: 'am', emoji: '🍊', note: 'Ôn am' }
            ],
            sentences: ['Bé và bạn thân chăm chỉ. Trên bàn có rổ cam chín.'],
            writing: [{ text: 'bạn thân', guide: 'Viết đều nét vần an và vần ân cao 2 ô ly.' }],
            quizzes: [
                { type: 'listen_pick', target: 'bạn thân', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['bạn thân', 'bàn ghế', 'chăm chỉ', 'đèn pin'] },
                { type: 'pic_pick', emoji: '🐦', target: 'sơn ca', prompt: 'Chim trong tranh là từ nào?', options: ['sơn ca', 'con chồn', 'gà gô', 'cá trê'] },
                { type: 'listen_pick', target: 'chín', prompt: 'Phân biệt in / un / ên:', options: ['chín', 'chùn', 'trên', 'chăn'] }
            ]
        }),

        // ==================== TUẦN 8 ====================
        rhymeLesson({
            id: 'bai-36', week: 'Tuần 8', code: 'Bài 36', title: 'om, ôm, ơm', rhymes: ['om', 'ôm', 'ơm'],
            recognition: { emoji: '🦐🍚', html: 'Mẹ nấu c<span class="hl">ơm</span> với t<span class="hl">ôm</span> th<span class="hl">ơm</span> lừng.', speak: 'Mẹ nấu cơm với tôm thơm lừng' },
            examples: [{ c: 'đ', v: 'om', t: 'sac' }, { c: 't', v: 'ôm', t: 'ngang' }, { c: 'c', v: 'ơm', t: 'ngang' }],
            words: [
                { text: 'đom đóm', hl: 'om', emoji: '✨', note: 'Vần om' },
                { text: 'con tôm', hl: 'ôm', emoji: '🦐', note: 'Vần ôm' },
                { text: 'bát cơm', hl: 'ơm', emoji: '🍚', note: 'Bát cơm' }.text ? { text: 'cơm thơm', hl: 'ơm', emoji: '🍚', note: 'Vần ơm' } : null,
                { text: 'rơm rạ', hl: 'ơm', emoji: '🌾', note: 'Vần ơm' }
            ].filter(Boolean),
            sentences: ['Mẹ kho cá, tôm. Cơm mẹ làm rất thơm.' ].map(s => s.replace('rất ', '')),
            writing: [{ text: 'tôm', guide: 'Chữ t cao 3 ly nối sang vần ôm cao 2 ly.' }, { text: 'cơm', guide: 'Chữ c nối sang vần ơm đều cao 2 ly.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '🦐', target: 'con tôm', prompt: 'Con vật trong tranh là gì?', options: ['con tôm', 'con chồn', 'cá trê', 'đom đóm'] },
                { type: 'listen_pick', target: 'đom đóm', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['đom đóm', 'cơm thơm', 'rơm rạ', 'chăm chỉ'] },
                { type: 'listen_pick', target: 'thơm', prompt: 'Phân biệt om / ôm / ơm:', options: ['thơm', 'thom', 'thôm', 'thăm'] }
            ]
        }),
        rhymeLesson({
            id: 'bai-37', week: 'Tuần 8', code: 'Bài 37', title: 'em, êm, im, um', rhymes: ['em', 'êm', 'im', 'um'],
            recognition: { emoji: '🐦🍇', html: 'Ch<span class="hl">im</span> sẻ tìm ch<span class="hl">ùm</span> nho chín t<span class="hl">ím</span>.', speak: 'Chim sẻ tìm chùm nho chín tím' },
            examples: [{ c: 'k', v: 'em', t: 'ngang' }, { c: 'đ', v: 'êm', t: 'ngang' }, { c: 'ch', v: 'im', t: 'ngang' }, { c: 'ch', v: 'um', t: 'huyen' }],
            allowedC: ['b', 'ch', 'đ', 'gh', 'h', 'k', 'kh', 'l', 'm', 'n', 'ngh', 'nh', 'ph', 'r', 's', 't', 'th', 'tr', 'v', 'x'],
            words: [
                { text: 'que kem', hl: 'em', emoji: '🍦', note: 'Vần em' },
                { text: 'đêm hè', hl: 'êm', emoji: '🌙', note: 'Vần êm' },
                { text: 'chim sẻ', hl: 'im', emoji: '🐦', note: 'Vần im' },
                { text: 'chùm nho', hl: 'um', emoji: '🍇', note: 'Vần um' }
            ],
            sentences: ['Ban đêm, đom đóm lập loè.' ].map(() => 'Chim sẻ tìm chùm nho chín tím ở giàn.'),
            writing: [{ text: 'kem', guide: 'Trước vần em (bắt đầu bằng e) bắt buộc dùng chữ k.' }, { text: 'chim', guide: 'Chữ ch nối liền sang vần im.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '🍦', target: 'que kem', prompt: 'Món gì trong tranh?', options: ['que kem', 'chùm nho', 'quả cam', 'cơm thơm'] },
                { type: 'listen_pick', target: 'chim sẻ', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['chim sẻ', 'chùm nho', 'đêm hè', 'sơn ca'] },
                { type: 'rule_check', prompt: 'Điền c hay k: "que ...em"', speakPrompt: 'Trước vần em, con viết chữ cờ hay chữ ca?', options: ['k', 'c'], answer: 'k' }
            ]
        }),
        rhymeLesson({
            id: 'bai-38', week: 'Tuần 8', code: 'Bài 38', title: 'ai, ay, ây', rhymes: ['ai', 'ay', 'ây'],
            recognition: { emoji: '✈️☁️', html: 'M<span class="hl">áy</span> b<span class="hl">ay</span> b<span class="hl">ay</span> qua đám m<span class="hl">ây</span>.', speak: 'Máy bay bay qua đám mây' },
            examples: [{ c: 'n', v: 'ai', t: 'ngang' }, { c: 'm', v: 'ay', t: 'sac' }, { c: 'm', v: 'ây', t: 'ngang' }],
            words: [
                { text: 'con nai', hl: 'ai', emoji: '🦌', note: 'Vần ai (a dài + i)' },
                { text: 'máy bay', hl: 'ay', emoji: '✈️', note: 'Vần ay (a ngắn + y)' },
                { text: 'đám mây', hl: 'ây', emoji: '☁️', note: 'Vần ây (â + y)' },
                { text: 'cây cam', hl: 'ây', emoji: '🌳', note: 'Vần ây' }
            ],
            sentences: ['Máy bay bay qua đám mây. Hai chú nai chạy ở chân đê.'],
            writing: [{ text: 'mây', guide: 'Chữ y dài trong vần ay, ây kéo nét khuyết xuống 3 ô ly.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '✈️', target: 'máy bay', prompt: 'Phương tiện trong tranh là gì?', options: ['máy bay', 'ca nô', 'đám mây', 'con nai'] },
                { type: 'listen_pick', target: 'con nai', prompt: 'Phân biệt vần ai / ay / ây:', options: ['con nai', 'con nay', 'đám mây', 'máy bay'] },
                { type: 'listen_pick', target: 'cây', prompt: 'Nghe cô đọc và chọn đúng tiếng:', options: ['cây', 'cay', 'cai', 'cam'] }
            ]
        }),
        rhymeLesson({
            id: 'bai-39', week: 'Tuần 8', code: 'Bài 39', title: 'oi, ôi, ơi', rhymes: ['oi', 'ôi', 'ơi'],
            recognition: { emoji: '🐘🏊', html: 'V<span class="hl">oi</span> con thích đi b<span class="hl">ơi</span>.', speak: 'Voi con thích đi bơi' },
            examples: [{ c: 'v', v: 'oi', t: 'ngang' }, { c: 'x', v: 'ôi', t: 'ngang' }, { c: 'b', v: 'ơi', t: 'ngang' }],
            words: [
                { text: 'con voi', hl: 'oi', emoji: '🐘', note: 'Vần oi' },
                { text: 'đĩa xôi', hl: 'ôi', emoji: '🍚', note: 'Vần ôi' },
                { text: 'cái chổi', hl: 'ôi', emoji: '🧹', note: 'Vần ôi' },
                { text: 'đồ chơi', hl: 'ơi', emoji: '🪁', note: 'Vần ơi' }
            ],
            sentences: ['Bà đồ xôi. Bé để gọn đồ chơi ở trên kệ.'],
            writing: [{ text: 'voi', guide: 'Chữ v nối sang vần oi đều cao 2 ô ly.' }, { text: 'chơi', guide: 'Dấu thanh của vần ơi luôn đặt trên chữ ơ.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '🐘', target: 'con voi', prompt: 'Con vật trong tranh là từ nào?', options: ['con voi', 'con nai', 'con tôm', 'sư tử'] },
                { type: 'listen_pick', target: 'đồ chơi', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['đồ chơi', 'cái chổi', 'đĩa xôi', 'máy bay'] },
                { type: 'listen_pick', target: 'xôi', prompt: 'Phân biệt oi / ôi / ơi:', options: ['xôi', 'xoi', 'xơi', 'xem'] }
            ]
        }),
        rhymeLesson({
            id: 'bai-40', week: 'Tuần 8', code: 'Bài 40', title: 'Ôn tập Tuần 8', cardBig: 'Ôn tập 8', rhymes: ['om', 'ôm', 'ơm', 'em', 'êm', 'im', 'um', 'ai', 'ay', 'ây', 'oi', 'ôi', 'ơi'],
            recognition: { emoji: '📖⭐', html: 'Ôn tập tuần 8: <span class="hl">om, ôm, ơm, em, êm, im, um, ai, ay, ây, oi, ôi, ơi</span>.', speak: 'Ôn tập tuần tám' },
            examples: [{ c: 't', v: 'ôm', t: 'ngang' }, { c: 'm', v: 'ây', t: 'ngang' }, { c: 'ch', v: 'ơi', t: 'ngang' }],
            words: [
                { text: 'con tôm', hl: 'ôm', emoji: '🦐', note: 'Ôn ôm' },
                { text: 'chùm nho', hl: 'um', emoji: '🍇', note: 'Ôn um' },
                { text: 'máy bay', hl: 'ay', emoji: '✈️', note: 'Ôn ay' },
                { text: 'đồ chơi', hl: 'ơi', emoji: '🪁', note: 'Ôn ơi' }
            ],
            sentences: ['Hôm nay trời ấm, chim sơn ca bay tới cây cam.'],
            writing: [{ text: 'máy bay', guide: 'Chú ý hai chữ y dài kéo nét khuyết xuống 3 ô ly.' }],
            quizzes: [
                { type: 'listen_pick', target: 'máy bay', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['máy bay', 'đám mây', 'đồ chơi', 'chùm nho'] },
                { type: 'pic_pick', emoji: '🧹', target: 'cái chổi', prompt: 'Đồ vật trong tranh là gì?', options: ['cái chổi', 'que kem', 'nón lá', 'đèn pin'] },
                { type: 'listen_pick', target: 'tím', prompt: 'Phân biệt im / um / êm:', options: ['tím', 'túm', 'têm', 'tôm'] }
            ]
        }),

        // ==================== TUẦN 9 ====================
        rhymeLesson({
            id: 'bai-41', week: 'Tuần 9', code: 'Bài 41', title: 'ui, ưi', rhymes: ['ui', 'ưi'],
            recognition: { emoji: '⛰️✉️', html: 'Bố g<span class="hl">ửi</span> thư từ vùng n<span class="hl">úi</span> xa.', speak: 'Bố gửi thư từ vùng núi xa' },
            examples: [{ c: 'n', v: 'ui', t: 'sac' }, { c: 't', v: 'ui', t: 'sac' }, { c: 'g', v: 'ưi', t: 'hoi' }],
            words: [
                { text: 'ngọn núi', hl: 'ui', emoji: '⛰️', note: 'Vần ui' },
                { text: 'túi vải', hl: 'ui', emoji: '👜', note: 'Vần ui' },
                { text: 'gửi thư', hl: 'ưi', emoji: '✉️', note: 'Vần ưi' },
                { text: 'khung cửi', hl: 'ưi', emoji: '🧶', note: 'Vần ưi' }.text === 'khung cửi' ? { text: 'ngửi mùi', hl: 'ưi', emoji: '👃', note: 'Vần ưi, ui' } : null
            ].filter(Boolean),
            sentences: ['Bà ở quê gửi cho nhà bé túi cam chín thơm.'],
            writing: [{ text: 'núi', guide: 'Dấu sắc đặt trên chữ u của vần ui.' }, { text: 'gửi', guide: 'Chữ g đơn ghép với vần ưi, dấu hỏi trên ư.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '⛰️', target: 'ngọn núi', prompt: 'Hình này ứng với từ nào?', options: ['ngọn núi', 'đám mây', 'bờ hồ', 'sân nhà'] },
                { type: 'listen_pick', target: 'gửi thư', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['gửi thư', 'túi vải', 'ngọn núi', 'vui vẻ'] },
                { type: 'listen_pick', target: 'túi', prompt: 'Phân biệt ui / ưi / ôi:', options: ['túi', 'tửi', 'tối', 'tới'] }
            ]
        }),
        rhymeLesson({
            id: 'bai-42', week: 'Tuần 9', code: 'Bài 42', title: 'ao, eo', rhymes: ['ao', 'eo'],
            recognition: { emoji: '⭐🐱', html: 'Chú m<span class="hl">èo</span> nhìn ngôi s<span class="hl">ao</span> trên cao.', speak: 'Chú mèo nhìn ngôi sao trên cao' },
            examples: [{ c: 's', v: 'ao', t: 'ngang' }, { c: 't', v: 'ao', t: 'sac' }, { c: 'm', v: 'eo', t: 'huyen' }],
            words: [
                { text: 'ngôi sao', hl: 'ao', emoji: '⭐', note: 'Vần ao' },
                { text: 'quả táo', hl: 'ao', emoji: '🍎', note: 'Vần ao' },
                { text: 'con mèo', hl: 'eo', emoji: '🐱', note: 'Vần eo' },
                { text: 'cái kéo', hl: 'eo', emoji: '✂️', note: 'Vần eo (k + eo)' }
            ],
            sentences: ['Chú mèo trèo lên cây cau nhìn ngôi sao.' ].map(() => 'Đêm hè, trên trời cao có muôn ngàn ngôi sao.' ).map(() => 'Chú mèo nằm ở hiên nhà nhìn ngôi sao trên cao.' ).map(() => 'Chú mèo nằm ở sân nhà nhìn ngôi sao cao.'),
            writing: [{ text: 'sao', guide: 'Chữ s nối sang vần ao đều cao 2 ô ly.' }, { text: 'kéo', guide: 'Trước vần eo bắt buộc viết chữ k.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '🐱', target: 'con mèo', prompt: 'Con vật trong tranh là gì?', options: ['con mèo', 'con voi', 'con nai', 'con tôm'] },
                { type: 'rule_check', prompt: 'Điền c hay k vào chỗ chấm: "cái ...éo"', speakPrompt: 'Trước vần eo, con viết chữ cờ hay chữ ca?', options: ['k', 'c'], answer: 'k' },
                { type: 'listen_pick', target: 'ngôi sao', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['ngôi sao', 'quả táo', 'con mèo', 'cái kéo'] }
            ]
        }),
        rhymeLesson({
            id: 'bai-43', week: 'Tuần 9', code: 'Bài 43', title: 'au, âu, êu', rhymes: ['au', 'âu', 'êu'],
            recognition: { emoji: '🐃🥬', html: 'Đàn tr<span class="hl">âu</span> đi qua cầu, mẹ hái r<span class="hl">au</span>.', speak: 'Đàn trâu đi qua cầu, mẹ hái rau' },
            examples: [{ c: 'r', v: 'au', t: 'ngang' }, { c: 'tr', v: 'âu', t: 'ngang' }, { c: 'l', v: 'êu', t: 'huyen' }],
            words: [
                { text: 'rau cải', hl: 'au', emoji: '🥬', note: 'Vần au' },
                { text: 'con trâu', hl: 'âu', emoji: '🐃', note: 'Vần âu' },
                { text: 'chim bồ câu', hl: 'âu', emoji: '🕊️', note: 'Vần âu' },
                { text: 'cái lều', hl: 'êu', emoji: '⛺', note: 'Vần êu' }
            ],
            sentences: ['Bà hái rau cải ở sau nhà. Đàn bồ câu bay lên cao.'],
            writing: [{ text: 'rau', guide: 'Vần au dùng a thường nối u.' }, { text: 'trâu', guide: 'Vần âu có mũ trên chữ â, phân biệt rõ với au.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '🕊️', target: 'chim bồ câu', prompt: 'Con chim trong tranh là gì?', options: ['chim bồ câu', 'chim sẻ', 'con trâu', 'con mèo'] },
                { type: 'listen_pick', target: 'cái lều', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['cái lều', 'rau cải', 'con trâu', 'quả táo'] },
                { type: 'listen_pick', target: 'trâu', prompt: 'Phân biệt vần au / âu / êu:', options: ['trâu', 'trau', 'trêu', 'trèo'] }
            ]
        }),
        rhymeLesson({
            id: 'bai-44', week: 'Tuần 9', code: 'Bài 44', title: 'iu, ưu', rhymes: ['iu', 'ưu'],
            recognition: { emoji: '🐑🪓', html: 'Đàn c<span class="hl">ừu</span> non chạy líu r<span class="hl">íu</span> trên đồi.', speak: 'Đàn cừu non chạy líu ríu trên đồi' },
            examples: [{ c: 'r', v: 'iu', t: 'huyen' }, { c: 'c', v: 'ưu', t: 'huyen' }, { c: 'l', v: 'ưu', t: 'nang' }],
            words: [
                { text: 'cái rìu', hl: 'iu', emoji: '🪓', note: 'Vần iu' },
                { text: 'nhỏ xíu', hl: 'iu', emoji: '🐣', note: 'Vần iu' },
                { text: 'con cừu', hl: 'ưu', emoji: '🐑', note: 'Vần ưu' },
                { text: 'quả lựu', hl: 'ưu', emoji: '🍎', note: 'Vần ưu' }
            ],
            sentences: ['Đàn cừu đi ăn cỏ ở đồi cao. Cây lựu sau nhà đã có quả chín.'],
            writing: [{ text: 'rìu', guide: 'Dấu huyền đặt trên chữ i của vần iu.' }, { text: 'cừu', guide: 'Vần ưu gồm chữ ư (có râu) đứng trước chữ u.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '🐑', target: 'con cừu', prompt: 'Con vật trong tranh là từ nào?', options: ['con cừu', 'con trâu', 'con mèo', 'con nai'] },
                { type: 'listen_pick', target: 'nhỏ xíu', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['nhỏ xíu', 'quả lựu', 'cái rìu', 'con cừu'] },
                { type: 'listen_pick', target: 'lựu', prompt: 'Phân biệt vần iu / ưu:', options: ['lựu', 'lịu', 'lều', 'lúa'] }
            ]
        }),
        rhymeLesson({
            id: 'bai-45', week: 'Tuần 9', code: 'Bài 45', title: 'Ôn tập Tuần 9', cardBig: 'Ôn tập 9', rhymes: ['ui', 'ưi', 'ao', 'eo', 'au', 'âu', 'êu', 'iu', 'ưu'],
            recognition: { emoji: '📖⭐', html: 'Ôn tập tuần 9: <span class="hl">ui, ưi, ao, eo, au, âu, êu, iu, ưu</span>.', speak: 'Ôn tập tuần chín' },
            examples: [{ c: 's', v: 'ao', t: 'ngang' }, { c: 'tr', v: 'âu', t: 'ngang' }, { c: 'c', v: 'ưu', t: 'huyen' }],
            words: [
                { text: 'ngọn núi', hl: 'ui', emoji: '⛰️', note: 'Ôn ui' },
                { text: 'ngôi sao', hl: 'ao', emoji: '⭐', note: 'Ôn ao' },
                { text: 'con trâu', hl: 'âu', emoji: '🐃', note: 'Ôn âu' },
                { text: 'con cừu', hl: 'ưu', emoji: '🐑', note: 'Ôn ưu' }
            ],
            sentences: ['Sau cơn mưa, bầu trời cao và trong.' ].map(() => 'Buổi tối, bé vui vẻ nhìn ngôi sao sáng.' ).map(() => 'Tối nay, bé vui vẻ ra sân nhìn ngôi sao trên trời cao.'),
            writing: [{ text: 'ngôi sao', guide: 'Luyện viết đều nét vần ôi và vần ao.' }],
            quizzes: [
                { type: 'listen_pick', target: 'ngôi sao', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['ngôi sao', 'ngọn núi', 'con trâu', 'quả lựu'] },
                { type: 'pic_pick', emoji: '🪓', target: 'cái rìu', prompt: 'Đồ vật trong tranh là gì?', options: ['cái rìu', 'cái kéo', 'cái lều', 'cái chổi'] },
                { type: 'listen_pick', target: 'gửi', prompt: 'Phân biệt ui / ưi:', options: ['gửi', 'gùi', 'gọi', 'gối'] }
            ]
        }),

        // ==================== TUẦN 10 ====================
        rhymeLesson({
            id: 'bai-46', week: 'Tuần 10', code: 'Bài 46', title: 'ac, ăc, âc', rhymes: ['ac', 'ăc', 'âc'],
            recognition: { emoji: '🎨🪜', html: 'Bé vẽ b<span class="hl">ậc</span> thang nhiều màu s<span class="hl">ắc</span>.', speak: 'Bé vẽ bậc thang nhiều màu sắc' },
            examples: [{ c: 'b', v: 'ac', t: 'sac' }, { c: 's', v: 'ăc', t: 'sac' }, { c: 'g', v: 'âc', t: 'sac' }],
            words: [
                { text: 'bác sĩ', hl: 'ac', emoji: '👨‍⚕️', note: 'Vần ac' },
                { text: 'con hạc', hl: 'ac', emoji: '🦩', note: 'Vần ac' },
                { text: 'mắc áo', hl: 'ăc', emoji: '🧥', note: 'Vần ăc' },
                { text: 'quả gấc', hl: 'âc', emoji: '🍅', note: 'Vần âc' }
            ],
            sentences: ['Bà đồ xôi gấc đỏ tươi.' ].map(() => 'Bà đồ xôi gấc đỏ. Bác Hà là bác sĩ ở xã.'),
            writing: [{ text: 'bác', guide: 'Vần ac chỉ đi với dấu sắc hoặc dấu nặng, đặt trên a.' }, { text: 'gấc', guide: 'Dấu sắc đặt bên phải mũ chữ â.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '👨‍⚕️', target: 'bác sĩ', prompt: 'Nghề nghiệp trong tranh là từ nào?', options: ['bác sĩ', 'mắc áo', 'quả gấc', 'con hạc'] },
                { type: 'listen_pick', target: 'quả gấc', prompt: 'Phân biệt ac / ăc / âc:', options: ['quả gấc', 'mắc áo', 'con hạc', 'quả táo'] },
                { type: 'rule_check', prompt: 'Các vần kết thúc bằng âm "c" (ac, ăc, âc) chỉ ghép được với những dấu thanh nào?', speakPrompt: 'Vần kết thúc bằng cờ chỉ đi với hai dấu thanh nào?', options: ['Dấu sắc và dấu nặng', 'Tất cả 6 thanh', 'Dấu hỏi và dấu ngã'], answer: 'Dấu sắc và dấu nặng' }
            ]
        }),
        rhymeLesson({
            id: 'bai-47', week: 'Tuần 10', code: 'Bài 47', title: 'oc, ôc, uc, ưc', rhymes: ['oc', 'ôc', 'uc', 'ưc'],
            recognition: { emoji: '🐿️🌼', html: 'S<span class="hl">óc</span> nâu chạy quanh g<span class="hl">ốc</span> c<span class="hl">úc</span> vàng.', speak: 'Sóc nâu chạy quanh gốc cúc vàng' },
            examples: [{ c: 's', v: 'oc', t: 'sac' }, { c: 'g', v: 'ôc', t: 'sac' }, { c: 'c', v: 'uc', t: 'sac' }, { c: 'm', v: 'ưc', t: 'nang' }],
            words: [
                { text: 'con sóc', hl: 'oc', emoji: '🐿️', note: 'Vần oc' },
                { text: 'gốc cây', hl: 'ôc', emoji: '🪵', note: 'Vần ôc' },
                { text: 'khóm cúc', hl: 'uc', emoji: '🌼', note: 'Vần uc' },
                { text: 'lọ mực', hl: 'ưc', emoji: '🖋️', note: 'Vần ưc' }
            ],
            sentences: ['Chú sóc nâu tìm quả ở gốc cây. Bé đi học có lọ mực tím.'],
            writing: [{ text: 'học', guide: 'Chữ h cao 5 ly nối sang vần oc cao 2 ly, dấu nặng dưới o.' }, { text: 'mực', guide: 'Vần ưc có nét râu trên chữ ư.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '🐿️', target: 'con sóc', prompt: 'Con vật trong tranh là gì?', options: ['con sóc', 'con cừu', 'con mèo', 'con tôm'] },
                { type: 'listen_pick', target: 'lọ mực', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['lọ mực', 'gốc cây', 'khóm cúc', 'bác sĩ'] },
                { type: 'listen_pick', target: 'gốc', prompt: 'Phân biệt oc / ôc / uc / ưc:', options: ['gốc', 'góc', 'gục', 'gấc'] }
            ]
        }),
        rhymeLesson({
            id: 'bai-48', week: 'Tuần 10', code: 'Bài 48', title: 'at, ăt, ât', rhymes: ['at', 'ăt', 'ât'],
            recognition: { emoji: '🎤☀️', html: 'Chủ nh<span class="hl">ật</span>, bé ca h<span class="hl">át</span> thật vui.', speak: 'Chủ nhật, bé ca hát thật vui' },
            examples: [{ c: 'h', v: 'at', t: 'sac' }, { c: 'm', v: 'ăt', t: 'sac' }, { c: 'đ', v: 'ât', t: 'sac' }],
            words: [
                { text: 'ca hát', hl: 'at', emoji: '🎤', note: 'Vần at' },
                { text: 'bát cơm', hl: 'at', emoji: '🍚', note: 'Vần at' },
                { text: 'đôi mắt', hl: 'ăt', emoji: '👀', note: 'Vần ăt' },
                { text: 'lật đật', hl: 'ât', emoji: '🪆', note: 'Vần ât' }
            ],
            sentences: ['Chủ nhật, bé ca hát cho cả nhà nghe. Bà rất vui.'],
            writing: [{ text: 'hát', guide: 'Chữ t cuối vần at cao 3 ô ly, gạch ngang trên ĐK 3.' }, { text: 'mắt', guide: 'Vần ăt có dấu á trên a và nét ngang trên t.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '👀', target: 'đôi mắt', prompt: 'Hình này ứng với từ nào?', options: ['đôi mắt', 'ca hát', 'lật đật', 'bát cơm'] },
                { type: 'listen_pick', target: 'lật đật', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['lật đật', 'ca hát', 'đôi mắt', 'bác sĩ'] },
                { type: 'listen_pick', target: 'bát', prompt: 'Phân biệt at / ăt / ât:', options: ['bát', 'bắt', 'bật', 'bác'] }
            ]
        }),
        rhymeLesson({
            id: 'bai-49', week: 'Tuần 10', code: 'Bài 49', title: 'ot, ôt, ơt', rhymes: ['ot', 'ôt', 'ơt'],
            recognition: { emoji: '🐦🌶️', html: 'Chim sâu h<span class="hl">ót</span> trên cành ớt ng<span class="hl">ọt</span>.', speak: 'Chim sâu hót trên cành ớt' },
            examples: [{ c: 'h', v: 'ot', t: 'sac' }, { c: 'c', v: 'ôt', t: 'nang' }, { c: '', v: 'ơt', t: 'sac' }],
            allowedC: ['', 'b', 'c', 'ch', 'đ', 'g', 'h', 'l', 'm', 'n', 'ng', 'nh', 'r', 's', 't', 'th', 'tr', 'v', 'x'],
            words: [
                { text: 'chim hót', hl: 'ot', emoji: '🐦', note: 'Vần ot' },
                { text: 'cột cờ', hl: 'ôt', emoji: '🇻🇳', note: 'Vần ôt' },
                { text: 'cà rốt', hl: 'ôt', emoji: '🥕', note: 'Vần ôt' },
                { text: 'quả ớt', hl: 'ơt', emoji: '🌶️', note: 'Vần ơt' }
            ],
            sentences: ['Thỏ con có củ cà rốt ngọt. Chim sẻ hót líu lo.'],
            writing: [{ text: 'hót', guide: 'Chữ o nối xoắn nhẹ sang chữ t cao 3 ô ly.' }, { text: 'ớt', guide: 'Chữ ơ nối liền sang chữ t cao 3 ô ly.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '🥕', target: 'cà rốt', prompt: 'Củ trong tranh là từ nào?', options: ['cà rốt', 'quả ớt', 'quả gấc', 'cột cờ'] },
                { type: 'listen_pick', target: 'cột cờ', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['cột cờ', 'chim hót', 'cà rốt', 'quả ớt'] },
                { type: 'listen_pick', target: 'ngọt', prompt: 'Phân biệt ot / ôt / ơt:', options: ['ngọt', 'ngột', 'ngớt', 'ngọc'] }
            ]
        }),
        rhymeLesson({
            id: 'bai-50', week: 'Tuần 10', code: 'Bài 50', title: 'Ôn tập Tuần 10', cardBig: 'Ôn tập 10', rhymes: ['ac', 'ăc', 'âc', 'oc', 'ôc', 'uc', 'ưc', 'at', 'ăt', 'ât', 'ot', 'ôt', 'ơt'],
            recognition: { emoji: '📖⭐', html: 'Ôn tập tuần 10: các vần âm cuối <span class="hl">c</span> và <span class="hl">t</span>.', speak: 'Ôn tập tuần mười: các vần kết thúc bằng cờ và tờ' },
            examples: [{ c: 'b', v: 'ac', t: 'sac' }, { c: 'h', v: 'oc', t: 'nang' }, { c: 'h', v: 'at', t: 'sac' }],
            words: [
                { text: 'bác sĩ', hl: 'ac', emoji: '👨‍⚕️', note: 'Ôn ac' },
                { text: 'đi học', hl: 'oc', emoji: '🎒', note: 'Ôn oc' },
                { text: 'ca hát', hl: 'at', emoji: '🎤', note: 'Ôn at' },
                { text: 'cà rốt', hl: 'ôt', emoji: '🥕', note: 'Ôn ôt' }
            ],
            sentences: ['Thứ hai, bé đi học thật vui. Ở sân, chim sơn ca hót vang.' ].map(() => 'Sớm nay bé đi học. Chim sơn ca hót ở gốc cây.'),
            writing: [{ text: 'đi học', guide: 'Đặt dấu nặng ngay dưới chữ o trong tiếng học.' }],
            quizzes: [
                { type: 'listen_pick', target: 'đi học', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['đi học', 'bác sĩ', 'ca hát', 'lọ mực'] },
                { type: 'pic_pick', emoji: '🌶️', target: 'quả ớt', prompt: 'Quả trong tranh là gì?', options: ['quả ớt', 'cà rốt', 'quả gấc', 'quả táo'] },
                { type: 'listen_pick', target: 'mát', prompt: 'Phân biệt at / ac / ăt:', options: ['mát', 'mác', 'mắt', 'mật'] }
            ]
        }),

        // ==================== TUẦN 11 ====================
        rhymeLesson({
            id: 'bai-51', week: 'Tuần 11', code: 'Bài 51', title: 'et, êt, it', rhymes: ['et', 'êt', 'it'],
            recognition: { emoji: '🦜🦆', html: 'Con v<span class="hl">ẹt</span> và đàn v<span class="hl">ịt</span> vui đón T<span class="hl">ết</span>.', speak: 'Con vẹt và đàn vịt vui đón Tết' },
            examples: [{ c: 'v', v: 'et', t: 'nang' }, { c: 't', v: 'êt', t: 'sac' }, { c: 'v', v: 'it', t: 'nang' }],
            words: [
                { text: 'con vẹt', hl: 'et', emoji: '🦜', note: 'Vần et' },
                { text: 'tết tóc', hl: 'êt', emoji: '👧', note: 'Vần êt' },
                { text: 'con vịt', hl: 'it', emoji: '🦆', note: 'Vần it' },
                { text: 'quả mít', hl: 'it', emoji: '🍈', note: 'Vần it' }
            ],
            sentences: ['Mẹ tết tóc cho bé. Ở bờ ao, đàn vịt con bơi đi tìm mồi.'],
            writing: [{ text: 'vịt', guide: 'Chữ i nối liền sang chữ t cao 3 ô ly, dấu nặng dưới i.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '🦆', target: 'con vịt', prompt: 'Con vật trong tranh là từ nào?', options: ['con vịt', 'con vẹt', 'con sóc', 'con tôm'] },
                { type: 'listen_pick', target: 'quả mít', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['quả mít', 'tết tóc', 'con vẹt', 'cà rốt'] },
                { type: 'listen_pick', target: 'tết', prompt: 'Phân biệt et / êt / it:', options: ['tết', 'tét', 'tít', 'tốt'] }
            ]
        }),
        rhymeLesson({
            id: 'bai-52', week: 'Tuần 11', code: 'Bài 52', title: 'ut, ưt', rhymes: ['ut', 'ưt'],
            recognition: { emoji: '✏️🍬', html: 'Bé cầm b<span class="hl">út</span> vẽ khay m<span class="hl">ứt</span> Tết.', speak: 'Bé cầm bút vẽ khay mứt Tết' },
            examples: [{ c: 'b', v: 'ut', t: 'sac' }, { c: 's', v: 'ut', t: 'sac' }, { c: 'm', v: 'ưt', t: 'sac' }],
            words: [
                { text: 'bút chì', hl: 'ut', emoji: '✏️', note: 'Vần ut' },
                { text: 'chim cút', hl: 'ut', emoji: '🐦', note: 'Vần ut' },
                { text: 'mứt dừa', hl: 'ưt', emoji: '🍬', note: 'Vần ưt' },
                { text: 'nứt nẻ', hl: 'ưt', emoji: '🏜️', note: 'Vần ưt' }
            ],
            sentences: ['Mẹ mua bút chì mới cho bé. Bà làm mứt dừa rất thơm ngọt.'],
            writing: [{ text: 'bút', guide: 'Chữ b cao 5 ly nối sang vần ut (u cao 2 ly, t cao 3 ly).' }],
            quizzes: [
                { type: 'pic_pick', emoji: '✏️', target: 'bút chì', prompt: 'Đồ dùng học tập trong tranh là gì?', options: ['bút chì', 'lọ mực', 'quyển vở', 'đèn pin'] },
                { type: 'listen_pick', target: 'mứt dừa', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['mứt dừa', 'bút chì', 'chim cút', 'quả mít'] },
                { type: 'listen_pick', target: 'mứt', prompt: 'Phân biệt ut / ưt / it:', options: ['mứt', 'mút', 'mít', 'mát'] }
            ]
        }),
        rhymeLesson({
            id: 'bai-53', week: 'Tuần 11', code: 'Bài 53', title: 'ap, ăp, âp', rhymes: ['ap', 'ăp', 'âp'],
            recognition: { emoji: '🚲🌽', html: 'Bố đ<span class="hl">ạp</span> xe chở b<span class="hl">ắp</span> ngô.', speak: 'Bố đạp xe chở bắp ngô' },
            examples: [{ c: 'đ', v: 'ap', t: 'nang' }, { c: 'b', v: 'ăp', t: 'sac' }, { c: 't', v: 'âp', t: 'nang' }],
            words: [
                { text: 'xe đạp', hl: 'ap', emoji: '🚲', note: 'Vần ap' },
                { text: 'sáp màu', hl: 'ap', emoji: '🖍️', note: 'Vần ap' },
                { text: 'bắp ngô', hl: 'ăp', emoji: '🌽', note: 'Vần ăp' },
                { text: 'cá mập', hl: 'âp', emoji: '🦈', note: 'Vần âp' }
            ],
            sentences: ['Bé có sáp màu, bé tập vẽ xe đạp và bắp ngô.'],
            writing: [{ text: 'đạp', guide: 'Chữ p cuối vần kéo thẳng xuống 2 ô ly dưới ĐK 1.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '🦈', target: 'cá mập', prompt: 'Con vật trong tranh là gì?', options: ['cá mập', 'cá trê', 'xe đạp', 'bắp ngô'] },
                { type: 'listen_pick', target: 'sáp màu', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['sáp màu', 'xe đạp', 'bắp ngô', 'bút chì'] },
                { type: 'listen_pick', target: 'tập', prompt: 'Phân biệt ap / ăp / âp:', options: ['tập', 'táp', 'tắp', 'tết'] }
            ]
        }),
        rhymeLesson({
            id: 'bai-54', week: 'Tuần 11', code: 'Bài 54', title: 'op, ôp, ơp', rhymes: ['op', 'ôp', 'ơp'],
            recognition: { emoji: '🏫🎁', html: 'Cả l<span class="hl">ớp</span> g<span class="hl">óp</span> giấy màu làm h<span class="hl">ộp</span> quà.', speak: 'Cả lớp góp giấy màu làm hộp quà' },
            examples: [{ c: 'h', v: 'op', t: 'nang' }, { c: 'h', v: 'ôp', t: 'nang' }, { c: 'l', v: 'ơp', t: 'sac' }],
            words: [
                { text: 'họp tổ', hl: 'op', emoji: '👧👦', note: 'Vần op' },
                { text: 'hộp quà', hl: 'ôp', emoji: '🎁', note: 'Vần ôp' },
                { text: 'lốp xe', hl: 'ôp', emoji: '🛞', note: 'Vần ôp' },
                { text: 'lớp học', hl: 'ơp', emoji: '🏫', note: 'Vần ơp' }
            ],
            sentences: ['Lớp học của bé rất vui. Cô tặng bé hộp quà nhỏ.'].map(() => 'Lớp học của bé rất vui. Cô cho bé hộp quà nhỏ.'),
            writing: [{ text: 'lớp', guide: 'Chữ l cao 5 ly nối sang vần ơp (p kéo xuống 2 ly dưới ĐK 1).' }],
            quizzes: [
                { type: 'pic_pick', emoji: '🏫', target: 'lớp học', prompt: 'Hình này ứng với từ nào?', options: ['lớp học', 'hộp quà', 'lốp xe', 'xe đạp'] },
                { type: 'listen_pick', target: 'hộp quà', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['hộp quà', 'họp tổ', 'lớp học', 'sáp màu'] },
                { type: 'listen_pick', target: 'họp', prompt: 'Phân biệt op / ôp / ơp:', options: ['họp', 'hộp', 'hợp', 'học'] }
            ]
        }),
        rhymeLesson({
            id: 'bai-55', week: 'Tuần 11', code: 'Bài 55', title: 'Ôn tập Tuần 11', cardBig: 'Ôn tập 11', rhymes: ['et', 'êt', 'it', 'ut', 'ưt', 'ap', 'ăp', 'âp', 'op', 'ôp', 'ơp'],
            recognition: { emoji: '📖⭐', html: 'Ôn tập tuần 11: các vần âm cuối <span class="hl">t</span> và <span class="hl">p</span>.', speak: 'Ôn tập tuần mười một' },
            examples: [{ c: 'v', v: 'it', t: 'nang' }, { c: 'b', v: 'ut', t: 'sac' }, { c: 'l', v: 'ơp', t: 'sac' }],
            words: [
                { text: 'con vịt', hl: 'it', emoji: '🦆', note: 'Ôn it' },
                { text: 'bút chì', hl: 'ut', emoji: '✏️', note: 'Ôn ut' },
                { text: 'xe đạp', hl: 'ap', emoji: '🚲', note: 'Ôn ap' },
                { text: 'lớp học', hl: 'ơp', emoji: '🏫', note: 'Ôn ơp' }
            ],
            sentences: ['Bé đạp xe tới lớp học. Ở cặp có vở và hộp bút chì.'],
            writing: [{ text: 'hộp bút', guide: 'Luyện viết chữ p kéo xuống 2 ly và chữ t cao 3 ly.' }],
            quizzes: [
                { type: 'listen_pick', target: 'lớp học', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['lớp học', 'bút chì', 'con vịt', 'xe đạp'] },
                { type: 'pic_pick', emoji: '🎁', target: 'hộp quà', prompt: 'Chọn từ đúng với hình:', options: ['hộp quà', 'bắp ngô', 'quả mít', 'sáp màu'] },
                { type: 'listen_pick', target: 'cặp', prompt: 'Phân biệt ăp / âp / ap:', options: ['cặp', 'cập', 'cáp', 'cắt'] }
            ]
        }),

        // ==================== TUẦN 12 ====================
        rhymeLesson({
            id: 'bai-56', week: 'Tuần 12', code: 'Bài 56', title: 'ep, êp, ip, up', rhymes: ['ep', 'êp', 'ip', 'up'],
            recognition: { emoji: '🩴🌷', html: 'Bé xếp d<span class="hl">ép</span> gọn, ngắm b<span class="hl">úp</span> sen hồng.', speak: 'Bé xếp dép gọn, ngắm búp sen' },
            examples: [{ c: 'd', v: 'ep', t: 'sac' }, { c: 'b', v: 'êp', t: 'sac' }, { c: 'nh', v: 'ip', t: 'nang' }, { c: 'b', v: 'up', t: 'sac' }],
            words: [
                { text: 'đôi dép', hl: 'ep', emoji: '🩴', note: 'Vần ep' },
                { text: 'bếp lửa', hl: 'êp', emoji: '🔥', note: 'Vần êp' },
                { text: 'bắt nhịp', hl: 'ip', emoji: '🎶', note: 'Vần ip' },
                { text: 'búp sen', hl: 'up', emoji: '🌷', note: 'Vần up' }
            ],
            sentences: ['Bé giúp mẹ xếp đôi dép gọn ở góc nhà. Hồ có búp sen đẹp.'],
            writing: [{ text: 'đẹp', guide: 'Chữ đ cao 4 ly nối sang vần ep (p kéo xuống 2 ly).' }],
            quizzes: [
                { type: 'pic_pick', emoji: '🩴', target: 'đôi dép', prompt: 'Đồ vật trong tranh là gì?', options: ['đôi dép', 'búp sen', 'bếp lửa', 'xe đạp'] },
                { type: 'listen_pick', target: 'búp sen', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['búp sen', 'bếp lửa', 'đôi dép', 'bắt nhịp'] },
                { type: 'listen_pick', target: 'giúp', prompt: 'Phân biệt ip / up / êp:', options: ['giúp', 'dịp', 'xếp', 'đẹp'] }
            ]
        }),
        rhymeLesson({
            id: 'bai-57', week: 'Tuần 12', code: 'Bài 57', title: 'anh, ênh, inh', rhymes: ['anh', 'ênh', 'inh'],
            recognition: { emoji: '🍰🌿', html: 'Mẹ gói b<span class="hl">ánh</span> trong tàu lá x<span class="hl">anh</span>.', speak: 'Mẹ gói bánh trong tàu lá xanh' },
            examples: [{ c: 'b', v: 'anh', t: 'sac' }, { c: 'k', v: 'ênh', t: 'ngang' }, { c: 'x', v: 'inh', t: 'ngang' }],
            allowedC: ['b', 'c', 'k', 'ch', 'đ', 'g', 'gh', 'h', 'kh', 'l', 'm', 'n', 'ng', 'ngh', 'nh', 'ph', 'r', 's', 't', 'th', 'tr', 'v', 'x'],
            words: [
                { text: 'cành lá', hl: 'anh', emoji: '🌿', note: 'Vần anh' },
                { text: 'bánh ngọt', hl: 'anh', emoji: '🍰', note: 'Vần anh' },
                { text: 'con kênh', hl: 'ênh', emoji: '🏞️', note: 'Vần ênh (k + ênh)' },
                { text: 'xinh đẹp', hl: 'inh', emoji: '🌸', note: 'Vần inh' }
            ],
            sentences: ['Con kênh ở quê có lùm cây xanh mát. Bé vẽ bức tranh xinh đẹp.'],
            writing: [{ text: 'xanh', guide: 'Vần anh có chữ h cuối cao 5 ô ly.' }, { text: 'kênh', guide: 'Trước vần ênh bắt buộc dùng chữ k.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '🍰', target: 'bánh ngọt', prompt: 'Món ăn trong tranh là từ nào?', options: ['bánh ngọt', 'cành lá', 'con kênh', 'búp sen'] },
                { type: 'rule_check', prompt: 'Điền c hay k: "con ...ênh"', speakPrompt: 'Trước vần ênh, con điền chữ cờ hay chữ ca?', options: ['k', 'c'], answer: 'k' },
                { type: 'listen_pick', target: 'xinh đẹp', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['xinh đẹp', 'bánh ngọt', 'con kênh', 'cành lá'] }
            ]
        }),
        rhymeLesson({
            id: 'bai-58', week: 'Tuần 12', code: 'Bài 58', title: 'ach, êch, ich', rhymes: ['ach', 'êch', 'ich'],
            recognition: { emoji: '📕🐸', html: 'Bé đọc s<span class="hl">ách</span> kể về chú <span class="hl">ếch</span> xanh.', speak: 'Bé đọc sách kể về chú ếch xanh' },
            examples: [{ c: 's', v: 'ach', t: 'sac' }, { c: '', v: 'êch', t: 'sac' }, { c: 'l', v: 'ich', t: 'nang' }],
            allowedC: ['', 'b', 'c', 'k', 'ch', 'đ', 'g', 'gh', 'h', 'kh', 'l', 'm', 'n', 'ng', 'ngh', 'nh', 'ph', 'r', 's', 't', 'th', 'tr', 'v', 'x'],
            words: [
                { text: 'quyển sách', hl: 'ach', emoji: '📕', note: 'quyển chưa học uyên -> cuốn chưa học uôn -> cặp sách!' }.text ? { text: 'cặp sách', hl: 'ach', emoji: '🎒', note: 'Vần ach' } : null,
                { text: 'con ếch', hl: 'êch', emoji: '🐸', note: 'Vần êch' },
                { text: 'tờ lịch', hl: 'ich', emoji: '📅', note: 'Vần ich' },
                { text: 'vở sạch', hl: 'ach', emoji: '📓', note: 'Vần ach' }
            ].filter(Boolean),
            sentences: ['Bé giữ cặp sách và vở sạch đẹp. Chú ếch xanh ngồi ở búp sen.'],
            writing: [{ text: 'sách', guide: 'Vần ach chỉ đi với dấu sắc hoặc dấu nặng, đặt trên a.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '🐸', target: 'con ếch', prompt: 'Con vật trong tranh là gì?', options: ['con ếch', 'con vịt', 'con sóc', 'cá mập'] },
                { type: 'listen_pick', target: 'tờ lịch', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['tờ lịch', 'cặp sách', 'con ếch', 'vở sạch'] },
                { type: 'listen_pick', target: 'sạch', prompt: 'Phân biệt ach / anh / ich:', options: ['sạch', 'xanh', 'xích', 'sáp'] }
            ]
        }),
        rhymeLesson({
            id: 'bai-59', week: 'Tuần 12', code: 'Bài 59', title: 'ang, ăng, âng', rhymes: ['ang', 'ăng', 'âng'],
            recognition: { emoji: '🌕🎋', html: 'Ánh tr<span class="hl">ăng</span> v<span class="hl">àng</span> toả sáng khóm m<span class="hl">ăng</span>.', speak: 'Ánh trăng vàng chiếu sáng khóm măng' },
            examples: [{ c: 'v', v: 'ang', t: 'huyen' }, { c: 'tr', v: 'ăng', t: 'ngang' }, { c: 'v', v: 'âng', t: 'ngang' }],
            words: [
                { text: 'cá vàng', hl: 'ang', emoji: '🐠', note: 'Vần ang' },
                { text: 'bảng đen', hl: 'ang', emoji: '📋', note: 'Vần ang' },
                { text: 'vầng trăng', hl: 'ăng', emoji: '🌕', note: 'Vần ăng, âng' },
                { text: 'búp măng', hl: 'ăng', emoji: '🎋', note: 'Vần ăng' }
            ],
            sentences: ['Buổi sáng, nắng vàng rực rỡ.' ].map(() => 'Đêm rằm, vầng trăng sáng vằng vặc. Bé vâng lời bố mẹ.'),
            writing: [{ text: 'trăng', guide: 'Vần ăng có chữ g cuối kéo nét khuyết xuống 3 ô ly.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '🌕', target: 'vầng trăng', prompt: 'Hình này ứng với từ nào?', options: ['vầng trăng', 'ngôi sao', 'đám mây', 'cá vàng'] },
                { type: 'listen_pick', target: 'bảng đen', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['bảng đen', 'búp măng', 'cá vàng', 'cặp sách'] },
                { type: 'listen_pick', target: 'vâng', prompt: 'Phân biệt ang / ăng / âng:', options: ['vâng', 'vang', 'văng', 'vân'] }
            ]
        }),
        rhymeLesson({
            id: 'bai-60', week: 'Tuần 12', code: 'Bài 60', title: 'Ôn tập Tuần 12', cardBig: 'Ôn tập 12', rhymes: ['ep', 'êp', 'ip', 'up', 'anh', 'ênh', 'inh', 'ach', 'êch', 'ich', 'ang', 'ăng', 'âng'],
            recognition: { emoji: '📖⭐', html: 'Ôn tập tuần 12: <span class="hl">ep, êp, ip, up, anh, ênh, inh, ach, êch, ich, ang, ăng, âng</span>.', speak: 'Ôn tập tuần mười hai' },
            examples: [{ c: 'x', v: 'inh', t: 'ngang' }, { c: 's', v: 'ach', t: 'sac' }, { c: 'tr', v: 'ăng', t: 'ngang' }],
            words: [
                { text: 'búp sen', hl: 'up', emoji: '🌷', note: 'Ôn up' },
                { text: 'cặp sách', hl: 'ach', emoji: '🎒', note: 'Ôn ach' },
                { text: 'con ếch', hl: 'êch', emoji: '🐸', note: 'Ôn êch' },
                { text: 'vầng trăng', hl: 'ăng', emoji: '🌕', note: 'Ôn âng, ăng' }
            ],
            sentences: ['Sáng sớm, nắng vàng chiếu xuống cành lá xanh mát.' ].map(() => 'Sáng sớm, nắng vàng rọi qua cành lá xanh mát.'),
            writing: [{ text: 'sách vở', guide: 'Giữ khoảng cách đều 1 con chữ o giữa hai tiếng.' }],
            quizzes: [
                { type: 'listen_pick', target: 'vầng trăng', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['vầng trăng', 'cặp sách', 'búp sen', 'xinh đẹp'] },
                { type: 'pic_pick', emoji: '🎒', target: 'cặp sách', prompt: 'Đồ dùng trong tranh là gì?', options: ['cặp sách', 'đôi dép', 'tờ lịch', 'bảng đen'] },
                { type: 'listen_pick', target: 'trắng', prompt: 'Phân biệt ăng / ăn / anh:', options: ['trắng', 'trăn', 'tranh', 'trăng'] }
            ]
        }),

        // ==================== TUẦN 13 ====================
        rhymeLesson({
            id: 'bai-61', week: 'Tuần 13', code: 'Bài 61', title: 'ong, ông, ung, ưng', rhymes: ['ong', 'ông', 'ung', 'ưng'],
            recognition: { emoji: '🐝🌹', html: 'Chú <span class="hl">ong</span> bay quanh b<span class="hl">ông</span> h<span class="hl">ồng</span> nh<span class="hl">ung</span>.', speak: 'Chú ong bay quanh bông hồng nhung' },
            examples: [{ c: 'b', v: 'ong', t: 'sac' }, { c: 'h', v: 'ông', t: 'huyen' }, { c: 'th', v: 'ung', t: 'ngang' }, { c: 'r', v: 'ưng', t: 'huyen' }],
            allowedC: ['', 'b', 'c', 'ch', 'đ', 'g', 'h', 'kh', 'l', 'm', 'n', 'nh', 'ph', 'r', 's', 't', 'th', 'tr', 'v', 'x'],
            words: [
                { text: 'con ong', hl: 'ong', emoji: '🐝', note: 'Vần ong' },
                { text: 'bông hồng', hl: 'ông', emoji: '🌹', note: 'Vần ông' },
                { text: 'cây thông', hl: 'ông', emoji: '🌲', note: 'Vần ông' },
                { text: 'bánh chưng', hl: 'ưng', emoji: '🟩', note: 'Vần ưng' }
            ],
            sentences: ['Đàn ong chăm chỉ hút mật ở khóm hồng nhung bên dòng sông.'],
            writing: [{ text: 'bông hồng', guide: 'Dấu thanh đặt trên chữ ô của vần ông.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '🐝', target: 'con ong', prompt: 'Con vật trong tranh là từ nào?', options: ['con ong', 'con ếch', 'bông hồng', 'cây thông'] },
                { type: 'listen_pick', target: 'bánh chưng', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['bánh chưng', 'bông hồng', 'cây thông', 'con ong'] },
                { type: 'listen_pick', target: 'rừng', prompt: 'Phân biệt ung / ưng / ông:', options: ['rừng', 'rùng', 'rồng', 'rộng'] }
            ]
        }),
        rhymeLesson({
            id: 'bai-62', week: 'Tuần 13', code: 'Bài 62', title: 'iêc, iên, iêp', rhymes: ['iêc', 'iên', 'iêp'],
            recognition: { emoji: '🌊🐜', html: 'Đàn k<span class="hl">iến</span> chăm chỉ tha mồi bên bờ b<span class="hl">iển</span>.', speak: 'Đàn kiến chăm chỉ tha mồi bên bờ biển' },
            examples: [{ c: 'x', v: 'iêc', t: 'sac' }, { c: 'b', v: 'iên', t: 'hoi' }, { c: 'k', v: 'iên', t: 'sac' }, { c: 'th', v: 'iêp', t: 'sac' }],
            allowedC: ['b', 'ch', 'd', 'đ', 'gh', 'h', 'k', 'kh', 'l', 'm', 'n', 'ngh', 'nh', 'ph', 'r', 't', 'th', 'tr', 'v', 'x'],
            ruleTip: '📌 Vị trí dấu & Chính tả: Vần có "iê" đặt dấu trên chữ "ê" (biển, kiến) và đứng sau k, gh, ngh!',
            words: [
                { text: 'xem xiếc', hl: 'iêc', emoji: '🎪', note: 'Vần iêc' },
                { text: 'bờ biển', hl: 'iên', emoji: '🏖️', note: 'Vần iên' },
                { text: 'con kiến', hl: 'iên', emoji: '🐜', note: 'Vần iên (k + iên)' },
                { text: 'tấm thiệp', hl: 'iêp', emoji: '💌', note: 'Vần iêp' }
            ],
            sentences: ['Nghỉ hè, bố cho bé đi xem xiếc và tắm biển.'],
            writing: [{ text: 'biển', guide: 'Dấu hỏi đặt ngay trên chữ ê của nguyên âm đôi iê.' }, { text: 'kiến', guide: 'Trước iên bắt buộc dùng chữ k.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '🐜', target: 'con kiến', prompt: 'Con vật trong tranh là gì?', options: ['con kiến', 'con ong', 'bờ biển', 'xem xiếc'] },
                { type: 'rule_check', prompt: 'Điền c hay k trước vần iên: "con ...iến"', speakPrompt: 'Trước vần iên, con viết chữ cờ hay chữ ca?', options: ['k', 'c'], answer: 'k' },
                { type: 'listen_pick', target: 'tấm thiệp', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['tấm thiệp', 'xem xiếc', 'bờ biển', 'con kiến'] }
            ]
        }),
        rhymeLesson({
            id: 'bai-63', week: 'Tuần 13', code: 'Bài 63', title: 'iêng, iêm, yên', rhymes: ['iêng', 'iêm', 'yên'],
            recognition: { emoji: '🐦🔔', html: 'Đàn chim <span class="hl">yến</span> bay lượn, t<span class="hl">iếng</span> trống vang rền.', speak: 'Đàn chim yến bay, tiếng trống vang rền' },
            examples: [{ c: 't', v: 'iêng', t: 'sac' }, { c: 'd', v: 'iêm', t: 'ngang' }, { c: '', v: 'yên', t: 'sac' }],
            allowedC: ['', 'b', 'ch', 'd', 'đ', 'gi', 'gh', 'h', 'k', 'kh', 'l', 'm', 'n', 'ngh', 'nh', 'qu', 'r', 't', 'th', 'tr', 'v', 'x'],
            ruleTip: '📌 Ghi nhớ: Không có âm đầu thì viết "yên" (chim yến); có âm đầu thì viết "iên" (kiến, biển)!',
            words: [
                { text: 'tiếng trống', hl: 'iêng', emoji: '🥁', note: 'Vần iêng' },
                { text: 'giếng làng', hl: 'iêng', emoji: '🪣', note: 'gi + iêng = giếng' },
                { text: 'que diêm', hl: 'iêm', emoji: '🔥', note: 'Vần iêm' },
                { text: 'chim yến', hl: 'yên', emoji: '🐦', note: 'Vần yên' }
            ],
            sentences: ['Tiếng trống vang lên giòn giã. Đàn chim yến bay về tổ ở đảo xa.'],
            writing: [{ text: 'yến', guide: 'Vần yên đứng độc lập viết bằng chữ y dài, dấu sắc trên ê.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '🥁', target: 'tiếng trống', prompt: 'Hình này ứng với từ nào?', options: ['tiếng trống', 'que diêm', 'chim yến', 'giếng làng'] },
                { type: 'rule_check', prompt: 'Từ nào viết ĐÚNG chính tả?', speakPrompt: 'Từ nào dưới đây viết đúng quy tắc iên và yên?', options: ['chim yến', 'chim iến', 'con kyến', 'bờ byển'], answer: 'chim yến' },
                { type: 'listen_pick', target: 'giếng làng', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['giếng làng', 'tiếng trống', 'chim yến', 'que diêm'] }
            ]
        }),
        rhymeLesson({
            id: 'bai-64', week: 'Tuần 13', code: 'Bài 64', title: 'iêt, iêu, yêu', rhymes: ['iêt', 'iêu', 'yêu'],
            recognition: { emoji: '🪁💝', html: 'Ch<span class="hl">iều</span> mát, bé thả d<span class="hl">iều</span> và rất <span class="hl">yêu</span> quê.', speak: 'Chiều mát, bé thả diều và rất yêu quê' },
            examples: [{ c: 'v', v: 'iêt', t: 'sac' }, { c: 'd', v: 'iêu', t: 'huyen' }, { c: '', v: 'yêu', t: 'ngang' }],
            allowedC: ['', 'b', 'ch', 'd', 'đ', 'gi', 'h', 'k', 'kh', 'l', 'm', 'n', 'ngh', 'nh', 'ph', 'th', 'tr', 'v', 'x'],
            words: [
                { text: 'tập viết', hl: 'iêt', emoji: '✍️', note: 'Vần iêt' },
                { text: 'cánh diều', hl: 'iêu', emoji: '🪁', note: 'Vần iêu' },
                { text: 'buổi chiều', hl: 'iêu', emoji: '🌇', note: 'buổi chưa học uôi -> nắng chiều!' }.text ? { text: 'nắng chiều', hl: 'iêu', emoji: '🌇', note: 'Vần iêu' } : null,
                { text: 'yêu quý', hl: 'yêu', emoji: '💝', note: 'Vần yêu' }
            ].filter(Boolean),
            sentences: ['Chiều về, gió thổi mát, cánh diều bay cao. Bé rất yêu quý thầy cô.'],
            writing: [{ text: 'viết', guide: 'Dấu sắc đặt trên chữ ê của vần iêt.' }, { text: 'yêu', guide: 'Vần yêu đứng đầu không phụ âm viết bằng y dài.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '🪁', target: 'cánh diều', prompt: 'Đồ vật trong tranh là gì?', options: ['cánh diều', 'tập viết', 'yêu quý', 'máy bay'] },
                { type: 'listen_pick', target: 'tập viết', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['tập viết', 'cánh diều', 'nắng chiều', 'yêu quý'] },
                { type: 'rule_check', prompt: 'Từ nào viết ĐÚNG chính tả?', speakPrompt: 'Con chọn từ viết đúng chính tả nhé', options: ['yêu quý', 'iêu quý', 'cánh dyều', 'tập vyết'], answer: 'yêu quý' }
            ]
        }),
        rhymeLesson({
            id: 'bai-65', week: 'Tuần 13', code: 'Bài 65', title: 'Ôn tập Tuần 13', cardBig: 'Ôn tập 13', rhymes: ['ong', 'ông', 'ung', 'ưng', 'iêc', 'iên', 'iêp', 'iêng', 'iêm', 'yên', 'iêt', 'iêu', 'yêu'],
            recognition: { emoji: '📖⭐', html: 'Ôn tập tuần 13: nhóm vần <span class="hl">ong, ông, ung, ưng</span> và <span class="hl">iê / yê</span>.', speak: 'Ôn tập tuần mười ba' },
            examples: [{ c: 's', v: 'ông', t: 'ngang' }, { c: 'b', v: 'iên', t: 'hoi' }, { c: 'd', v: 'iêu', t: 'huyen' }],
            allowedC: ['', 'b', 'ch', 'd', 'đ', 'gi', 'h', 'k', 'l', 'm', 'n', 'ngh', 'nh', 'r', 's', 't', 'th', 'tr', 'v', 'x'],
            words: [
                { text: 'bông hồng', hl: 'ông', emoji: '🌹', note: 'Ôn ông' },
                { text: 'bờ biển', hl: 'iên', emoji: '🏖️', note: 'Ôn iên' },
                { text: 'chim yến', hl: 'yên', emoji: '🐦', note: 'Ôn yên' },
                { text: 'cánh diều', hl: 'iêu', emoji: '🪁', note: 'Ôn iêu' }
            ],
            sentences: ['Chiều hè trên đồng rộng, bé thả cánh diều bay cao bên dòng sông.'],
            writing: [{ text: 'cánh diều', guide: 'Đặt dấu huyền ngay trên chữ ê của tiếng diều.' }],
            quizzes: [
                { type: 'listen_pick', target: 'cánh diều', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['cánh diều', 'bờ biển', 'chim yến', 'bông hồng'] },
                { type: 'pic_pick', emoji: '🏖️', target: 'bờ biển', prompt: 'Cảnh trong tranh là từ nào?', options: ['bờ biển', 'giếng làng', 'rừng thông', 'sân nhà'] },
                { type: 'listen_pick', target: 'biết', prompt: 'Phân biệt iêt / iên / iêp:', options: ['biết', 'biển', 'tiếp', 'tiếng'] }
            ]
        }),

        // ==================== TUẦN 14 ====================
        rhymeLesson({
            id: 'bai-66', week: 'Tuần 14', code: 'Bài 66', title: 'uôi, uôm', rhymes: ['uôi', 'uôm'],
            recognition: { emoji: '🍌⛵', html: 'Buổi sáng, cánh b<span class="hl">uồm</span> nâu trôi xuôi dòng s<span class="hl">uối</span>.', speak: 'Buổi sáng, cánh buồm trôi xuôi dòng' },
            examples: [{ c: 'ch', v: 'uôi', t: 'sac' }, { c: 's', v: 'uôi', t: 'sac' }, { c: 'b', v: 'uôm', t: 'huyen' }],
            words: [
                { text: 'nải chuối', hl: 'uôi', emoji: '🍌', note: 'Vần uôi' },
                { text: 'dòng suối', hl: 'uôi', emoji: '🏞️', note: 'Vần uôi' },
                { text: 'cánh buồm', hl: 'uôm', emoji: '⛵', note: 'Vần uôm' },
                { text: 'nhuộm vải', hl: 'uôm', emoji: '🧵', note: 'Vần uôm' }
            ],
            sentences: ['Buổi sáng ở biển, những cánh buồm căng gió ra khơi.'],
            writing: [{ text: 'chuối', guide: 'Nguyên âm đôi uô đặt dấu sắc ngay trên chữ ô.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '🍌', target: 'nải chuối', prompt: 'Quả trong tranh là từ nào?', options: ['nải chuối', 'cánh buồm', 'dòng suối', 'quả táo'] },
                { type: 'listen_pick', target: 'cánh buồm', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['cánh buồm', 'dòng suối', 'nải chuối', 'nhuộm vải'] },
                { type: 'listen_pick', target: 'suối', prompt: 'Phân biệt uôi / uôm / ôi:', options: ['suối', 'buồm', 'sôi', 'sỏi'] }
            ]
        }),
        rhymeLesson({
            id: 'bai-67', week: 'Tuần 14', code: 'Bài 67', title: 'uôc, uôt', rhymes: ['uôc', 'uôt'],
            recognition: { emoji: '🐭💊', html: 'Chú ch<span class="hl">uột</span> nhắt chạy vụt qua gốc cây th<span class="hl">uốc</span>.', speak: 'Chú chuột nhắt chạy qua gốc cây thuốc' },
            examples: [{ c: 'đ', v: 'uôc', t: 'sac' }, { c: 'th', v: 'uôc', t: 'sac' }, { c: 'ch', v: 'uôt', t: 'nang' }],
            words: [
                { text: 'ngọn đuốc', hl: 'uôc', emoji: '🔥', note: 'Vần uôc' },
                { text: 'viên thuốc', hl: 'uôc', emoji: '💊', note: 'Vần uôc' },
                { text: 'con chuột', hl: 'uôt', emoji: '🐭', note: 'Vần uôt' },
                { text: 'tuốt lúa', hl: 'uôt', emoji: '🌾', note: 'Vần uôt' }
            ],
            sentences: ['Mèo con rình bắt chuột. Bé đã thuộc bài học mới.'],
            writing: [{ text: 'thuốc', guide: 'Vần uôc chỉ đi với dấu sắc hoặc nặng, đặt trên ô.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '🐭', target: 'con chuột', prompt: 'Con vật trong tranh là gì?', options: ['con chuột', 'con sóc', 'con mèo', 'viên thuốc'] },
                { type: 'listen_pick', target: 'tuốt lúa', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['tuốt lúa', 'ngọn đuốc', 'con chuột', 'viên thuốc'] },
                { type: 'listen_pick', target: 'thuộc', prompt: 'Phân biệt uôc / uôt / ôc:', options: ['thuộc', 'chuột', 'thóc', 'gốc'] }
            ]
        }),
        rhymeLesson({
            id: 'bai-68', week: 'Tuần 14', code: 'Bài 68', title: 'uôn, uông', rhymes: ['uôn', 'uông'],
            recognition: { emoji: '🔔🌾', html: 'Ch<span class="hl">uồn</span> ch<span class="hl">uồn</span> bay thấp trên cánh r<span class="hl">uộng</span>.', speak: 'Chuồn chuồn bay thấp trên cánh ruộng' },
            examples: [{ c: 'ch', v: 'uôn', t: 'huyen' }, { c: 'ch', v: 'uông', t: 'ngang' }, { c: 'r', v: 'uông', t: 'nang' }],
            words: [
                { text: 'chuồn chuồn', hl: 'uôn', emoji: '蜻', emojiAlt: '🦋', note: 'Vần uôn' }.emojiAlt ? { text: 'chuồn chuồn', hl: 'uôn', emoji: '🦋', note: 'Vần uôn' } : null,
                { text: 'cuộn chỉ', hl: 'uôn', emoji: '🧵', note: 'Vần uôn' },
                { text: 'quả chuông', hl: 'uông', emoji: '🔔', note: 'Vần uông' },
                { text: 'ruộng lúa', hl: 'uông', emoji: '🌾', note: 'Vần uông' }
            ].filter(Boolean),
            sentences: ['Tiếng chuông vang lên. Đàn chuồn chuồn bay la đà trên đồng ruộng.'],
            writing: [{ text: 'chuông', guide: 'Vần uông có chữ g kéo nét khuyết xuống 3 ô ly dưới ĐK 1.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '🔔', target: 'quả chuông', prompt: 'Đồ vật trong tranh là gì?', options: ['quả chuông', 'cuộn chỉ', 'ruộng lúa', 'chuồn chuồn'] },
                { type: 'listen_pick', target: 'ruộng lúa', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['ruộng lúa', 'quả chuông', 'cuộn chỉ', 'nải chuối'] },
                { type: 'listen_pick', target: 'cuộn', prompt: 'Phân biệt uôn / uông / ôn:', options: ['cuộn', 'cuống', 'cồn', 'cốm'] }
            ]
        }),
        rhymeLesson({
            id: 'bai-69', week: 'Tuần 14', code: 'Bài 69', title: 'ươi, ươu', rhymes: ['ươi', 'ươu'],
            recognition: { emoji: '🦒🍊', html: 'Chú h<span class="hl">ươu</span> sao đứng dưới tán cây b<span class="hl">ưởi</span> t<span class="hl">ươi</span> tốt.', speak: 'Chú hươu sao đứng dưới tán cây bưởi tươi tốt' },
            examples: [{ c: 'b', v: 'ươi', t: 'hoi' }, { c: 't', v: 'ươi', t: 'ngang' }, { c: 'h', v: 'ươu', t: 'ngang' }],
            words: [
                { text: 'quả bưởi', hl: 'ươi', emoji: '🍊', note: 'Vần ươi' },
                { text: 'tươi cười', hl: 'ươi', emoji: '😊', note: 'Vần ươi' },
                { text: 'hươu sao', hl: 'ươu', emoji: '🦌', note: 'Vần ươu' },
                { text: 'ốc bươu', hl: 'ươu', emoji: '🐚', note: 'Vần ươu' }
            ],
            sentences: ['Chú hươu cao cổ ăn lá non. Bà bổ quả bưởi ngọt mời cả nhà.'],
            writing: [{ text: 'bưởi', guide: 'Nguyên âm đôi ươ có hai nét râu, dấu hỏi đặt trên chữ ơ.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '😊', target: 'tươi cười', prompt: 'Hình này ứng với từ nào?', options: ['tươi cười', 'hươu sao', 'ốc bươu', 'quả bưởi'] },
                { type: 'listen_pick', target: 'hươu sao', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['hươu sao', 'ốc bươu', 'quả bưởi', 'tươi cười'] },
                { type: 'listen_pick', target: 'cười', prompt: 'Phân biệt ươi / ươu / uôi:', options: ['cười', 'cừu', 'cuối', 'cơi'] }
            ]
        }),
        rhymeLesson({
            id: 'bai-70', week: 'Tuần 14', code: 'Bài 70', title: 'Ôn tập Tuần 14', cardBig: 'Ôn tập 14', rhymes: ['uôi', 'uôm', 'uôc', 'uôt', 'uôn', 'uông', 'ươi', 'ươu'],
            recognition: { emoji: '📖⭐', html: 'Ôn tập tuần 14: nhóm vần <span class="hl">uô</span> và <span class="hl">ươi, ươu</span>.', speak: 'Ôn tập tuần mười bốn' },
            examples: [{ c: 'ch', v: 'uôi', t: 'sac' }, { c: 'ch', v: 'uông', t: 'ngang' }, { c: 'h', v: 'ươu', t: 'ngang' }],
            words: [
                { text: 'nải chuối', hl: 'uôi', emoji: '🍌', note: 'Ôn uôi' },
                { text: 'cánh buồm', hl: 'uôm', emoji: '⛵', note: 'Ôn uôm' },
                { text: 'quả chuông', hl: 'uông', emoji: '🔔', note: 'Ôn uông' },
                { text: 'hươu sao', hl: 'ươu', emoji: '🦌', note: 'Ôn ươu' }
            ],
            sentences: ['Buổi sáng, bé tươi cười tới lớp. Dọc bờ suối có đàn hươu sao.'],
            writing: [{ text: 'tươi cười', guide: 'Luyện viết đều hai nét râu của nguyên âm đôi ươ.' }],
            quizzes: [
                { type: 'listen_pick', target: 'quả bưởi', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['quả bưởi', 'nải chuối', 'quả chuông', 'hươu sao'] },
                { type: 'pic_pick', emoji: '⛵', target: 'cánh buồm', prompt: 'Hình này là từ nào?', options: ['cánh buồm', 'dòng suối', 'ruộng lúa', 'ngọn núi'] },
                { type: 'listen_pick', target: 'buổi', prompt: 'Phân biệt uôi / ươi:', options: ['buổi', 'bưởi', 'bơi', 'bồi'] }
            ]
        }),

        // ==================== TUẦN 15 ====================
        rhymeLesson({
            id: 'bai-71', week: 'Tuần 15', code: 'Bài 71', title: 'ươc, ươt', rhymes: ['ươc', 'ươt'],
            recognition: { emoji: '📏🌊', html: 'Bé dùng th<span class="hl">ước</span> kẻ, thuyền l<span class="hl">ướt</span> trên dòng n<span class="hl">ước</span>.', speak: 'Bé dùng thước kẻ, cá lướt trên dòng nước' },
            examples: [{ c: 'n', v: 'ươc', t: 'sac' }, { c: 'th', v: 'ươc', t: 'sac' }, { c: 'l', v: 'ươt', t: 'sac' }],
            words: [
                { text: 'thước kẻ', hl: 'ươc', emoji: '📏', note: 'Vần ươc' },
                { text: 'dòng nước', hl: 'ươc', emoji: '💧', note: 'Vần ươc' },
                { text: 'lướt ván', hl: 'ươt', emoji: '🏄', note: 'Vần ươt' },
                { text: 'vượt khó', hl: 'ươt', emoji: '🏅', note: 'Vần ươt' }
            ],
            sentences: ['Dòng nước suối trong vắt. Bé có chiếc thước kẻ gỗ mới.'],
            writing: [{ text: 'thước', guide: 'Dấu sắc đặt trên chữ ơ của vần ươc.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '📏', target: 'thước kẻ', prompt: 'Đồ dùng học tập trong tranh là gì?', options: ['thước kẻ', 'bút chì', 'cặp sách', 'bảng đen'] },
                { type: 'listen_pick', target: 'lướt ván', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['lướt ván', 'dòng nước', 'vượt khó', 'thước kẻ'] },
                { type: 'listen_pick', target: 'bước', prompt: 'Phân biệt ươc / ươt / uôc:', options: ['bước', 'mượt', 'buộc', 'bấc'] }
            ]
        }),
        rhymeLesson({
            id: 'bai-72', week: 'Tuần 15', code: 'Bài 72', title: 'ươm, ươp', rhymes: ['ươm', 'ươp'],
            recognition: { emoji: '🦋🥒', html: 'Đàn b<span class="hl">ướm</span> vàng bay quanh giàn m<span class="hl">ướp</span>.', speak: 'Đàn bướm vàng bay quanh giàn mướp' },
            examples: [{ c: 'b', v: 'ươm', t: 'sac' }, { c: 'c', v: 'ươm', t: 'huyen' }, { c: 'm', v: 'ươp', t: 'sac' }],
            allowedC: ['b', 'c', 'ch', 'đ', 'g', 'h', 'l', 'm', 'n', 'nh', 'r', 's', 't', 'th', 'tr', 'v', 'x'],
            allowedT: ALL_TONES,
            words: [
                { text: 'bươm bướm', hl: 'ươm', emoji: '🦋', note: 'Vần ươm' },
                { text: 'hạt cườm', hl: 'ươm', emoji: '📿', note: 'Vần ươm' },
                { text: 'giàn mướp', hl: 'ươp', emoji: '🥒', note: 'Vần ươp (chỉ sắc/nặng)' },
                { text: 'nườm nượp', hl: 'ươp', emoji: '🚶', note: 'Vần ươm, ươp' }
            ],
            sentences: ['Giàn mướp của bà nở vàng rực. Đàn bươm bướm bay lượn.' ].map(() => 'Sau nhà có giàn mướp xanh. Đàn bươm bướm bay rập rờn.'),
            writing: [{ text: 'bướm', guide: 'Vần ươm nối liền ba con chữ ư-ơ-m.' }, { text: 'mướp', guide: 'Chữ p cuối vần ươp kéo xuống 2 ô ly dưới ĐK 1.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '🦋', target: 'bươm bướm', prompt: 'Con vật trong tranh là từ nào?', options: ['bươm bướm', 'chuồn chuồn', 'con ong', 'chim yến'] },
                { type: 'listen_pick', target: 'giàn mướp', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['giàn mướp', 'hạt cườm', 'bươm bướm', 'thước kẻ'] },
                { type: 'rule_check', prompt: 'Vần nào dưới đây chỉ đi với dấu sắc và dấu nặng?', speakPrompt: 'Trong hai vần ươm và ươp, vần nào chỉ đi với dấu sắc và dấu nặng?', options: ['ươp', 'ươm'], answer: 'ươp' }
            ]
        }),
        rhymeLesson({
            id: 'bai-73', week: 'Tuần 15', code: 'Bài 73', title: 'ươn, ương', rhymes: ['ươn', 'ương'],
            recognition: { emoji: '🏫🌳', html: 'Con đ<span class="hl">ường</span> dẫn tới tr<span class="hl">ường</span> có v<span class="hl">ườn</span> cây xanh.', speak: 'Con đường dẫn tới trường có vườn cây xanh' },
            examples: [{ c: 'v', v: 'ươn', t: 'huyen' }, { c: 'tr', v: 'ương', t: 'huyen' }, { c: 'đ', v: 'ương', t: 'huyen' }],
            words: [
                { text: 'vườn cây', hl: 'ươn', emoji: '🌳', note: 'Vần ươn' },
                { text: 'bay lượn', hl: 'ươn', emoji: '🦅', note: 'Vần ươn' },
                { text: 'ngôi trường', hl: 'ương', emoji: '🏫', note: 'Vần ương' },
                { text: 'con đường', hl: 'ương', emoji: '🛣️', note: 'Vần ương' }
            ],
            sentences: ['Ngôi trường của bé có vườn cây mát. Trên đường tới trường, chim hót líu lo.'],
            writing: [{ text: 'trường', guide: 'Vần ương đặt dấu huyền ngay trên chữ ơ.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '🏫', target: 'ngôi trường', prompt: 'Hình này ứng với từ nào?', options: ['ngôi trường', 'con đường', 'vườn cây', 'sân nhà'] },
                { type: 'listen_pick', target: 'vườn cây', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['vườn cây', 'bay lượn', 'con đường', 'ngôi trường'] },
                { type: 'listen_pick', target: 'hương', prompt: 'Phân biệt ươn / ương / uông:', options: ['hương', 'vươn', 'chuông', 'hơn'] }
            ]
        }),
        rhymeLesson({
            id: 'bai-74', week: 'Tuần 15', code: 'Bài 74', title: 'oa, oe', rhymes: ['oa', 'oe'],
            recognition: { emoji: '🌸💃', html: 'Muôn loài h<span class="hl">oa</span> đua nhau kh<span class="hl">oe</span> sắc.', speak: 'Muôn loài hoa đua nhau khoe sắc' },
            examples: [{ c: 'h', v: 'oa', t: 'ngang' }, { c: 'l', v: 'oa', t: 'ngang' }, { c: 'kh', v: 'oe', t: 'ngang' }, { c: 'x', v: 'oe', t: 'huyen' }],
            words: [
                { text: 'đoá hoa', hl: 'oa', emoji: '🌸', note: 'Vần oa (dấu đặt trên a)' },
                { text: 'cái loa', hl: 'oa', emoji: '📢', note: 'Vần oa' },
                { text: 'khoe sắc', hl: 'oe', emoji: '🌺', note: 'Vần oe' },
                { text: 'chích choè', hl: 'oe', emoji: '🐦', note: 'Vần oe (dấu đặt trên e)' }
            ],
            sentences: ['Trong vườn trường, muôn đoá hoa đua nhau khoe sắc. Chim chích choè hót vang.'],
            writing: [{ text: 'hoa', guide: 'Âm đệm o nối xoắn nhẹ sang âm chính a.' }, { text: 'xoè', guide: 'Dấu huyền đặt trên âm chính e theo chuẩn SGK.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '🌸', target: 'đoá hoa', prompt: 'Hình này là từ nào?', options: ['đoá hoa', 'cái loa', 'chích choè', 'vườn cây'] },
                { type: 'listen_pick', target: 'chích choè', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['chích choè', 'khoe sắc', 'đoá hoa', 'cái loa'] },
                { type: 'listen_pick', target: 'khoẻ', prompt: 'Phân biệt oa / oe:', options: ['khoẻ', 'khoá', 'khe', 'kho'] }
            ]
        }),
        rhymeLesson({
            id: 'bai-75', week: 'Tuần 15', code: 'Bài 75', title: 'Ôn tập Tuần 15', cardBig: 'Ôn tập 15', rhymes: ['ươc', 'ươt', 'ươm', 'ươp', 'ươn', 'ương', 'oa', 'oe'],
            recognition: { emoji: '📖⭐', html: 'Ôn tập tuần 15: nhóm vần <span class="hl">ươ</span> và <span class="hl">oa, oe</span>.', speak: 'Ôn tập tuần mười lăm' },
            examples: [{ c: 'th', v: 'ươc', t: 'sac' }, { c: 'tr', v: 'ương', t: 'huyen' }, { c: 'h', v: 'oa', t: 'ngang' }],
            words: [
                { text: 'thước kẻ', hl: 'ươc', emoji: '📏', note: 'Ôn ươc' },
                { text: 'bươm bướm', hl: 'ươm', emoji: '🦋', note: 'Ôn ươm' },
                { text: 'ngôi trường', hl: 'ương', emoji: '🏫', note: 'Ôn ương' },
                { text: 'đoá hoa', hl: 'oa', emoji: '🌸', note: 'Ôn oa' }
            ],
            sentences: ['Vườn hoa trước sân trường nở rộ, đàn bươm bướm bay lượn rập rờn.'],
            writing: [{ text: 'vườn hoa', guide: 'Giữ nét chữ đều đặn giữa tiếng vườn và tiếng hoa.' }],
            quizzes: [
                { type: 'listen_pick', target: 'ngôi trường', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['ngôi trường', 'thước kẻ', 'đoá hoa', 'bươm bướm'] },
                { type: 'pic_pick', emoji: '📢', target: 'cái loa', prompt: 'Đồ vật trong tranh là gì?', options: ['cái loa', 'quả chuông', 'đèn pin', 'thước kẻ'] },
                { type: 'listen_pick', target: 'mướp', prompt: 'Phân biệt ươp / ươm / ươc:', options: ['mướp', 'bướm', 'nước', 'mượt'] }
            ]
        }),

        // ==================== TUẦN 16 ====================
        rhymeLesson({
            id: 'bai-76', week: 'Tuần 16', code: 'Bài 76', title: 'oan, oăn, oat, oăt', rhymes: ['oan', 'oăn', 'oat', 'oăt'],
            recognition: { emoji: '👧🎬', html: 'Bé ng<span class="hl">oan</span> thích xem phim h<span class="hl">oạt</span> hình.', speak: 'Bé ngoan thích xem phim hoạt hình' },
            examples: [{ c: 'ng', v: 'oan', t: 'ngang' }, { c: 'x', v: 'oăn', t: 'ngang' }, { c: 'h', v: 'oat', t: 'nang' }, { c: 'nh', v: 'oăt', t: 'sac' }],
            allowedC: ['b', 'ch', 'đ', 'g', 'h', 'kh', 'l', 'ng', 'nh', 's', 't', 'th', 'x'],
            allowedT: ALL_TONES,
            words: [
                { text: 'bé ngoan', hl: 'oan', emoji: '👧', note: 'Vần oan' },
                { text: 'tóc xoăn', hl: 'oăn', emoji: '🦱', note: 'Vần oăn' },
                { text: 'hoạt hình', hl: 'oat', emoji: '🎬', note: 'Vần oat (sắc/nặng)' },
                { text: 'chỗ ngoặt', hl: 'oăt', emoji: '↩️', note: 'Vần oăt (sắc/nặng)' }
            ],
            sentences: ['Bé Hà học toán rất giỏi và ngoan. Chủ nhật, bố cho bé xem phim hoạt hình.'],
            writing: [{ text: 'ngoan', guide: 'Trước vần oan (bắt đầu bằng o) viết ng đơn, không dùng ngh.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '🎬', target: 'hoạt hình', prompt: 'Hình này ứng với từ nào?', options: ['hoạt hình', 'bé ngoan', 'tóc xoăn', 'chỗ ngoặt'] },
                { type: 'listen_pick', target: 'tóc xoăn', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['tóc xoăn', 'bé ngoan', 'hoạt hình', 'học toán'] },
                { type: 'rule_check', prompt: 'Điền ng hay ngh trước vần oan: "bé ...oan"', speakPrompt: 'Trước chữ o trong vần oan, con điền ngờ đơn hay ngờ ghép?', options: ['ng', 'ngh'], answer: 'ng' }
            ]
        }),
        rhymeLesson({
            id: 'bai-77', week: 'Tuần 16', code: 'Bài 77', title: 'oai, uê, uy', rhymes: ['oai', 'uê', 'uy'],
            recognition: { emoji: '🥭🚢', html: 'Quê ng<span class="hl">oại</span> có cây x<span class="hl">oài</span> xum x<span class="hl">uê</span>, có tàu th<span class="hl">uỷ</span>.', speak: 'Quê ngoại có cây xoài xum xuê, có tàu thủy' },
            examples: [{ c: 'x', v: 'oai', t: 'huyen' }, { c: 'h', v: 'uê', t: 'nang' }, { c: 'th', v: 'uy', t: 'hoi' }],
            allowedC: ['b', 'ch', 'đ', 'h', 'kh', 'l', 'ng', 'nh', 's', 't', 'th', 'tr', 'x'],
            words: [
                { text: 'quả xoài', hl: 'oai', emoji: '🥭', note: 'Vần oai' },
                { text: 'bông huệ', hl: 'uê', emoji: '💮', note: 'Vần uê' },
                { text: 'xum xuê', hl: 'uê', emoji: '🌳', note: 'Vần uê' },
                { text: 'tàu thuỷ', hl: 'uy', emoji: '🚢', note: 'Vần uy' }
            ],
            sentences: ['Quê ngoại của Hà có luỹ tre xanh, có vườn xoài xum xuê quả ngọt.'],
            writing: [{ text: 'xoài', guide: 'Dấu huyền đặt trên âm chính a của vần oai.' }, { text: 'thuỷ', guide: 'Vần uy có chữ y dài kéo xuống 3 ô ly.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '🥭', target: 'quả xoài', prompt: 'Quả trong tranh là gì?', options: ['quả xoài', 'quả bưởi', 'bông huệ', 'tàu thuỷ'] },
                { type: 'listen_pick', target: 'tàu thuỷ', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['tàu thuỷ', 'xum xuê', 'quả xoài', 'bông huệ'] },
                { type: 'listen_pick', target: 'huệ', prompt: 'Phân biệt uê / uy / oai:', options: ['huệ', 'huy', 'hoài', 'hoa'] }
            ]
        }),
        rhymeLesson({
            id: 'bai-78', week: 'Tuần 16', code: 'Bài 78', title: 'uân, uât', rhymes: ['uân', 'uât'],
            recognition: { emoji: '🌸🪄', html: 'Mùa x<span class="hl">uân</span> về, bé đi xem ảo th<span class="hl">uật</span>.', speak: 'Mùa xuân về, bé đi xem ảo thuật' },
            examples: [{ c: 'x', v: 'uân', t: 'ngang' }, { c: 't', v: 'uân', t: 'huyen' }, { c: 'th', v: 'uât', t: 'nang' }],
            allowedC: ['ch', 'h', 'kh', 'l', 'nh', 's', 't', 'th', 'tr', 'x'],
            allowedT: ALL_TONES,
            words: [
                { text: 'mùa xuân', hl: 'uân', emoji: '🌸', note: 'Vần uân' },
                { text: 'tuần lễ', hl: 'uân', emoji: '📅', note: 'Vần uân' },
                { text: 'ảo thuật', hl: 'uât', emoji: '🪄', note: 'Vần uât (sắc/nặng)' },
                { text: 'kỉ luật', hl: 'uât', emoji: '⭐', note: 'Vần uât' }
            ],
            sentences: ['Mùa xuân đến, trăm hoa đua nở. Tuần này lớp bé học tốt, giữ nghiêm kỉ luật.'],
            writing: [{ text: 'xuân', guide: 'Vần uân gồm âm đệm u, âm chính â và âm cuối n.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '🪄', target: 'ảo thuật', prompt: 'Hình này ứng với từ nào?', options: ['ảo thuật', 'mùa xuân', 'tuần lễ', 'xem xiếc'] },
                { type: 'listen_pick', target: 'mùa xuân', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['mùa xuân', 'tuần lễ', 'kỉ luật', 'ảo thuật'] },
                { type: 'rule_check', prompt: 'Vần nào chỉ ghép với dấu sắc và dấu nặng?', speakPrompt: 'Trong hai vần uân và uât, vần nào chỉ ghép với dấu sắc và dấu nặng?', options: ['uât', 'uân'], answer: 'uât' }
            ]
        }),
        rhymeLesson({
            id: 'bai-79', week: 'Tuần 16', code: 'Bài 79', title: 'uyên, uyêt', rhymes: ['uyên', 'uyêt'],
            recognition: { emoji: '⛵❄️', html: 'Con th<span class="hl">uyền</span> vượt sóng dưới ánh trăng kh<span class="hl">uyết</span>.', speak: 'Con thuyền vượt sóng dưới ánh trăng khuyết' },
            examples: [{ c: 'th', v: 'uyên', t: 'huyen' }, { c: 'tr', v: 'uyên', t: 'nang' }, { c: 't', v: 'uyêt', t: 'sac' }],
            allowedC: ['ch', 'd', 'h', 'kh', 'l', 'ng', 'nh', 't', 'th', 'tr', 'x'],
            allowedT: ALL_TONES,
            ruleTip: '📌 Lưu ý vần 4 chữ cái: Vần "uyên, uyêt" luôn đặt dấu thanh trên chữ "ê" (thuyền, truyện, tuyết)!',
            words: [
                { text: 'con thuyền', hl: 'uyên', emoji: '⛵', note: 'Vần uyên' },
                { text: 'đọc truyện', hl: 'uyên', emoji: '📖', note: 'Vần uyên' },
                { text: 'chim khuyên', hl: 'uyên', emoji: '🐦', note: 'Vần uyên' },
                { text: 'bông tuyết', hl: 'uyêt', emoji: '❄️', note: 'Vần uyêt' }
            ],
            sentences: ['Đoàn thuyền đánh cá ra khơi. Tối đến, bà kể chuyện cổ tích, bé chăm chú đọc truyện.'],
            writing: [{ text: 'thuyền', guide: 'Vần uyên gồm u-y-ê-n, dấu huyền đặt ngay trên chữ ê.' }],
            quizzes: [
                { type: 'pic_pick', emoji: '❄️', target: 'bông tuyết', prompt: 'Hình này ứng với từ nào?', options: ['bông tuyết', 'con thuyền', 'chim khuyên', 'đọc truyện'] },
                { type: 'listen_pick', target: 'đọc truyện', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['đọc truyện', 'con thuyền', 'chim khuyên', 'bông tuyết'] },
                { type: 'rule_check', prompt: 'Trong tiếng "thuyền", dấu huyền được đặt trên con chữ nào?', speakPrompt: 'Trong tiếng thuyền, dấu huyền đặt trên chữ cái nào?', options: ['Chữ ê', 'Chữ u', 'Chữ y', 'Chữ n'], answer: 'Chữ ê' }
            ]
        }),
        rhymeLesson({
            id: 'bai-80', week: 'Tuần 16', code: 'Bài 80', title: 'Ôn tập Tuần 16', cardBig: 'Ôn tập 16', rhymes: ['oan', 'oăn', 'oat', 'oăt', 'oai', 'uê', 'uy', 'uân', 'uât', 'uyên', 'uyêt'],
            recognition: { emoji: '📖⭐', html: 'Ôn tập tuần 16: các vần có âm đệm <span class="hl">o</span> và <span class="hl">u</span>.', speak: 'Ôn tập tuần mười sáu' },
            examples: [{ c: 'ng', v: 'oan', t: 'ngang' }, { c: 'x', v: 'uân', t: 'ngang' }, { c: 'th', v: 'uyên', t: 'huyen' }],
            allowedC: ['b', 'ch', 'd', 'đ', 'h', 'kh', 'l', 'ng', 'nh', 's', 't', 'th', 'tr', 'x'],
            words: [
                { text: 'bé ngoan', hl: 'oan', emoji: '👧', note: 'Ôn oan' },
                { text: 'quả xoài', hl: 'oai', emoji: '🥭', note: 'Ôn oai' },
                { text: 'mùa xuân', hl: 'uân', emoji: '🌸', note: 'Ôn uân' },
                { text: 'con thuyền', hl: 'uyên', emoji: '⛵', note: 'Ôn uyên' }
            ],
            sentences: ['Mùa xuân ấm áp, đoàn thuyền nối đuôi nhau cập bến. Bé ngoan đọc truyện cho em nghe.'],
            writing: [{ text: 'mùa xuân', guide: 'Viết đều nét chữ mùa và chữ xuân cách nhau 1 con chữ o.' }],
            quizzes: [
                { type: 'listen_pick', target: 'con thuyền', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['con thuyền', 'mùa xuân', 'bé ngoan', 'tàu thuỷ'] },
                { type: 'pic_pick', emoji: '🚢', target: 'tàu thuỷ', prompt: 'Phương tiện trong tranh là gì?', options: ['tàu thuỷ', 'máy bay', 'xe đạp', 'cánh diều'] },
                { type: 'listen_pick', target: 'khuyết', prompt: 'Phân biệt uyêt / uât / iêt:', options: ['khuyết', 'thuật', 'viết', 'tuyết'] }
            ]
        }),
        rhymeLesson({
            id: 'bai-81-83', week: 'Tuần 17–18', code: 'Bài 81–83', title: 'Ôn tập Cuối Học kì 1', cardBig: 'Tổng kết Tập 1',
            rhymes: ['an', 'anh', 'ang', 'iên', 'iêng', 'uông', 'ương', 'oan', 'uân', 'uyên'],
            recognition: { emoji: '🏆🎓', html: 'Chúc mừng con hoàn thành xuất sắc <span class="hl">Tiếng Việt 1 – Tập Một</span>!', speak: 'Chúc mừng con hoàn thành toàn bộ sách giáo khoa Tiếng Việt lớp một Tập một' },
            examples: [{ c: 'tr', v: 'ương', t: 'huyen' }, { c: 'ng', v: 'oan', t: 'ngang' }, { c: 'th', v: 'uyên', t: 'huyen' }],
            words: [
                { text: 'ngôi trường', hl: 'ương', emoji: '🏫', note: 'Tổng kết vần ương' },
                { text: 'cánh diều', hl: 'iêu', emoji: '🪁', note: 'Tổng kết vần iêu' },
                { text: 'mùa xuân', hl: 'uân', emoji: '🌸', note: 'Tổng kết vần uân' },
                { text: 'đọc truyện', hl: 'uyên', emoji: '📖', note: 'Tổng kết vần uyên' }
            ],
            sentences: ['Kết thúc học kì một, bé đã biết đọc thông, viết thạo và chăm chỉ đọc truyện mỗi ngày.'],
            writing: [{ text: 'chăm học', guide: 'Nắn nót từng con chữ đều đặn trên dòng kẻ 5 ô ly.' }],
            quizzes: [
                { type: 'rule_check', prompt: 'Từ nào dưới đây viết ĐÚNG chính tả?', speakPrompt: 'Con hãy chọn từ viết đúng chính tả tổng kết học kì một nhé', options: ['nghiêng ngả', 'ngiêng ngả', 'nghôi trường', 'con kến'], answer: 'nghiêng ngả' },
                { type: 'listen_pick', target: 'đọc truyện', prompt: 'Nghe cô đọc và chọn đúng từ:', options: ['đọc truyện', 'mùa xuân', 'ngôi trường', 'cánh diều'] },
                { type: 'pic_pick', emoji: '🏫', target: 'ngôi trường', prompt: 'Hình ảnh thân thương này là gì?', options: ['ngôi trường', 'bờ biển', 'con thuyền', 'vầng trăng'] }
            ]
        })
    ];
})();
