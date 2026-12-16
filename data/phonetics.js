// HỆ THỐNG NGỮ ÂM, 115+ NGUYÊN ÂM/VẦN & QUY TẮC CHÍNH TẢ TOÀN CẤP TIẾNG VIỆT LỚP 1
// Chuẩn SGK "Tiếng Việt 1 - Kết nối tri thức với cuộc sống" (Tập 1 & Tập 2)

(function () {
    const CONSONANTS = {
        '':   { char: '',    sound: '',    ttsSound: '',    letterName: 'Không có âm đầu', heightLy: 0 },
        'b':  { char: 'b',   sound: 'bờ',  ttsSound: 'bờ',  letterName: 'âm bờ (chữ bờ)', heightLy: 5 },
        'c':  { char: 'c',   sound: 'cờ',  ttsSound: 'cờ',  letterName: 'âm cờ (chữ cờ)', heightLy: 2 },
        'd':  { char: 'd',   sound: 'dờ',  ttsSound: 'dờ',  letterName: 'âm dờ (chữ dờ)', heightLy: 4 },
        'đ':  { char: 'đ',   sound: 'đờ',  ttsSound: 'đờ',  letterName: 'âm đờ (chữ đờ)', heightLy: 4 },
        'k':  { char: 'k',   sound: 'cờ',  ttsSound: 'cờ',  letterName: 'âm cờ – chữ ca (đi với e, ê, i)', heightLy: 5 },
        'h':  { char: 'h',   sound: 'hờ',  ttsSound: 'hờ',  letterName: 'âm hờ (chữ hờ)', heightLy: 5 },
        'l':  { char: 'l',   sound: 'lờ',  ttsSound: 'lờ',  letterName: 'âm lờ (chữ lờ)', heightLy: 5 },
        'ch': { char: 'ch',  sound: 'chờ', ttsSound: 'chờ', letterName: 'âm chờ', heightLy: 5 },
        'kh': { char: 'kh',  sound: 'khờ', ttsSound: 'khờ', letterName: 'âm khờ', heightLy: 5 },
        'm':  { char: 'm',   sound: 'mờ',  ttsSound: 'mờ',  letterName: 'âm mờ', heightLy: 2 },
        'n':  { char: 'n',   sound: 'nờ',  ttsSound: 'nờ',  letterName: 'âm nờ', heightLy: 2 },
        'g':  { char: 'g',   sound: 'gờ',  ttsSound: 'gờ',  letterName: 'âm gờ – chữ gờ đơn', heightLy: 5 },
        'gi': { char: 'gi',  sound: 'gi',  ttsSound: 'di',  letterName: 'âm gi', heightLy: 5 },
        'gh': { char: 'gh',  sound: 'gờ',  ttsSound: 'gờ',  letterName: 'âm gờ – chữ gờ ghép (đi với e, ê, i)', heightLy: 5 },
        'nh': { char: 'nh',  sound: 'nhờ', ttsSound: 'nhờ', letterName: 'âm nhờ', heightLy: 5 },
        'ng': { char: 'ng',  sound: 'ngờ', ttsSound: 'ngờ', letterName: 'âm ngờ – chữ ngờ đơn', heightLy: 5 },
        'ngh':{ char: 'ngh', sound: 'ngờ', ttsSound: 'ngờ', letterName: 'âm ngờ – chữ ngờ ghép (đi với e, ê, i)', heightLy: 5 },
        'r':  { char: 'r',   sound: 'rờ',  ttsSound: 'rờ',  letterName: 'âm rờ', heightLy: 2.25 },
        's':  { char: 's',   sound: 'sờ',  ttsSound: 'sờ',  letterName: 'âm sờ', heightLy: 2.25 },
        't':  { char: 't',   sound: 'tờ',  ttsSound: 'tờ',  letterName: 'âm tờ', heightLy: 3 },
        'tr': { char: 'tr',  sound: 'trờ', ttsSound: 'trờ', letterName: 'âm trờ', heightLy: 5 },
        'th': { char: 'th',  sound: 'thờ', ttsSound: 'thờ', letterName: 'âm thờ', heightLy: 5 },
        'p':  { char: 'p',   sound: 'pờ',  ttsSound: 'pờ',  letterName: 'âm pờ', heightLy: 4 },
        'ph': { char: 'ph',  sound: 'phờ', ttsSound: 'phờ', letterName: 'âm phờ', heightLy: 5 },
        'qu': { char: 'qu',  sound: 'quờ', ttsSound: 'quờ', letterName: 'âm quờ', heightLy: 4 },
        'v':  { char: 'v',   sound: 'vờ',  ttsSound: 'vờ',  letterName: 'âm vờ', heightLy: 2 },
        'x':  { char: 'x',   sound: 'xờ',  ttsSound: 'xờ',  letterName: 'âm xờ', heightLy: 2 }
    };

    const TONES = {
        'ngang': { id: 'ngang', mark: '',       symbol: '—', name: 'Thanh ngang (không dấu)', shortName: 'Không dấu', spell: '' },
        'huyen': { id: 'huyen', mark: '\u0300', symbol: 'ˋ', name: 'Dấu huyền', shortName: 'Huyền ( ˋ )', spell: 'huyền' },
        'sac':   { id: 'sac',   mark: '\u0301', symbol: 'ˊ', name: 'Dấu sắc',   shortName: 'Sắc ( ˊ )',   spell: 'sắc' },
        'hoi':   { id: 'hoi',   mark: '\u0309', symbol: 'ˀ', name: 'Dấu hỏi',   shortName: 'Hỏi ( ? )',   spell: 'hỏi' },
        'nang':  { id: 'nang',  mark: '\u0323', symbol: '•', name: 'Dấu nặng',  shortName: 'Nặng ( . )',  spell: 'nặng' },
        'nga':   { id: 'nga',   mark: '\u0303', symbol: '˜', name: 'Dấu ngã',   shortName: 'Ngã ( ~ )',   spell: 'ngã' }
    };

    // Hàm tạo định nghĩa Vần nhanh, chuẩn quy tắc âm vị và chống đọc nhầm tiếng Anh cho TTS
    const VOWELS = {};

    function addSingleVowel(char, ttsSound, letterName, heightLy = 2) {
        VOWELS[char] = {
            char,
            sound: char === 'y' ? 'i' : char,
            ttsSound,
            letterName,
            toneIdx: 0,
            isRhyme: false,
            checkedFinal: false,
            heightLy
        };
    }

    addSingleVowel('a', 'a', 'âm a');
    addSingleVowel('ă', 'á', 'âm á (chữ ă)');
    addSingleVowel('â', 'ớ', 'âm ớ (chữ â)');
    addSingleVowel('e', 'e', 'âm e');
    addSingleVowel('ê', 'ê', 'âm ê');
    addSingleVowel('o', 'o', 'âm o');
    addSingleVowel('ô', 'ô', 'âm ô');
    addSingleVowel('ơ', 'ơ', 'âm ơ');
    addSingleVowel('i', 'i', 'âm i (i ngắn)');
    addSingleVowel('u', 'u', 'âm u');
    addSingleVowel('ư', 'ư', 'âm ư');
    addSingleVowel('y', 'i', 'âm i – chữ i dài', 5);

    // Helper đặt dấu sắc lên vần tắc (c, ch, p, t) để TTS luôn phát âm chuẩn tiếng Việt (vd: 'up' -> 'úp', 'it' -> 'ít', 'ach' -> 'ách')
    function applySacToRhyme(rhyme, toneIdx) {
        return (rhyme.slice(0, toneIdx + 1) + '\u0301' + rhyme.slice(toneIdx + 1)).normalize('NFC');
    }

    /**
     * Đăng ký một Vần chuẩn SGK Kết nối tri thức
     * @param {string} char Chuỗi vần (vd: 'an', 'iêng', 'oat', 'uyên')
     * @param {number} toneIdx Vị trí ký tự nguyên âm chính nhận dấu thanh (0-based)
     * @param {string[]} parts Các bước đánh vần cấu tạo vần (vd: ['a', 'nờ', 'an'] hoặc ['iê', 'ngờ', 'iêng'])
     */
    function addRhyme(char, toneIdx, parts) {
        const checkedFinal = /(c|ch|p|t)$/.test(char);
        const spokenRhyme = checkedFinal ? applySacToRhyme(char, toneIdx) : char;
        const safeParts = parts.slice();
        // Đảm bảo nhịp cuối của cấu tạo vần phát âm thuần Việt (không đọc 'up', 'it', 'ip', 'at' theo tiếng Anh)
        safeParts[safeParts.length - 1] = spokenRhyme;

        VOWELS[char] = {
            char,
            sound: char,
            ttsSound: spokenRhyme,
            letterName: `vần ${spokenRhyme}`,
            spellParts: safeParts,
            toneIdx,
            isRhyme: true,
            checkedFinal,
            heightLy: char.includes('g') || char.includes('y') ? 5 : (char.includes('p') ? 4 : (char.includes('t') ? 3 : 2))
        };
    }

    // 1. Nhóm nguyên âm đôi mở (Bài 23, 24)
    addRhyme('ia', 0, ['i', 'a', 'ia']);
    addRhyme('ua', 0, ['u', 'a', 'ua']);
    addRhyme('ưa', 0, ['ư', 'a', 'ưa']);

    // 2. Nhóm âm cuối -n (Bài 31, 32, 33)
    addRhyme('an', 0, ['a', 'nờ', 'an']);
    addRhyme('ăn', 0, ['á', 'nờ', 'ăn']);
    addRhyme('ân', 0, ['ớ', 'nờ', 'ân']);
    addRhyme('on', 0, ['o', 'nờ', 'on']);
    addRhyme('ôn', 0, ['ô', 'nờ', 'ôn']);
    addRhyme('ơn', 0, ['ơ', 'nờ', 'ơn']);
    addRhyme('en', 0, ['e', 'nờ', 'en']);
    addRhyme('ên', 0, ['ê', 'nờ', 'ên']);
    addRhyme('in', 0, ['i', 'nờ', 'in']);
    addRhyme('un', 0, ['u', 'nờ', 'un']);

    // 3. Nhóm âm cuối -m (Bài 34, 36, 37)
    addRhyme('am', 0, ['a', 'mờ', 'am']);
    addRhyme('ăm', 0, ['á', 'mờ', 'ăm']);
    addRhyme('âm', 0, ['ớ', 'mờ', 'âm']);
    addRhyme('om', 0, ['o', 'mờ', 'om']);
    addRhyme('ôm', 0, ['ô', 'mờ', 'ôm']);
    addRhyme('ơm', 0, ['ơ', 'mờ', 'ơm']);
    addRhyme('em', 0, ['e', 'mờ', 'em']);
    addRhyme('êm', 0, ['ê', 'mờ', 'êm']);
    addRhyme('im', 0, ['i', 'mờ', 'im']);
    addRhyme('um', 0, ['u', 'mờ', 'um']);

    // 4. Nhóm bán âm cuối -i / -y (Bài 38, 39, 41)
    addRhyme('ai', 0, ['a', 'i', 'ai']);
    addRhyme('ay', 0, ['á', 'i', 'ay']);
    addRhyme('ây', 0, ['ớ', 'i', 'ây']);
    addRhyme('oi', 0, ['o', 'i', 'oi']);
    addRhyme('ôi', 0, ['ô', 'i', 'ôi']);
    addRhyme('ơi', 0, ['ơ', 'i', 'ơi']);
    addRhyme('ui', 0, ['u', 'i', 'ui']);
    addRhyme('ưi', 0, ['ư', 'i', 'ưi']);

    // 5. Nhóm bán âm cuối -o / -u (Bài 42, 43, 44)
    addRhyme('ao', 0, ['a', 'o', 'ao']);
    addRhyme('eo', 0, ['e', 'o', 'eo']);
    addRhyme('au', 0, ['á', 'u', 'au']);
    addRhyme('âu', 0, ['ớ', 'u', 'âu']);
    addRhyme('êu', 0, ['ê', 'u', 'êu']);
    addRhyme('iu', 0, ['i', 'u', 'iu']);
    addRhyme('ưu', 0, ['ư', 'u', 'ưu']);

    // 6. Nhóm âm cuối -c (Bài 46, 47)
    addRhyme('ac', 0, ['a', 'cờ', 'ác']);
    addRhyme('ăc', 0, ['á', 'cờ', 'ắc']);
    addRhyme('âc', 0, ['ớ', 'cờ', 'ấc']);
    addRhyme('oc', 0, ['o', 'cờ', 'óc']);
    addRhyme('ôc', 0, ['ô', 'cờ', 'ốc']);
    addRhyme('uc', 0, ['u', 'cờ', 'úc']);
    addRhyme('ưc', 0, ['ư', 'cờ', 'ức']);

    // 7. Nhóm âm cuối -t (Bài 48, 49, 51, 52)
    addRhyme('at', 0, ['a', 'tờ', 'át']);
    addRhyme('ăt', 0, ['á', 'tờ', 'ắt']);
    addRhyme('ât', 0, ['ớ', 'tờ', 'ất']);
    addRhyme('ot', 0, ['o', 'tờ', 'ót']);
    addRhyme('ôt', 0, ['ô', 'tờ', 'ốt']);
    addRhyme('ơt', 0, ['ơ', 'tờ', 'ớt']);
    addRhyme('et', 0, ['e', 'tờ', 'ét']);
    addRhyme('êt', 0, ['ê', 'tờ', 'ết']);
    addRhyme('it', 0, ['i', 'tờ', 'ít']);
    addRhyme('ut', 0, ['u', 'tờ', 'út']);
    addRhyme('ưt', 0, ['ư', 'tờ', 'ứt']);

    // 8. Nhóm âm cuối -p (Bài 53, 54, 56)
    addRhyme('ap', 0, ['a', 'pờ', 'áp']);
    addRhyme('ăp', 0, ['á', 'pờ', 'ắp']);
    addRhyme('âp', 0, ['ớ', 'pờ', 'ấp']);
    addRhyme('op', 0, ['o', 'pờ', 'óp']);
    addRhyme('ôp', 0, ['ô', 'pờ', 'ốp']);
    addRhyme('ơp', 0, ['ơ', 'pờ', 'ớp']);
    addRhyme('ep', 0, ['e', 'pờ', 'ép']);
    addRhyme('êp', 0, ['ê', 'pờ', 'ếp']);
    addRhyme('ip', 0, ['i', 'pờ', 'íp']);
    addRhyme('up', 0, ['u', 'pờ', 'úp']);

    // 9. Nhóm âm cuối -nh, -ch, -ng (Bài 57, 58, 59, 61)
    addRhyme('anh', 0, ['a', 'nhờ', 'anh']);
    addRhyme('ênh', 0, ['ê', 'nhờ', 'ênh']);
    addRhyme('inh', 0, ['i', 'nhờ', 'inh']);
    addRhyme('ach', 0, ['a', 'chờ', 'ách']);
    addRhyme('êch', 0, ['ê', 'chờ', 'ếch']);
    addRhyme('ich', 0, ['i', 'chờ', 'ích']);
    addRhyme('ang', 0, ['a', 'ngờ', 'ang']);
    addRhyme('ăng', 0, ['á', 'ngờ', 'ăng']);
    addRhyme('âng', 0, ['ớ', 'ngờ', 'âng']);
    addRhyme('ong', 0, ['o', 'ngờ', 'ong']);
    addRhyme('ông', 0, ['ô', 'ngờ', 'ông']);
    addRhyme('ung', 0, ['u', 'ngờ', 'ung']);
    addRhyme('ưng', 0, ['ư', 'ngờ', 'ưng']);
    addRhyme('oong', 1, ['o', 'ong', 'oong']);

    // 10. Nhóm nguyên âm đôi iê / yê (Bài 62, 63, 64) - Dấu đặt trên ê (toneIdx = 1)
    addRhyme('iêc', 1, ['i ê', 'cờ', 'iếc']);
    addRhyme('iên', 1, ['i ê', 'nờ', 'iên']);
    addRhyme('iêp', 1, ['i ê', 'pờ', 'iếp']);
    addRhyme('iêng', 1, ['i ê', 'ngờ', 'iêng']);
    addRhyme('iêm', 1, ['i ê', 'mờ', 'iêm']);
    addRhyme('yên', 1, ['i ê', 'nờ', 'yên']);
    addRhyme('iêt', 1, ['i ê', 'tờ', 'iết']);
    addRhyme('iêu', 1, ['i ê', 'u', 'iêu']);
    addRhyme('yêu', 1, ['i ê', 'u', 'yêu']);
    addRhyme('yêt', 1, ['i ê', 'tờ', 'yết']);

    // 11. Nhóm nguyên âm đôi uô (Bài 66, 67, 68) - Dấu đặt trên ô (toneIdx = 1)
    addRhyme('uôi', 1, ['u ô', 'i', 'uôi']);
    addRhyme('uôm', 1, ['u ô', 'mờ', 'uôm']);
    addRhyme('uôc', 1, ['u ô', 'cờ', 'uốc']);
    addRhyme('uôt', 1, ['u ô', 'tờ', 'uốt']);
    addRhyme('uôn', 1, ['u ô', 'nờ', 'uôn']);
    addRhyme('uông', 1, ['u ô', 'ngờ', 'uông']);

    // 12. Nhóm nguyên âm đôi ươ (Bài 69, 71, 72, 73) - Dấu đặt trên ơ (toneIdx = 1)
    addRhyme('ươi', 1, ['ư ơ', 'i', 'ươi']);
    addRhyme('ươu', 1, ['ư ơ', 'u', 'ươu']);
    addRhyme('ươc', 1, ['ư ơ', 'cờ', 'ước']);
    addRhyme('ươt', 1, ['ư ơ', 'tờ', 'ướt']);
    addRhyme('ươm', 1, ['ư ơ', 'mờ', 'ươm']);
    addRhyme('ươp', 1, ['ư ơ', 'pờ', 'ướp']);
    addRhyme('ươn', 1, ['ư ơ', 'nờ', 'ươn']);
    addRhyme('ương', 1, ['ư ơ', 'ngờ', 'ương']);

    // 13. Nhóm âm đệm o- / u- trong Tập 1 (Bài 74, 76, 77, 78, 79) - Chuẩn đặt dấu âm chính NXB Giáo dục
    addRhyme('oa', 1, ['o', 'a', 'oa']);
    addRhyme('oe', 1, ['o', 'e', 'oe']);
    addRhyme('oan', 1, ['o', 'an', 'oan']);
    addRhyme('oăn', 1, ['o', 'ăn', 'oăn']);
    addRhyme('oat', 1, ['o', 'át', 'oát']);
    addRhyme('oăt', 1, ['o', 'ắt', 'oắt']);
    addRhyme('oai', 1, ['o', 'ai', 'oai']);
    addRhyme('uê', 1, ['u', 'ê', 'uê']);
    addRhyme('uy', 1, ['u', 'i', 'uy']);
    addRhyme('uân', 1, ['u', 'ân', 'uân']);
    addRhyme('uât', 1, ['u', 'ất', 'uất']);
    addRhyme('uyên', 2, ['u', 'yên', 'uyên']);
    addRhyme('uyêt', 2, ['u', 'yết', 'uyết']);

    // 14. Nhóm vần mở rộng trong Tập 2 (oang, oăng, oac, oanh, oach, oay, oeo, uơ, uya, uynh, uych, uyu)
    addRhyme('oang', 1, ['o', 'ang', 'oang']);
    addRhyme('oăng', 1, ['o', 'ăng', 'oăng']);
    addRhyme('oac', 1, ['o', 'ác', 'oác']);
    addRhyme('oanh', 1, ['o', 'anh', 'oanh']);
    addRhyme('oach', 1, ['o', 'ách', 'oách']);
    addRhyme('oay', 1, ['o', 'ay', 'oay']);
    addRhyme('oeo', 1, ['o', 'eo', 'oeo']);
    addRhyme('uơ', 1, ['u', 'ơ', 'uơ']);
    addRhyme('uya', 1, ['u', 'ia', 'uya']);
    addRhyme('uynh', 1, ['u', 'inh', 'uynh']);
    addRhyme('uych', 1, ['u', 'ích', 'uých']);
    addRhyme('uyu', 1, ['u', 'iu', 'uyu']);

    window.TV1_PHONETICS = {
        CONSONANTS,
        VOWELS,
        TONES
    };

    /**
     * Kiểm tra Quy tắc Chính tả & Quy tắc Thanh điệu Tiếng Việt Lớp 1
     */
    window.checkSpellingRule = function (cChar, vChar, toneId) {
        const vObj = VOWELS[vChar];
        if (!vObj) return null;

        // 1. Nguyên âm/vần bắt đầu bằng e, ê, i (e, ê, i, ia, en, ên, in, iên, iêng, inh, ich, eo, êu, iu...)
        const isFront = /^[eêi]/.test(vChar);

        if (cChar === 'c' && isFront) {
            return {
                fixC: 'k',
                title: 'Quy tắc C và K',
                message: `Chữ "c" không đứng trước "${vChar}". Trước các âm/vần bắt đầu bằng e, ê, i con phải dùng chữ "k" nhé!`
            };
        }
        if (cChar === 'k' && !isFront && !/^y/.test(vChar)) {
            return {
                fixC: 'c',
                title: 'Quy tắc C và K',
                message: `Chữ "k" chỉ đi với e, ê, i thôi! Đứng trước "${vChar}" con dùng chữ "c" nhé!`
            };
        }
        if (cChar === 'g' && isFront) {
            return {
                fixC: 'gh',
                title: 'Quy tắc G đơn và GH ghép',
                message: `Trước "${vChar}" (bắt đầu bằng e, ê, i), con phải viết chữ "gh" (gờ ghép) nhé!`
            };
        }
        if (cChar === 'gh' && !isFront) {
            return {
                fixC: 'g',
                title: 'Quy tắc G đơn và GH ghép',
                message: `Chữ "gh" (gờ ghép) chỉ đi với e, ê, i thôi! Trước "${vChar}" con viết "g" đơn nhé!`
            };
        }
        if (cChar === 'ng' && isFront) {
            return {
                fixC: 'ngh',
                title: 'Quy tắc NG đơn và NGH ghép',
                message: `Trước "${vChar}" (bắt đầu bằng e, ê, i), con phải viết chữ "ngh" (ngờ ghép) nhé!`
            };
        }
        if (cChar === 'ngh' && !isFront) {
            return {
                fixC: 'ng',
                title: 'Quy tắc NG đơn và NGH ghép',
                message: `Chữ "ngh" chỉ đi với e, ê, i thôi! Trước "${vChar}" con viết "ng" đơn nhé!`
            };
        }

        // 2. Quy tắc vần yên, yêu, yêt (đứng độc lập không âm đầu hoặc đi sau qu: quyên, quyết)
        if ((vChar === 'yên' || vChar === 'yêu' || vChar === 'yêt') && cChar !== '' && cChar !== 'qu') {
            return {
                fixC: '',
                title: `Quy tắc viết vần "${vChar}"`,
                message: `Vần "${vChar}" dùng chữ y dài khi đứng một mình (hoặc sau qu). Khi ghép với âm đầu "${cChar}", người ta viết bằng i ngắn (iên/iêu/iêt)!`
            };
        }
        if (vChar === 'y' && cChar !== '' && !['k', 'qu', 'l', 'm', 't', 'th', 'h', 'v'].includes(cChar)) {
            return {
                fixC: '',
                title: 'Quy tắc dùng chữ Y dài',
                message: 'Trong bài Lớp 1, chữ "y" thường đứng một mình (y tá, y sĩ) hoặc sau qu (quý). Cô chuyển về không có âm đầu nhé!'
            };
        }

        // 3. Quy tắc âm đầu 'qu' (đã chứa âm đệm u nên không ghép với vần bắt đầu bằng o, ô, u, ư hay ia)
        if (cChar === 'qu' && (/^[oôuư]/.test(vChar) || vChar === 'ia')) {
            return {
                fixC: 'c',
                title: 'Quy tắc âm QU',
                message: `Âm "qu" đã có chữ "u" rồi nên không ghép với "${vChar}" (ví dụ viết "quan", "quê", "quyên" chứ không viết "quoan", "quuyên").`
            };
        }

        // 4. Quy tắc âm 'gi' không ghép với 'ia' (viết 'gia' = gi + a)
        if (cChar === 'gi' && vChar === 'ia') {
            return {
                fixC: 'm',
                title: 'Quy tắc âm GI',
                message: 'Âm "gi" đã có chữ "i" nên ghép thẳng với "a" thành "gia", không ghép với vần "ia" nhé!'
            };
        }

        // 5. Quy tắc Thanh điệu của Vần khép âm cuối c, ch, p, t (CHỈ đi với dấu sắc hoặc dấu nặng!)
        if (toneId && vObj.checkedFinal && toneId !== 'sac' && toneId !== 'nang') {
            return {
                fixTone: 'sac',
                title: 'Quy tắc dấu thanh với vần c, ch, p, t',
                message: `Vần "${vChar}" kết thúc bằng c/ch/p/t nên trong Tiếng Việt CHỈ ghép được với Dấu sắc ( ˊ ) hoặc Dấu nặng ( . ) thôi con nhé!`
            };
        }

        return null;
    };

    /**
     * Ghép Âm đầu + Vần + Thanh chuẩn quy tắc chính tả Tiếng Việt (NFC)
     */
    window.combineSyllable = function (cChar, vChar, toneId) {
        const vObj = VOWELS[vChar];
        const tObj = TONES[toneId] || TONES.ngang;
        if (!vObj) return '';

        const v = vObj.char;
        const mark = tObj.mark;

        // Xử lý đặc biệt 'gi' + vần bắt đầu bằng 'i' (gi + i -> gì, gi + in -> gìn, gi + iêng -> giếng)
        if (cChar === 'gi' && v.startsWith('i') && v !== 'ia') {
            const idx = Math.min(vObj.toneIdx || 0, v.length - 1);
            if (idx === 0) {
                return ('gi' + mark + v.slice(1)).normalize('NFC');
            }
            const vToned = (v.slice(0, idx + 1) + mark + v.slice(idx + 1)).normalize('NFC');
            return ('gi' + vToned.slice(1)).normalize('NFC');
        }

        const idx = Math.min(vObj.toneIdx || 0, v.length - 1);
        const vToned = (v.slice(0, idx + 1) + mark + v.slice(idx + 1)).normalize('NFC');
        return (cChar + vToned).normalize('NFC');
    };

    // Bảng tra ngược cực nhanh O(1) cho mọi tiếng Tiếng Việt để chạm vào bất kỳ chữ nào trong câu cũng đánh vần tức thì!
    let _reverseCache = null;

    function ensureReverseCache() {
        if (_reverseCache) return _reverseCache;
        _reverseCache = new Map();
        const cKeys = Object.keys(CONSONANTS);
        // Ưu tiên nguyên âm đơn/ngắn trước để 'giá' khớp 'gi + a' chứ không khớp nhầm
        const vKeys = Object.keys(VOWELS).sort((a, b) => a.length - b.length);
        const tKeys = Object.keys(TONES);

        for (const c of cKeys) {
            for (const v of vKeys) {
                for (const t of tKeys) {
                    if (window.checkSpellingRule(c, v, t)) continue;
                    const syl = window.combineSyllable(c, v, t);
                    if (syl && !_reverseCache.has(syl)) {
                        _reverseCache.set(syl, { c, v, t, word: syl });
                    }
                }
            }
        }
        // Chấp nhận cả cách bỏ dấu kiểu cũ (hòa/hoà, xòe/xoè, khỏe/khoẻ, thủy/thuỷ, quý/quí) khi phân tách câu văn bản Tập 2
        const altPairs = [
            ['oà', 'òa'], ['oá', 'óa'], ['oả', 'ỏa'], ['oã', 'õa'], ['oạ', 'ọa'],
            ['oè', 'òe'], ['oé', 'óe'], ['oẻ', 'ỏe'], ['oẽ', 'õe'], ['oẹ', 'ọe'],
            ['uỳ', 'ùy'], ['uý', 'úy'], ['uỷ', 'ủy'], ['uỹ', 'ũy'], ['uỵ', 'ụy']
        ];
        for (const [std, alt] of altPairs) {
            for (const [syl, val] of Array.from(_reverseCache.entries())) {
                if (syl.includes(std)) {
                    const altSyl = syl.replace(std, alt).normalize('NFC');
                    if (!_reverseCache.has(altSyl)) _reverseCache.set(altSyl, val);
                }
            }
        }
        return _reverseCache;
    }

    window.decomposeWordForSpelling = function (rawWord) {
        const clean = (rawWord || '').replace(/[.,!?;:"'()“”–—\-…]/g, '').trim().toLowerCase().normalize('NFC');
        if (!clean) return null;
        return ensureReverseCache().get(clean) || null;
    };
})();
