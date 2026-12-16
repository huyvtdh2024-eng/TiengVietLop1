// LOGIC SƯ PHẠM TIẾNG VIỆT LỚP 1 - BỘ "KẾT NỐI TRI THỨC VỚI CUỘC SỐNG"
// Tiến trình 4 hoạt động chuẩn tiết dạy trên lớp: 1. Nhận biết -> 2. Ghép tiếng -> 3. Đọc từ & câu -> 4. Viết & Bài tập

(function () {
    const STORAGE_KEY = 'tv1_kntt_classroom_v2';
    const D = window.TV1_DATA;

    const state = {
        lessonIdx: 0,
        step: 1, // 1..4
        // Trạng thái Mô hình & Bảng cài ở Hoạt động 2
        selC: '',
        selV: 'a',
        selT: 'ngang',
        currentRule: null,
        // Trạng thái Bảng con 5 ô ly ở Hoạt động 4
        writingIdx: 0,
        // Trạng thái Bài tập cuối tiết ở Hoạt động 4
        quizIdx: 0,
        quizSolved: false,
        // Lưu tiến độ bài đã hoàn thành
        saved: {
            lastLessonId: 'bai-1',
            starredLessons: []
        }
    };

    // ==================== LƯU TRỮ TIẾN ĐỘ ====================
    function loadSaved() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const p = JSON.parse(raw);
                if (p.lastLessonId) state.saved.lastLessonId = p.lastLessonId;
                if (Array.isArray(p.starredLessons)) state.saved.starredLessons = p.starredLessons;
            }
        } catch (_) {}
        const idx = D.LESSONS.findIndex(l => l.id === state.saved.lastLessonId);
        state.lessonIdx = idx >= 0 ? idx : 0;
        updateStarHeader();
    }

    function saveState() {
        try {
            state.saved.lastLessonId = currentLesson().id;
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state.saved));
        } catch (_) {}
        updateStarHeader();
    }

    function updateStarHeader() {
        const el = document.getElementById('hdr-stars-count');
        if (el) el.textContent = `${state.saved.starredLessons.length}/${D.LESSONS.length}`;
    }

    function currentLesson() {
        return D.LESSONS[state.lessonIdx] || D.LESSONS[0];
    }

    // ==================== TIỆN ÍCH TÔ ĐỎ ÂM/VẦN MỚI CHUẨN SGK ====================
    function stripToneMarksOnly(str) {
        return str
            .normalize('NFD')
            .replace(/[\u0300\u0301\u0303\u0309\u0323]/g, '')
            .normalize('NFC');
    }

    function highlightTargetInWord(word, target) {
        if (!target) return word;
        const nfcWord = word.normalize('NFC');
        const baseWord = stripToneMarksOnly(nfcWord.toLowerCase());
        const baseTarget = stripToneMarksOnly(target.normalize('NFC').toLowerCase());
        if (!baseTarget) return nfcWord;

        let result = '';
        let i = 0;
        while (i < nfcWord.length) {
            if (baseWord.slice(i, i + baseTarget.length) === baseTarget) {
                result += `<span class="hl">${nfcWord.slice(i, i + baseTarget.length)}</span>`;
                i += baseTarget.length;
            } else {
                result += nfcWord[i];
                i++;
            }
        }
        return result;
    }

    // ==================== XÂY DỰNG NHỊP ĐÁNH VẦN CHUẨN CÔ GIÁO LỚP 1 ====================
    function buildSpellingBeats(cChar, vChar, toneId) {
        const cObj = D.CONSONANTS[cChar] || D.CONSONANTS[''];
        const vObj = D.VOWELS[vChar];
        const tObj = D.TONES[toneId] || D.TONES.ngang;
        if (!vObj) return [];

        const baseSyllable = window.combineSyllable(cChar, vChar, 'ngang');
        const fullSyllable = window.combineSyllable(cChar, vChar, toneId);
        const beats = [];

        // Trường hợp không có phụ âm đầu (ví dụ: a, ô, y, ớt, ếch)
        if (!cChar) {
            if (toneId === 'ngang') {
                beats.push({ label: fullSyllable, text: vObj.ttsSound, cell: 'cell-whole' });
            } else {
                beats.push({ label: vObj.char, text: vObj.ttsSound, cell: 'cell-rhyme' });
                beats.push({ label: tObj.spell, text: tObj.spell, cell: 'cell-rhyme' });
                beats.push({ label: fullSyllable, text: fullSyllable, cell: 'cell-whole' });
            }
            return beats;
        }

        // Trường hợp vần khép c, ch, p, t (chỉ có sắc/nặng, không có tiếng thanh ngang trung gian): sờ - ách - sắc - sách
        if (vObj.checkedFinal) {
            beats.push({ label: cChar, text: cObj.ttsSound, cell: 'cell-onset' });
            beats.push({ label: vChar, text: vObj.ttsSound, cell: 'cell-rhyme' });
            if (tObj.spell) {
                beats.push({ label: tObj.spell, text: tObj.spell, cell: 'cell-rhyme' });
            }
            beats.push({ label: fullSyllable, text: fullSyllable, cell: 'cell-whole' });
            return beats;
        }

        // Trường hợp chuẩn: Âm đầu + Vần + (Tiếng không dấu + Thanh) + Tiếng hoàn chỉnh
        beats.push({ label: cChar, text: cObj.ttsSound, cell: 'cell-onset' });
        beats.push({ label: vChar, text: vObj.ttsSound, cell: 'cell-rhyme' });

        if (toneId === 'ngang') {
            beats.push({ label: fullSyllable, text: fullSyllable, cell: 'cell-whole' });
        } else {
            beats.push({ label: baseSyllable, text: baseSyllable, cell: 'cell-whole' });
            beats.push({ label: tObj.spell, text: tObj.spell, cell: 'cell-rhyme' });
            beats.push({ label: fullSyllable, text: fullSyllable, cell: 'cell-whole' });
        }
        return beats;
    }

    // ==================== ĐIỀU HƯỚNG BÀI HỌC & MỤC LỤC ====================
    window.openBook = function () {
        window.teacherAudio.init();
        window.teacherAudio.playChime();
        document.getElementById('cover-view').classList.add('hidden');
        loadLesson(state.lessonIdx, 1);
    };

    function loadLesson(idx, initialStep = 1) {
        window.teacherAudio.stop();
        state.lessonIdx = Math.max(0, Math.min(D.LESSONS.length - 1, idx));
        const lesson = currentLesson();
        saveState();

        // Header
        document.getElementById('hdr-lesson-code').textContent = lesson.code;
        document.getElementById('hdr-lesson-title').textContent = lesson.title;
        document.getElementById('btn-prev-lesson').disabled = state.lessonIdx === 0;
        document.getElementById('btn-next-lesson').disabled = state.lessonIdx === D.LESSONS.length - 1;

        // Khởi tạo giá trị mặc định cho Mô hình tiếng từ ví dụ đầu tiên của bài
        const ex0 = lesson.modelExamples[0] || { c: lesson.allowedC[0], v: lesson.allowedV[0], t: lesson.allowedT[0] };
        state.selC = ex0.c;
        state.selV = ex0.v;
        state.selT = ex0.t;
        state.writingIdx = 0;
        state.quizIdx = 0;
        state.quizSolved = false;

        renderStep1(lesson);
        renderStep2(lesson);
        renderStep3(lesson);
        renderStep4(lesson);

        window.goStep(initialStep);
    }

    window.stepLesson = function (delta) {
        window.teacherAudio.playTap(580);
        loadLesson(state.lessonIdx + delta, 1);
    };

    let tocSectionFilter = 'all';
    let tocSearchQuery = '';

    function renderTocSectionTabs() {
        const tabsEl = document.getElementById('toc-section-tabs');
        if (!tabsEl) return;
        tabsEl.innerHTML = '';
        const sections = D.SECTIONS || [{ id: 'all', label: '📚 Tất cả' }];
        sections.forEach(sec => {
            const count = sec.id === 'all'
                ? D.LESSONS.length
                : D.LESSONS.filter(l => l.section === sec.id).length;
            const btn = document.createElement('button');
            btn.className = 'btn toc-sec-btn' + (tocSectionFilter === sec.id ? ' active' : '');
            btn.textContent = `${sec.label} (${count})`;
            btn.onclick = () => {
                tocSectionFilter = sec.id;
                renderTocSectionTabs();
                renderTocList();
            };
            tabsEl.appendChild(btn);
        });
    }

    function renderTocList() {
        const body = document.getElementById('toc-body');
        body.innerHTML = '';

        const q = tocSearchQuery.trim().toLowerCase().normalize('NFC');
        const qBase = stripToneMarksOnly(q);

        const weeks = [];
        D.LESSONS.forEach((lesson, idx) => {
            if (tocSectionFilter !== 'all' && lesson.section !== tocSectionFilter) return;
            if (q) {
                const hay = `${lesson.code} ${lesson.title} ${lesson.cardBig} ${lesson.week} ${(lesson.words || []).map(w => w.text).join(' ')}`
                    .toLowerCase()
                    .normalize('NFC');
                const hayBase = stripToneMarksOnly(hay);
                if (!hay.includes(q) && !hayBase.includes(qBase)) return;
            }

            let grp = weeks.find(w => w.week === lesson.week);
            if (!grp) {
                grp = { week: lesson.week, items: [] };
                weeks.push(grp);
            }
            grp.items.push({ lesson, idx });
        });

        if (!weeks.length) {
            body.innerHTML = '<div style="text-align:center; padding:24px; color:#64748b; font-weight:700;">Không tìm thấy bài học phù hợp.</div>';
            return;
        }

        weeks.forEach(grp => {
            const sec = document.createElement('div');
            const h = document.createElement('h3');
            h.className = 'toc-week-title';
            h.textContent = grp.week;
            sec.appendChild(h);

            const grid = document.createElement('div');
            grid.className = 'toc-cards-grid';

            grp.items.forEach(({ lesson, idx }) => {
                const card = document.createElement('div');
                card.className = 'toc-lesson-card' + (idx === state.lessonIdx ? ' current' : '');
                const starred = state.saved.starredLessons.includes(lesson.id);
                card.innerHTML = `
                    ${starred ? '<span class="toc-card-star">⭐</span>' : ''}
                    <div class="toc-card-code">${lesson.code}</div>
                    <div class="toc-card-big">${lesson.cardBig}</div>
                    <div style="font-size:12px; font-weight:700; color:#334155;">${lesson.title}</div>
                `;
                card.onclick = () => {
                    window.teacherAudio.playTap(600);
                    window.closeTocModal();
                    loadLesson(idx, 1);
                };
                grid.appendChild(card);
            });

            sec.appendChild(grid);
            body.appendChild(sec);
        });
    }

    window.onTocSearch = function (val) {
        tocSearchQuery = val || '';
        renderTocList();
    };

    window.openTocModal = function () {
        tocSearchQuery = '';
        const searchInput = document.getElementById('toc-search-input');
        if (searchInput) searchInput.value = '';
        renderTocSectionTabs();
        renderTocList();
        document.getElementById('toc-modal').classList.remove('hidden');
        setTimeout(() => {
            const cur = document.querySelector('#toc-body .toc-lesson-card.current');
            if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: 'center', behavior: 'smooth' });
        }, 50);
    };

    window.closeTocModal = function () {
        document.getElementById('toc-modal').classList.add('hidden');
    };

    // ==================== CHUYỂN ĐỔI 4 HOẠT ĐỘNG TRONG TIẾT HỌC ====================
    const STEP_GUIDES = {
        1: 'Hoạt động 1 – Nhận biết: Con xem tranh, nghe câu nhận biết và chạm vào thẻ chữ màu đỏ để đọc theo cô nhé!',
        2: 'Hoạt động 2 – Ghép tiếng: Con bấm Đánh vần theo sơ đồ SGK, sau đó chạm chọn thẻ chữ ở Bảng cài để tự ghép tiếng mới!',
        3: 'Hoạt động 3 – Luyện đọc: Con luyện đọc các từ có tranh rồi đọc câu ứng dụng ở cuối trang (chạm vào từng chữ nếu con quên cách đánh vần).',
        4: 'Hoạt động 4 – Tập viết & Củng cố: Con dùng tay tô chữ trên bảng con 5 ô ly và hoàn thành 3 bài tập nhỏ để nhận Sao Chăm Học nhé!'
    };

    const NEXT_LABELS = {
        1: 'Sang phần 2: Ghép tiếng ▶',
        2: 'Sang phần 3: Đọc từ & câu ▶',
        3: 'Sang phần 4: Viết & Bài tập ▶',
        4: 'Học bài tiếp theo ▶'
    };

    window.goStep = function (stepNum) {
        window.teacherAudio.stop();
        clearModelPointers();
        state.step = Math.max(1, Math.min(4, stepNum));

        for (let i = 1; i <= 4; i++) {
            document.getElementById(`stab-${i}`).classList.toggle('active', i === state.step);
            document.getElementById(`step-view-${i}`).classList.toggle('hidden', i !== state.step);
        }

        document.getElementById('teacher-guide').textContent = STEP_GUIDES[state.step];
        document.getElementById('btn-footer-prev').style.visibility = state.step === 1 ? 'hidden' : 'visible';

        const nextBtn = document.getElementById('btn-footer-next');
        if (state.step === 4 && state.lessonIdx === D.LESSONS.length - 1) {
            nextBtn.textContent = '📚 Mở Mục lục ôn tập';
        } else {
            nextBtn.textContent = NEXT_LABELS[state.step];
        }

        if (state.step === 4) {
            setTimeout(() => resizeAndDrawChalkboard(), 40);
        }
    };

    window.prevActivity = function () {
        if (state.step > 1) {
            window.teacherAudio.playTap(520);
            window.goStep(state.step - 1);
        }
    };

    window.nextActivity = function () {
        window.teacherAudio.playTap(620);
        if (state.step < 4) {
            window.goStep(state.step + 1);
        } else if (state.lessonIdx < D.LESSONS.length - 1) {
            loadLesson(state.lessonIdx + 1, 1);
        } else {
            window.openTocModal();
        }
    };

    // ==================== HOẠT ĐỘNG 1: NHẬN BIẾT ====================
    function renderStep1(lesson) {
        document.getElementById('recog-emoji').textContent = lesson.recognition.emoji;
        document.getElementById('recog-html').innerHTML = lesson.recognition.html;

        const ruleBanner = document.getElementById('rule-banner-step1');
        if (lesson.ruleTip) {
            ruleBanner.textContent = lesson.ruleTip;
            ruleBanner.classList.remove('hidden');
        } else {
            ruleBanner.classList.add('hidden');
        }

        const container = document.getElementById('new-units-container');
        container.innerHTML = '';
        lesson.newUnits.forEach(unit => {
            const card = document.createElement('div');
            card.className = 'unit-flashcard';

            const lettersHtml = unit.isTone
                ? `<span>${unit.lower}</span>`
                : `<span>${unit.upper}</span><span style="color:#0284c7;">${unit.lower}</span>`;

            const writingSvg = (!unit.isTone && window.TV1_HANDWRITING)
                ? window.TV1_HANDWRITING.createMiniOlySvg(unit.lower)
                : '';

            card.innerHTML = `
                <div class="unit-letters">${lettersHtml}</div>
                ${writingSvg}
                <div class="unit-label">${unit.label} 🔊</div>
            `;
            card.onclick = () => {
                document.querySelectorAll('.unit-flashcard').forEach(c => c.classList.remove('speaking'));
                card.classList.add('speaking');
                window.teacherAudio.speak(unit.speak, {
                    rate: 0.85,
                    onDone: () => card.classList.remove('speaking')
                });
            };
            container.appendChild(card);
        });
    }

    window.speakRecognitionSentence = function () {
        window.teacherAudio.speak(currentLesson().recognition.speak, { rate: 0.86 });
    };

    // ==================== HOẠT ĐỘNG 2: MÔ HÌNH TIẾNG SGK & BẢNG CÀI THẺ CHỮ ====================
    function renderStep2(lesson) {
        // Các nút tiếng mẫu SGK
        const bar = document.getElementById('model-samples-bar');
        bar.innerHTML = '';
        lesson.modelExamples.forEach(ex => {
            const word = window.combineSyllable(ex.c, ex.v, ex.t);
            const chip = document.createElement('button');
            chip.className = 'btn sample-chip';
            chip.dataset.c = ex.c;
            chip.dataset.v = ex.v;
            chip.dataset.t = ex.t;
            chip.textContent = word;
            chip.onclick = () => {
                state.selC = ex.c;
                state.selV = ex.v;
                state.selT = ex.t;
                updateStep2Diagram();
                window.playModelSpelling();
            };
            bar.appendChild(chip);
        });

        // Khay thẻ chữ Âm đầu (chỉ những âm đã học tới bài này)
        const trayC = document.getElementById('tray-c');
        trayC.innerHTML = '';
        lesson.allowedC.forEach(cChar => {
            const btn = document.createElement('button');
            btn.className = 'btn letter-tile tile-c';
            btn.dataset.val = cChar;
            btn.textContent = cChar === '' ? '∅ (Không âm đầu)' : cChar;
            if (cChar === '') btn.style.fontSize = '14px';
            btn.onclick = () => {
                window.teacherAudio.playTap(550);
                state.selC = cChar;
                updateStep2Diagram();
                if (cChar && !state.currentRule) {
                    window.teacherAudio.speak(D.CONSONANTS[cChar].ttsSound, { rate: 0.86 });
                }
            };
            trayC.appendChild(btn);
        });

        // Khay thẻ Nguyên âm / Vần đã học
        const trayV = document.getElementById('tray-v');
        trayV.innerHTML = '';
        lesson.allowedV.forEach(vChar => {
            const btn = document.createElement('button');
            btn.className = 'btn letter-tile tile-v';
            btn.dataset.val = vChar;
            btn.textContent = vChar;
            btn.onclick = () => {
                window.teacherAudio.playTap(600);
                state.selV = vChar;
                const vObj = D.VOWELS[vChar];
                // Nếu chuyển sang vần khép c/ch/p/t, tự động đưa về dấu sắc nếu dấu đang chọn không phải sắc/nặng
                if (vObj && vObj.checkedFinal && state.selT !== 'sac' && state.selT !== 'nang') {
                    state.selT = 'sac';
                }
                updateStep2Diagram();
                if (!state.currentRule) {
                    if (vObj.isRhyme && vObj.spellParts) {
                        window.teacherAudio.speakCadence(vObj.spellParts.map(t => ({ text: t })), { rate: 0.85 });
                    } else {
                        window.teacherAudio.speak(vObj.ttsSound, { rate: 0.86 });
                    }
                }
            };
            trayV.appendChild(btn);
        });

        // Khay thẻ Dấu thanh đã học tới bài này
        const trayT = document.getElementById('tray-t');
        trayT.innerHTML = '';
        lesson.allowedT.forEach(tId => {
            const tObj = D.TONES[tId];
            const btn = document.createElement('button');
            btn.className = 'btn letter-tile tile-t';
            btn.dataset.val = tId;
            btn.textContent = tObj.shortName;
            btn.onclick = () => {
                window.teacherAudio.playTap(650);
                state.selT = tId;
                updateStep2Diagram();
                if (!state.currentRule) {
                    window.teacherAudio.speak(tObj.name, { rate: 0.88 });
                }
            };
            trayT.appendChild(btn);
        });

        updateStep2Diagram();
    }

    function updateStep2Diagram() {
        const lesson = currentLesson();
        const tObj = D.TONES[state.selT] || D.TONES.ngang;
        const word = window.combineSyllable(state.selC, state.selV, state.selT);
        const rule = window.checkSpellingRule(state.selC, state.selV, state.selT);
        state.currentRule = rule;

        // Cập nhật trạng thái chọn trên khay thẻ chữ & chip mẫu
        document.querySelectorAll('#tray-c .letter-tile').forEach(b => b.classList.toggle('selected', b.dataset.val === state.selC));
        document.querySelectorAll('#tray-v .letter-tile').forEach(b => b.classList.toggle('selected', b.dataset.val === state.selV));
        document.querySelectorAll('#tray-t .letter-tile').forEach(b => b.classList.toggle('selected', b.dataset.val === state.selT));
        document.querySelectorAll('#model-samples-bar .sample-chip').forEach(b => {
            b.classList.toggle('active', b.dataset.c === state.selC && b.dataset.v === state.selV && b.dataset.t === state.selT);
        });

        // Cập nhật sơ đồ 2 tầng SGK
        document.getElementById('model-c').textContent = state.selC === '' ? '—' : state.selC;
        document.getElementById('model-v').textContent = state.selV;
        document.getElementById('model-t').textContent = tObj.shortName;

        const wholeEl = document.getElementById('model-whole');
        wholeEl.textContent = word;
        wholeEl.classList.toggle('invalid', Boolean(rule));

        // Cập nhật thanh nhịp đánh vần và hộp nhắc quy tắc chính tả
        const strip = document.getElementById('cadence-strip');
        strip.innerHTML = '';
        const alertBox = document.getElementById('spelling-rule-alert');

        if (rule) {
            alertBox.classList.remove('hidden');
            document.getElementById('rule-alert-title').textContent = `⚠️ ${rule.title}`;

            if (rule.fixTone) {
                document.getElementById('rule-alert-msg').textContent = rule.message;
            } else if (lesson.allowedC.includes(rule.fixC)) {
                document.getElementById('rule-alert-msg').textContent = rule.message;
            } else {
                document.getElementById('rule-alert-msg').textContent =
                    `Chữ "${state.selC}" không ghép được với "${state.selV}" (đến Bài 11 con sẽ học chữ "${rule.fixC}" để ghép với e, ê, i). Bấm nút dưới để quay về âm đã học nhé!`;
            }

            const badge = document.createElement('span');
            badge.className = 'cadence-beat';
            badge.style.background = '#ffe4e6';
            badge.style.color = '#be123c';
            badge.textContent = 'Không ghép tổ hợp này';
            strip.appendChild(badge);
            return;
        }

        alertBox.classList.add('hidden');
        const beats = buildSpellingBeats(state.selC, state.selV, state.selT);
        beats.forEach((b, i) => {
            const pill = document.createElement('span');
            pill.className = 'cadence-beat';
            pill.id = `cbeat-${i}`;
            pill.textContent = b.label;
            strip.appendChild(pill);
        });
    }

    window.fixTraySpellingRule = function () {
        if (!state.currentRule) return;
        const lesson = currentLesson();
        if (state.currentRule.fixTone) {
            state.selT = state.currentRule.fixTone;
        } else if (lesson.allowedC.includes(state.currentRule.fixC)) {
            state.selC = state.currentRule.fixC;
        } else {
            state.selC = lesson.allowedC.find(c => !window.checkSpellingRule(c, state.selV, state.selT)) || lesson.allowedC[0];
        }
        window.teacherAudio.playChime();
        updateStep2Diagram();
        setTimeout(() => window.playModelSpelling(), 180);
    };

    function clearModelPointers() {
        ['cell-onset', 'cell-rhyme', 'cell-whole'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.classList.remove('pointer-active');
        });
        document.querySelectorAll('.cadence-beat.active').forEach(el => el.classList.remove('active'));
    }

    window.speakModelPart = function (part) {
        clearModelPointers();
        if (part === 'c') {
            document.getElementById('cell-onset').classList.add('pointer-active');
            const txt = state.selC ? D.CONSONANTS[state.selC].letterName : 'Không có âm đầu';
            window.teacherAudio.speak(txt, { onDone: clearModelPointers });
        } else if (part === 'v') {
            document.getElementById('cell-rhyme').classList.add('pointer-active');
            const vObj = D.VOWELS[state.selV];
            if (vObj.isRhyme && vObj.spellParts) {
                window.teacherAudio.speakCadence(vObj.spellParts.map(t => ({ text: t })), {
                    rate: 0.85,
                    onDone: clearModelPointers
                });
            } else {
                window.teacherAudio.speak(vObj.letterName, { onDone: clearModelPointers });
            }
        }
    };

    window.playModelSpelling = function () {
        if (state.currentRule) {
            window.teacherAudio.playSoftRemind();
            window.teacherAudio.speak(document.getElementById('rule-alert-msg').textContent, { rate: 0.9 });
            return;
        }
        const beats = buildSpellingBeats(state.selC, state.selV, state.selT);
        clearModelPointers();

        window.teacherAudio.speakCadence(beats, {
            rate: 0.83,
            onBeat: (beat, idx) => {
                clearModelPointers();
                const cell = document.getElementById(beat.cell);
                if (cell) cell.classList.add('pointer-active');
                const pill = document.getElementById(`cbeat-${idx}`);
                if (pill) pill.classList.add('active');
            },
            onDone: clearModelPointers
        });
    };

    window.playModelSmooth = function () {
        if (state.currentRule) {
            window.teacherAudio.playSoftRemind();
            window.teacherAudio.speak(document.getElementById('rule-alert-msg').textContent, { rate: 0.9 });
            return;
        }
        const word = window.combineSyllable(state.selC, state.selV, state.selT);
        clearModelPointers();
        document.getElementById('cell-whole').classList.add('pointer-active');
        window.teacherAudio.speak(word, {
            rate: 0.85,
            onDone: clearModelPointers
        });
    };

    // ==================== HOẠT ĐỘNG 3: ĐỌC TỪ NGỮ & CÂU ỨNG DỤNG ====================
    function spellAnyMultiSyllablePhrase(phraseText) {
        const syllables = phraseText.trim().split(/\s+/);
        const allBeats = [];
        syllables.forEach(syl => {
            const dec = window.decomposeWordForSpelling(syl);
            if (dec) {
                const b = buildSpellingBeats(dec.c, dec.v, dec.t);
                b.forEach(x => allBeats.push({ text: x.text }));
            } else {
                allBeats.push({ text: syl });
            }
        });
        if (syllables.length > 1) {
            allBeats.push({ text: phraseText });
        }
        window.teacherAudio.speakCadence(allBeats, { rate: 0.84 });
    }

    function renderStep3(lesson) {
        const grid = document.getElementById('words-grid');
        grid.innerHTML = '';

        lesson.words.forEach(w => {
            const card = document.createElement('div');
            card.className = 'sgk-word-card';
            const highlightedHtml = highlightTargetInWord(w.text, w.hl);

            const btnsHtml = w.teacherReadOnly
                ? `<button class="btn btn-mini" style="background:#0284c7; color:#fff;">🔊 Cô đọc mẫu</button>`
                : `
                    <button class="btn btn-mini btn-word-spell" style="background:#fef3c7; color:#92400e; border:2px solid #fbbf24;">👆 Đánh vần</button>
                    <button class="btn btn-mini btn-word-read" style="background:#0284c7; color:#fff;">📖 Đọc trơn</button>
                  `;

            card.innerHTML = `
                <div class="sgk-word-emoji">${w.emoji}</div>
                <div class="sgk-word-text">${highlightedHtml}</div>
                <div style="font-size:12px; font-weight:800; color:#64748b;">${w.note || ''}</div>
                <div class="sgk-word-btns">${btnsHtml}</div>
            `;

            if (w.teacherReadOnly) {
                card.querySelector('button').onclick = () => window.teacherAudio.speak(w.text, { rate: 0.85 });
            } else {
                card.querySelector('.btn-word-spell').onclick = () => spellAnyMultiSyllablePhrase(w.text);
                card.querySelector('.btn-word-read').onclick = () => window.teacherAudio.speak(w.text, { rate: 0.85 });
            }
            grid.appendChild(card);
        });

        // Câu luyện đọc (tách từng tiếng để trẻ chạm vào đánh vần được ngay)
        const tokensRow = document.getElementById('sentence-tokens');
        tokensRow.innerHTML = '';
        const micFb = document.getElementById('mic-feedback');
        if (micFb) {
            micFb.classList.add('hidden');
            micFb.textContent = '';
        }
        const fullText = lesson.sentences.join(' ');
        const rawTokens = fullText.split(/\s+/).filter(Boolean);

        rawTokens.forEach((tok, idx) => {
            const span = document.createElement('button');
            span.className = 'btn sentence-token';
            span.id = `stok-${idx}`;
            span.textContent = tok;
            span.onclick = () => {
                document.querySelectorAll('.sentence-token').forEach(el => el.classList.remove('active-token'));
                span.classList.add('active-token');
                const dec = window.decomposeWordForSpelling(tok);
                if (dec) {
                    const beats = buildSpellingBeats(dec.c, dec.v, dec.t);
                    window.teacherAudio.speakCadence(beats, {
                        rate: 0.83,
                        onDone: () => span.classList.remove('active-token')
                    });
                } else {
                    window.teacherAudio.speak(tok, {
                        rate: 0.85,
                        onDone: () => span.classList.remove('active-token')
                    });
                }
            };
            tokensRow.appendChild(span);
        });
    }

    window.readFullSentences = function () {
        const fullText = currentLesson().sentences.join(' ');
        const rawTokens = fullText.split(/\s+/).filter(Boolean);
        const beats = rawTokens.map((t, idx) => ({
            text: t.replace(/[.,!?]/g, ''),
            idx
        }));

        // Đọc liền mạch tự nhiên cả câu với hiệu ứng chỉ tay từng chữ
        document.querySelectorAll('.sentence-token').forEach(el => el.classList.remove('active-token'));
        window.teacherAudio.speak(fullText, {
            rate: 0.85,
            onDone: () => {
                document.querySelectorAll('.sentence-token').forEach(el => el.classList.remove('active-token'));
            }
        });

        // Chạy con trỏ sáng theo nhịp đọc trơn tự nhiên của câu
        const stepMs = 460;
        beats.forEach((b, i) => {
            setTimeout(() => {
                document.querySelectorAll('.sentence-token').forEach(el => el.classList.remove('active-token'));
                const el = document.getElementById(`stok-${i}`);
                if (el) el.classList.add('active-token');
            }, i * stepMs);
        });
    };

    // ==================== HOẠT ĐỘNG 4: BẢNG CON 5 Ô LY & BÀI TẬP CUỐI TIẾT ====================
    let canvasInitialized = false;
    let isDrawing = false;
    let lastPt = null;

    function renderStep4(lesson) {
        // Tabs chữ mẫu trên bảng con
        const tabs = document.getElementById('writing-samples-tabs');
        tabs.innerHTML = '';
        lesson.writingSamples.forEach((ws, idx) => {
            const btn = document.createElement('button');
            btn.className = 'btn chalk-sample-btn' + (idx === state.writingIdx ? ' active' : '');
            btn.textContent = `✍️ ${ws.text}`;
            btn.onclick = () => {
                state.writingIdx = idx;
                renderStep4WritingHeader();
                resizeAndDrawChalkboard();
                window.teacherAudio.speak(ws.text, { rate: 0.85 });
            };
            tabs.appendChild(btn);
        });

        renderStep4WritingHeader();
        initChalkboardEvents();
        renderExercise();
    }

    function renderStep4WritingHeader() {
        const lesson = currentLesson();
        const ws = lesson.writingSamples[state.writingIdx] || lesson.writingSamples[0];
        document.querySelectorAll('.chalk-sample-btn').forEach((b, i) => b.classList.toggle('active', i === state.writingIdx));
        document.getElementById('writing-guide-text').textContent = ws ? `📏 ${ws.guide}` : '';
    }

    function initChalkboardEvents() {
        if (canvasInitialized) return;
        canvasInitialized = true;
        const canvas = document.getElementById('chalk-canvas');

        const getPos = e => {
            const rect = canvas.getBoundingClientRect();
            return { x: e.clientX - rect.left, y: e.clientY - rect.top };
        };

        canvas.addEventListener('pointerdown', e => {
            isDrawing = true;
            lastPt = getPos(e);
            canvas.setPointerCapture(e.pointerId);
        });

        canvas.addEventListener('pointermove', e => {
            if (!isDrawing || !lastPt) return;
            const pt = getPos(e);
            const ctx = canvas.getContext('2d');
            ctx.save();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 7;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.beginPath();
            ctx.moveTo(lastPt.x, lastPt.y);
            ctx.lineTo(pt.x, pt.y);
            ctx.stroke();
            ctx.restore();
            lastPt = pt;
        });

        const stopDraw = () => {
            isDrawing = false;
            lastPt = null;
        };
        canvas.addEventListener('pointerup', stopDraw);
        canvas.addEventListener('pointercancel', stopDraw);
        window.addEventListener('resize', () => {
            if (state.step === 4) resizeAndDrawChalkboard();
        });
    }

    let chalkAnimId = null;

    function stopChalkAnim() {
        if (chalkAnimId) {
            cancelAnimationFrame(chalkAnimId);
            chalkAnimId = null;
        }
    }

    function drawChalkboardGridAndGuide(ctx, width, height, ws, drawDashedGuide = true) {
        ctx.clearRect(0, 0, width, height);

        const unit = 26; // 1 ô ly nhỏ = 26px
        const baseLineY = 162; // Đường kẻ ngang 1 (đậm)

        // Vẽ lưới dọc
        for (let x = 28; x <= width; x += unit) {
            const isMajorV = ((x - 28) / unit) % 4 === 0;
            ctx.beginPath();
            ctx.strokeStyle = isMajorV ? 'rgba(255, 255, 255, 0.26)' : 'rgba(255, 255, 255, 0.13)';
            ctx.lineWidth = 1;
            ctx.moveTo(x, 0);
            ctx.lineTo(x, height);
            ctx.stroke();
        }

        // Vẽ lưới ngang (ĐK 1 đến ĐK 6 phía trên + 3 ô ly phía dưới ĐK 1 cho chữ g, y, p, q)
        ctx.font = "700 11px 'Andika', sans-serif";
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        for (let ly = -5; ly <= 3; ly++) {
            const y = baseLineY + ly * unit;
            if (y < 6 || y > height - 4) continue;
            const isBold = ly === 0 || ly === -5;
            ctx.beginPath();
            ctx.strokeStyle = isBold ? 'rgba(255, 255, 255, 0.65)' : 'rgba(255, 255, 255, 0.2)';
            ctx.lineWidth = isBold ? 2 : 1;
            ctx.moveTo(24, y);
            ctx.lineTo(width, y);
            ctx.stroke();

            // Đánh số đường kẻ ngang 1..6 chuẩn bảng lớp Tiểu học
            if (ly <= 0 && ly >= -5) {
                const lineNum = 1 - ly; // ly=0 -> ĐK 1, ly=-1 -> ĐK 2, ..., ly=-5 -> ĐK 6
                ctx.fillStyle = isBold ? '#fde047' : 'rgba(255, 255, 255, 0.65)';
                ctx.fillText(String(lineNum), 7, y);
            }
        }

        if (!ws || !window.TV1_HANDWRITING) return null;

        const hw = window.TV1_HANDWRITING.buildHandwritingPaths(ws.text);
        // Tự động thu gọn nhẹ nếu từ dài nhiều chữ cái để luôn nằm gọn giữa bảng con
        const maxAvailUnits = Math.max(4, (width - 64) / unit);
        const scale = hw.totalWidthUnits > maxAvailUnits ? (maxAvailUnits / hw.totalWidthUnits) : 1;
        const uPx = unit * scale;
        const startX = 24 + (width - 24 - hw.totalWidthUnits * uPx) / 2;

        const mappedStrokes = hw.strokes.map(st =>
            st.map(([ux, uy]) => [startX + ux * uPx, baseLineY + uy * unit])
        );

        if (drawDashedGuide && mappedStrokes.length) {
            ctx.save();
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.42)';
            ctx.lineWidth = 6 * scale;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.setLineDash([5, 6]);

            mappedStrokes.forEach(pts => {
                if (!pts.length) return;
                ctx.beginPath();
                ctx.moveTo(pts[0][0], pts[0][1]);
                for (let i = 1; i < pts.length; i++) {
                    ctx.lineTo(pts[i][0], pts[i][1]);
                }
                ctx.stroke();
            });
            ctx.restore();

            // Chấm vàng-đỏ đánh dấu điểm đặt bút của nét đầu tiên
            const p0 = mappedStrokes[0][0];
            if (p0) {
                ctx.save();
                ctx.fillStyle = '#fbbf24';
                ctx.beginPath();
                ctx.arc(p0[0], p0[1], 4.5, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
        }

        return { mappedStrokes, scale };
    }

    function resizeAndDrawChalkboard() {
        stopChalkAnim();
        const canvas = document.getElementById('chalk-canvas');
        if (!canvas) return;
        const rect = canvas.parentElement.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const dpr = window.devicePixelRatio || 1;
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;

        const ctx = canvas.getContext('2d');
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const lesson = currentLesson();
        const ws = lesson.writingSamples[state.writingIdx] || lesson.writingSamples[0];
        drawChalkboardGridAndGuide(ctx, rect.width, rect.height, ws, true);
    }

    window.animateChalkDemo = function () {
        stopChalkAnim();
        const canvas = document.getElementById('chalk-canvas');
        if (!canvas) return;
        const rect = canvas.parentElement.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const ctx = canvas.getContext('2d');
        const lesson = currentLesson();
        const ws = lesson.writingSamples[state.writingIdx] || lesson.writingSamples[0];
        const info = drawChalkboardGridAndGuide(ctx, rect.width, rect.height, ws, true);
        if (!info || !info.mappedStrokes.length) return;

        let sIdx = 0;
        let pIdx = 1;
        let pauseFrames = 0;

        const step = () => {
            if (pauseFrames > 0) {
                pauseFrames--;
                chalkAnimId = requestAnimationFrame(step);
                return;
            }

            const stroke = info.mappedStrokes[sIdx];
            if (!stroke) {
                chalkAnimId = null;
                return;
            }

            // Mỗi frame vẽ tiến 2 điểm nhỏ để tốc độ giống tay cô giáo viết phấn trên bảng
            const endP = Math.min(stroke.length - 1, pIdx + 1);
            ctx.save();
            ctx.strokeStyle = '#fef08a';
            ctx.lineWidth = 6.5 * info.scale;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.beginPath();
            ctx.moveTo(stroke[pIdx - 1][0], stroke[pIdx - 1][1]);
            for (let k = pIdx; k <= endP; k++) {
                ctx.lineTo(stroke[k][0], stroke[k][1]);
            }
            ctx.stroke();
            ctx.restore();

            pIdx = endP + 1;
            if (pIdx >= stroke.length) {
                sIdx++;
                pIdx = 1;
                pauseFrames = 12; // Nhấc phấn chuyển sang nét tiếp theo
            }
            if (sIdx < info.mappedStrokes.length) {
                chalkAnimId = requestAnimationFrame(step);
            } else {
                chalkAnimId = null;
            }
        };

        chalkAnimId = requestAnimationFrame(step);
    };

    window.clearChalkboard = function () {
        window.teacherAudio.playTap(500);
        resizeAndDrawChalkboard();
    };

    // Bài tập củng cố 3 câu chuẩn SGK
    function renderExercise() {
        const lesson = currentLesson();
        const quizzes = lesson.quizzes || [];
        const dots = document.getElementById('ex-dots');
        dots.innerHTML = '';
        quizzes.forEach((_, i) => {
            const d = document.createElement('span');
            d.className = 'ex-dot' + (i < state.quizIdx ? ' done' : (i === state.quizIdx ? ' current' : ''));
            dots.appendChild(d);
        });

        const feedback = document.getElementById('ex-feedback');
        feedback.textContent = '';

        if (state.quizIdx >= quizzes.length) {
            // Hoàn thành xuất sắc cả bài học!
            if (!state.saved.starredLessons.includes(lesson.id)) {
                state.saved.starredLessons.push(lesson.id);
                saveState();
            }
            document.getElementById('ex-emoji').classList.remove('hidden');
            document.getElementById('ex-emoji').textContent = '🌟';
            document.getElementById('ex-prompt').textContent = `Hoan hô! Con đã hoàn thành ${lesson.code} và nhận được Sao Chăm Học!`;
            document.getElementById('ex-replay-btn').classList.add('hidden');
            const optBox = document.getElementById('ex-options');
            optBox.innerHTML = '';
            const replayQuizBtn = document.createElement('button');
            replayQuizBtn.className = 'btn ex-opt-btn';
            replayQuizBtn.style.fontSize = '15px';
            replayQuizBtn.style.gridColumn = '1 / -1';
            replayQuizBtn.textContent = '🔄 Làm lại bài tập này';
            replayQuizBtn.onclick = () => {
                state.quizIdx = 0;
                renderExercise();
            };
            optBox.appendChild(replayQuizBtn);
            return;
        }

        document.getElementById('ex-replay-btn').classList.remove('hidden');
        const q = quizzes[state.quizIdx];
        state.quizSolved = false;

        const emojiEl = document.getElementById('ex-emoji');
        if (q.emoji) {
            emojiEl.textContent = q.emoji;
            emojiEl.classList.remove('hidden');
        } else {
            emojiEl.classList.add('hidden');
        }

        document.getElementById('ex-prompt').textContent = `Câu ${state.quizIdx + 1}/${quizzes.length}: ${q.prompt}`;

        const optBox = document.getElementById('ex-options');
        optBox.innerHTML = '';

        if (q.type === 'find_sound') {
            q.options.forEach(item => {
                const btn = document.createElement('button');
                btn.className = 'btn ex-opt-btn';
                btn.textContent = item.label;
                btn.onclick = () => checkExerciseChoice(btn, item.correct, item.label);
                optBox.appendChild(btn);
            });
        } else {
            const correctAns = q.type === 'listen_pick' || q.type === 'pic_pick' ? q.target : q.answer;
            q.options.forEach(optText => {
                const btn = document.createElement('button');
                btn.className = 'btn ex-opt-btn';
                btn.textContent = optText;
                if (optText.length > 8) btn.style.fontSize = '1.15rem';
                btn.onclick = () => checkExerciseChoice(btn, optText === correctAns, correctAns);
                optBox.appendChild(btn);
            });
        }
    }

    function checkExerciseChoice(btn, isCorrect, correctLabel) {
        if (state.quizSolved) return;
        const feedback = document.getElementById('ex-feedback');

        if (isCorrect) {
            state.quizSolved = true;
            btn.classList.add('correct');
            feedback.style.color = '#15803d';
            feedback.textContent = '👏 Đúng rồi! Cô khen con rất giỏi!';
            window.teacherAudio.playChime();
            const cleanLabel = correctLabel.replace(/^[^\p{L}\p{N}]+/u, '').trim();
            const spokenLabel = window.teacherAudio._normalizeSingleVi
                ? window.teacherAudio._normalizeSingleVi(cleanLabel)
                : cleanLabel;
            window.teacherAudio.speak(`Đúng rồi, ${spokenLabel}`, { rate: 0.9 });
            setTimeout(() => {
                state.quizIdx++;
                renderExercise();
                if (state.step === 4 && state.quizIdx < (currentLesson().quizzes || []).length) {
                    window.replayExerciseAudio();
                }
            }, 1350);
        } else {
            btn.classList.add('wrong');
            feedback.style.color = '#be123c';
            feedback.textContent = '💡 Chưa chính xác, con nghe lại và chọn đáp án khác nhé!';
            window.teacherAudio.playSoftRemind();
        }
    }

    window.replayExerciseAudio = function () {
        const lesson = currentLesson();
        const q = (lesson.quizzes || [])[state.quizIdx];
        if (!q) return;

        if (q.type === 'listen_pick') {
            window.teacherAudio.speak(q.target, { rate: 0.82 });
        } else if (q.type === 'pic_pick') {
            window.teacherAudio.speak(q.prompt, { rate: 0.88 });
        } else if (q.speakPrompt) {
            window.teacherAudio.speak(q.speakPrompt, { rate: 0.88 });
        } else {
            window.teacherAudio.speak(q.prompt, { rate: 0.88 });
        }
    };

    // ==================== GIAI ĐOẠN 2A: LUYỆN ĐỌC QUA MICRO ====================
    let activeRec = null;
    function normalizeForMicCompare(str) {
        return (str || '').toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
    }

    window.startMicPractice = function () {
        const btn = document.getElementById('btn-mic-read');
        const fb = document.getElementById('mic-feedback');
        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SpeechRec) {
            fb.classList.remove('hidden');
            fb.style.color = '#b45309';
            fb.textContent = '🎤 Trình duyệt này chưa hỗ trợ Micro (hãy dùng Chrome hoặc Edge trên máy tính/Android).';
            return;
        }

        if (activeRec) {
            try { activeRec.stop(); } catch (_) {}
            return;
        }

        window.teacherAudio.stop();
        document.querySelectorAll('.sentence-token').forEach(el => {
            el.classList.remove('mic-ok', 'mic-miss', 'active-token');
        });

        const rec = new SpeechRec();
        activeRec = rec;
        rec.lang = 'vi-VN';
        rec.interimResults = false;
        rec.maxAlternatives = 2;

        btn.classList.add('listening');
        btn.textContent = '🔴 Đang nghe bé...';
        fb.classList.remove('hidden');
        fb.style.color = '#0369a1';
        fb.textContent = '👂 Cô đang lắng nghe... Con hãy đọc to và rõ cả câu nhé!';

        let gotResult = false;

        rec.onresult = event => {
            gotResult = true;
            const spokenRaw = Array.from(event.results[0] || []).map(alt => alt.transcript).join(' ');
            const spokenWords = new Set(normalizeForMicCompare(spokenRaw).split(' ').filter(Boolean));
            const tokens = Array.from(document.querySelectorAll('.sentence-token'));
            let hitCount = 0;

            tokens.forEach(el => {
                const cleanTok = normalizeForMicCompare(el.textContent);
                if (!cleanTok) return;
                if (spokenWords.has(cleanTok)) {
                    el.classList.add('mic-ok');
                    hitCount++;
                } else {
                    el.classList.add('mic-miss');
                }
            });

            const ratio = tokens.length ? hitCount / tokens.length : 0;
            if (ratio >= 0.85) {
                fb.style.color = '#15803d';
                fb.textContent = `🌟 Tuyệt vời! Cô nghe rõ ${hitCount}/${tokens.length} tiếng!`;
                window.teacherAudio.playChime();
                window.teacherAudio.speak('Con đọc rất rõ ràng và chính xác!', { rate: 0.9 });
            } else if (ratio >= 0.5) {
                fb.style.color = '#15803d';
                fb.textContent = `👏 Tốt lắm (${hitCount}/${tokens.length} tiếng). Con đọc lại các chữ màu cam nhé!`;
                window.teacherAudio.speak('Gần đúng rồi, con chú ý đọc lại các chữ màu cam nhé!', { rate: 0.9 });
            } else {
                fb.style.color = '#b45309';
                fb.textContent = `💬 Cô nghe được: "${spokenRaw}". Con bấm nút mic và đọc to rõ lại nhé!`;
                window.teacherAudio.speak('Cô chưa nghe rõ, con bấm nút mic và đọc to lại nhé!', { rate: 0.9 });
            }
        };

        rec.onerror = () => {
            fb.style.color = '#be123c';
            fb.textContent = '⚠️ Chưa mở được Micro. Con kiểm tra quyền Micro trên trình duyệt rồi thử lại nhé!';
        };

        rec.onend = () => {
            activeRec = null;
            btn.classList.remove('listening');
            btn.textContent = '🎤 Bé đọc thử';
            if (!gotResult && fb.textContent.includes('Cô đang lắng nghe')) {
                fb.style.color = '#b45309';
                fb.textContent = '🎤 Cô chưa nghe thấy tiếng. Con bấm nút mic và đọc to lại nhé!';
                window.teacherAudio.speak('Cô chưa nghe rõ, con bấm nút mic và đọc to lại nhé!', { rate: 0.9 });
            }
        };

        try {
            rec.start();
        } catch (_) {
            activeRec = null;
            btn.classList.remove('listening');
            btn.textContent = '🎤 Bé đọc thử';
        }
    };

    // ==================== GIAI ĐOẠN 2B: CHUYÊN ĐỀ LUYỆN CHÍNH TẢ MIỀN BẮC ====================
    const orthoState = {
        drillIdx: 0,
        qIdx: 0,
        score: 0,
        solved: false
    };

    window.openOrthoModal = function () {
        const drills = window.TV1_ORTHO_DRILLS || [];
        if (!drills.length) return;
        document.getElementById('ortho-modal').classList.remove('hidden');
        renderOrthoTabs();
        renderOrthoBody();
        window.speakOrthoWord();
    };

    window.closeOrthoModal = function () {
        window.teacherAudio.stop();
        document.getElementById('ortho-modal').classList.add('hidden');
    };

    window.selectOrthoDrill = function (idx) {
        orthoState.drillIdx = idx;
        orthoState.qIdx = 0;
        orthoState.score = 0;
        orthoState.solved = false;
        renderOrthoTabs();
        renderOrthoBody();
        window.speakOrthoWord();
    };

    function renderOrthoTabs() {
        const drills = window.TV1_ORTHO_DRILLS || [];
        const tabs = document.getElementById('ortho-drill-tabs');
        tabs.innerHTML = '';
        drills.forEach((dr, idx) => {
            const btn = document.createElement('button');
            btn.className = 'btn toc-sec-btn' + (idx === orthoState.drillIdx ? ' active' : '');
            btn.textContent = `${dr.icon} ${dr.badge}`;
            btn.onclick = () => window.selectOrthoDrill(idx);
            tabs.appendChild(btn);
        });
    }

    function renderOrthoBody() {
        const drills = window.TV1_ORTHO_DRILLS || [];
        const dr = drills[orthoState.drillIdx];
        const body = document.getElementById('ortho-body');
        if (!dr) return;

        if (orthoState.qIdx >= dr.questions.length) {
            body.innerHTML = `
                <div class="ortho-card">
                    <div style="font-size:48px;">🏆</div>
                    <div style="font-size:20px; font-weight:900; color:#15803d;">
                        Hoàn thành chuyên đề ${dr.title}!
                    </div>
                    <div style="font-size:15px; font-weight:800; color:#475569;">
                        Con làm đúng ${orthoState.score}/${dr.questions.length} câu ngay lần đầu.
                    </div>
                    <button onclick="selectOrthoDrill(${orthoState.drillIdx})" class="btn" style="background:#0284c7; color:#fff; padding:10px 18px; border-radius:14px; font-size:15px;">
                        🔄 Luyện lại chuyên đề này
                    </button>
                </div>
            `;
            return;
        }

        const q = dr.questions[orthoState.qIdx];
        orthoState.solved = false;
        body.innerHTML = `
            <div style="font-size:13.5px; font-weight:800; color:#475569; margin-bottom:10px;">
                ${dr.icon} <b>${dr.title}</b> — ${dr.desc} (Câu ${orthoState.qIdx + 1}/${dr.questions.length})
            </div>
            <div class="ortho-card">
                <div style="font-size:52px; line-height:1;">${q.emoji}</div>
                <div class="ortho-blank-word" id="ortho-blank-word">${q.blank}</div>
                <button onclick="speakOrthoWord()" class="btn" style="background:#0284c7; color:#fff; border-bottom:3px solid #0369a1; padding:8px 16px; border-radius:12px; font-size:14px;">
                    🔊 Nghe cô đọc từ
                </button>
                <div class="ortho-options-row" id="ortho-options-row"></div>
                <div id="ortho-feedback" style="min-height:24px; font-size:14px; font-weight:900;"></div>
            </div>
        `;

        const row = document.getElementById('ortho-options-row');
        let firstTry = true;
        q.options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'btn ortho-opt-btn';
            btn.textContent = opt;
            btn.onclick = () => {
                if (orthoState.solved) return;
                const fb = document.getElementById('ortho-feedback');
                if (opt === q.answer) {
                    orthoState.solved = true;
                    if (firstTry) orthoState.score++;
                    btn.classList.add('correct');
                    document.getElementById('ortho-blank-word').textContent = q.word;
                    fb.style.color = '#15803d';
                    fb.textContent = `👏 Đúng rồi! ${q.tip}`;
                    window.teacherAudio.playChime();
                    window.teacherAudio.speak(`Đúng rồi, ${q.word}`, { rate: 0.9 });
                    setTimeout(() => {
                        orthoState.qIdx++;
                        renderOrthoBody();
                        window.speakOrthoWord();
                    }, 1600);
                } else {
                    firstTry = false;
                    btn.classList.add('wrong');
                    fb.style.color = '#be123c';
                    fb.textContent = '💡 Chưa đúng rồi, con nghe lại và chọn chữ khác nhé!';
                    window.teacherAudio.playSoftRemind();
                }
            };
            row.appendChild(btn);
        });
    }

    window.speakOrthoWord = function () {
        const drills = window.TV1_ORTHO_DRILLS || [];
        const dr = drills[orthoState.drillIdx];
        const q = dr && dr.questions[orthoState.qIdx];
        if (q) window.teacherAudio.speak(q.word, { rate: 0.85 });
    };

    // ==================== KHỞI ĐỘNG & PWA ====================
    window.addEventListener('DOMContentLoaded', () => {
        loadSaved();
        if ('serviceWorker' in navigator && /^https?:$/i.test(window.location.protocol)) {
            navigator.serviceWorker.register('./sw.js').catch(() => {});
        }
    });
})();
