// Công cụ trích xuất toàn bộ các câu/từ/nhịp đánh vần của ứng dụng ra danh sách JSON
// để bộ sinh giọng đọc Cô giáo miền Bắc (vi-VN-HoaiMyNeural) tạo file MP3 Offline chuẩn 100%.

const fs = require('fs');
const vm = require('vm');
const path = require('path');
const crypto = require('crypto');

const root = path.resolve(__dirname, '..');

const sandbox = { window: {} };
sandbox.window.window = sandbox.window;
vm.createContext(sandbox);

for (const f of [
    'data/phonetics.js',
    'data/lessons_tap1_am.js',
    'data/lessons_tap1_van.js',
    'data/lessons_tap2.js',
    'data/curriculum.js',
    'data/orthography_drills.js'
]) {
    vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), sandbox);
}

const D = sandbox.window.TV1_DATA;
const DRILLS = sandbox.window.TV1_ORTHO_DRILLS;

function normalizeSingleVi(text) {
    const clean = (text || '').trim();
    if (!clean) return '';
    const lower = clean.toLowerCase();

    const singleVowelMap = { a: 'âm a', e: 'âm e', i: 'âm i', o: 'âm o', u: 'âm u', y: 'âm i' };
    if (singleVowelMap[lower]) return singleVowelMap[lower];

    const consonantMap = {
        b: 'âm bờ', c: 'âm cờ', d: 'âm dờ', đ: 'âm đờ',
        g: 'âm gờ', gh: 'âm gờ ghép', gi: 'âm di', di: 'âm di',
        h: 'âm hờ', k: 'âm ca', kh: 'âm khờ', l: 'âm lờ',
        m: 'âm mờ', n: 'âm nờ', ng: 'âm ngờ', ngh: 'âm ngờ ghép',
        nh: 'âm nhờ', p: 'âm pờ', ph: 'âm phờ', q: 'âm quờ',
        qu: 'âm quờ', r: 'âm rờ', s: 'âm sờ', t: 'âm tờ',
        th: 'âm thờ', tr: 'âm trờ', v: 'âm vờ', x: 'âm xờ'
    };
    if (consonantMap[lower]) return consonantMap[lower];

    if (D.VOWELS[lower] && D.VOWELS[lower].isRhyme) {
        return `vần ${D.VOWELS[lower].ttsSound}`;
    }
    return clean;
}

function prepareCadencePhrase(beatTexts) {
    if (beatTexts.length === 1) return normalizeSingleVi(beatTexts[0]);
    const spoken = beatTexts.map(t => (t || '').trim());
    const joined = spoken.join(', ');
    const hasViDiacritic = /[àáảãạăằắẳẵặâầấẩẫậđèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵ]/i.test(joined);
    if (!hasViDiacritic) {
        const lastIdx = spoken.length - 1;
        const lastLower = spoken[lastIdx].toLowerCase();
        if (D.VOWELS[lastLower] && D.VOWELS[lastLower].isRhyme) {
            spoken[lastIdx] = `vần ${D.VOWELS[lastLower].ttsSound}`;
        } else {
            spoken[0] = normalizeSingleVi(spoken[0]);
        }
    }
    return spoken.join(', ');
}

function buildSpellingBeats(cChar, vChar, toneId) {
    const cObj = D.CONSONANTS[cChar] || D.CONSONANTS[''];
    const vObj = D.VOWELS[vChar];
    const tObj = D.TONES[toneId] || D.TONES.ngang;
    if (!vObj) return [];

    const baseSyllable = sandbox.window.combineSyllable(cChar, vChar, 'ngang');
    const fullSyllable = sandbox.window.combineSyllable(cChar, vChar, toneId);
    const beats = [];

    if (!cChar) {
        if (toneId === 'ngang') {
            beats.push(vObj.ttsSound);
        } else {
            beats.push(vObj.ttsSound, tObj.spell, fullSyllable);
        }
        return beats;
    }

    if (vObj.checkedFinal) {
        beats.push(cObj.ttsSound, vObj.ttsSound);
        if (tObj.spell) beats.push(tObj.spell);
        beats.push(fullSyllable);
        return beats;
    }

    beats.push(cObj.ttsSound, vObj.ttsSound);
    if (toneId === 'ngang') {
        beats.push(fullSyllable);
    } else {
        beats.push(baseSyllable, tObj.spell, fullSyllable);
    }
    return beats;
}

function phraseForMultiWordSpelling(phraseText) {
    const syllables = phraseText.trim().split(/\s+/);
    const all = [];
    syllables.forEach(syl => {
        const dec = sandbox.window.decomposeWordForSpelling(syl);
        if (dec) {
            all.push(...buildSpellingBeats(dec.c, dec.v, dec.t));
        } else {
            all.push(syl);
        }
    });
    if (syllables.length > 1) all.push(phraseText.trim());
    return prepareCadencePhrase(all);
}

const phrases = new Set();
function addPhrase(txt) {
    const clean = (txt || '').trim();
    if (!clean) return;
    phrases.add(normalizeSingleVi(clean));
}

// 1. Toàn bộ âm đầu, vần, thanh điệu lẻ (dùng trên Bảng cài chữ)
Object.values(D.CONSONANTS).forEach(c => {
    if (c.ttsSound) addPhrase(c.ttsSound);
    if (c.letterName) addPhrase(c.letterName);
});
Object.values(D.VOWELS).forEach(v => {
    addPhrase(v.ttsSound);
    addPhrase(v.letterName);
    if (v.isRhyme && v.spellParts) {
        phrases.add(prepareCadencePhrase(v.spellParts));
    }
});
Object.values(D.TONES).forEach(t => {
    addPhrase(t.name);
    if (t.spell) addPhrase(t.spell);
});

// 2. Toàn bộ 92 bài học (Hoạt động 1, 2, 3, 4)
D.LESSONS.forEach(L => {
    L.newUnits.forEach(u => addPhrase(u.speak));
    if (L.recognition && L.recognition.speak) addPhrase(L.recognition.speak);

    // Tiếng mẫu ở Mô hình SGK (cả đánh vần lẫn đọc trơn)
    L.modelExamples.forEach(ex => {
        const beats = buildSpellingBeats(ex.c, ex.v, ex.t);
        phrases.add(prepareCadencePhrase(beats));
        addPhrase(sandbox.window.combineSyllable(ex.c, ex.v, ex.t));
    });

    // Từ ứng dụng (cả đánh vần lẫn đọc trơn)
    L.words.forEach(w => {
        addPhrase(w.text);
        if (!w.teacherReadOnly) {
            phrases.add(phraseForMultiWordSpelling(w.text));
        }
    });

    // Câu ứng dụng & từng tiếng chạm lẻ trong câu
    L.sentences.forEach(sent => {
        const full = L.sentences.join(' ');
        addPhrase(full);
        sent.split(/\s+/).filter(Boolean).forEach(tok => {
            const dec = sandbox.window.decomposeWordForSpelling(tok);
            if (dec) {
                const beats = buildSpellingBeats(dec.c, dec.v, dec.t);
                phrases.add(prepareCadencePhrase(beats));
            } else {
                addPhrase(tok);
            }
        });
    });

    // Mẫu viết bảng con
    (L.writingSamples || []).forEach(ws => addPhrase(ws.text));

    // Câu hỏi & khen thưởng Bài tập cuối tiết
    (L.quizzes || []).forEach(q => {
        if (q.type === 'listen_pick') {
            addPhrase(q.target);
            addPhrase(`Đúng rồi, ${q.target}`);
        } else if (q.type === 'pic_pick') {
            addPhrase(q.prompt);
            addPhrase(`Đúng rồi, ${q.target}`);
        } else {
            addPhrase(q.speakPrompt || q.prompt);
            if (q.answer) {
                const cleanAns = q.answer.replace(/^[^\p{L}\p{N}]+/u, '').trim();
                addPhrase(`Đúng rồi, ${normalizeSingleVi(cleanAns)}`);
            }
        }
        if (q.type === 'find_sound') {
            const right = q.options.find(o => o.correct);
            if (right) {
                const cleanLbl = right.label.replace(/^[^\p{L}\p{N}]+/u, '').trim();
                addPhrase(`Đúng rồi, ${normalizeSingleVi(cleanLbl)}`);
            }
        }
    });
});

// 3. Chuyên đề Luyện chính tả miền Bắc
DRILLS.forEach(dr => {
    dr.questions.forEach(q => {
        addPhrase(q.word);
        addPhrase(`Đúng rồi, ${q.word}`);
    });
});

// 4. Lời khen khi bé tập đọc vào Mic
[
    'Con đọc giỏi quá! Cô khen con!',
    'Con đọc rất rõ ràng và chính xác!',
    'Gần đúng rồi, con chú ý đọc lại các chữ màu cam nhé!',
    'Cô chưa nghe rõ, con bấm nút mic và đọc to lại nhé!'
].forEach(addPhrase);

// Tạo map hash ngắn 10 ký tự -> tên file MP3
const items = [];
for (const text of Array.from(phrases).sort()) {
    const id = crypto.createHash('sha1').update(text, 'utf8').digest('hex').slice(0, 12);
    items.push({ id, text });
}

const outPath = path.join(root, 'tools', 'phrases_mien_bac.json');
fs.writeFileSync(outPath, JSON.stringify(items, null, 2), 'utf8');
console.log(`Extracted ${items.length} unique phrases -> ${outPath}`);
