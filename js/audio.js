// BỘ ÂM THANH SƯ PHẠM TIỂU HỌC: ĐỌC ĐÁNH VẦN LIỀN MẠCH MỘT HƠI & ĐỒNG BỘ QUE CHỈ BẢNG

class TeacherAudioEngine {
    constructor() {
        this.audioCtx = null;
        this.ttsAudio = new Audio();
        this.ttsAudio.referrerPolicy = 'no-referrer';
        this.runId = 0;
        this.viVoice = null;
        this.timers = [];
        this.rafId = null;

        if ('speechSynthesis' in window) {
            this._refreshVoice();
            window.speechSynthesis.onvoiceschanged = () => this._refreshVoice();
        }
    }

    _refreshVoice() {
        if (!('speechSynthesis' in window)) return;
        const list = window.speechSynthesis.getVoices() || [];
        this.viVoice =
            list.find(v => /vi[-_]VN/i.test(v.lang) && /HoaiMy|Neural|Natural|Google/i.test(v.name)) ||
            list.find(v => /^vi/i.test(v.lang)) ||
            null;
    }

    init() {
        if (navigator.audioSession) {
            try { navigator.audioSession.type = 'playback'; } catch (_) {}
        }
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!this.audioCtx && Ctx) this.audioCtx = new Ctx();
        if (this.audioCtx && this.audioCtx.state === 'suspended') {
            this.audioCtx.resume();
        }
    }

    _clearTimers() {
        this.timers.forEach(t => clearTimeout(t));
        this.timers = [];
        if (this.rafId) {
            cancelAnimationFrame(this.rafId);
            this.rafId = null;
        }
    }

    stop() {
        this.runId++;
        this._clearTimers();
        try {
            this.ttsAudio.pause();
            this.ttsAudio.onended = null;
            this.ttsAudio.onerror = null;
        } catch (_) {}
        if ('speechSynthesis' in window) {
            try { window.speechSynthesis.cancel(); } catch (_) {}
        }
    }

    // Tiếng gõ que chỉ bảng nhẹ nhàng, ấm áp
    playTap(freq = 560) {
        this.init();
        if (!this.audioCtx) return;
        const now = this.audioCtx.currentTime;
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.08);
    }

    // Nhạc khen thưởng nhẹ nhàng khi làm đúng bài tập
    playChime() {
        this.init();
        if (!this.audioCtx) return;
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
            const t = this.audioCtx.currentTime + i * 0.085;
            const osc = this.audioCtx.createOscillator();
            const gain = this.audioCtx.createGain();
            osc.connect(gain);
            gain.connect(this.audioCtx.destination);
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(f, t);
            gain.gain.setValueAtTime(0.14, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
            osc.start(t);
            osc.stop(t + 0.22);
        });
    }

    // Âm nhắc nhở dịu dàng (không gây giật mình cho trẻ 6 tuổi)
    playSoftRemind() {
        this.init();
        if (!this.audioCtx) return;
        [392, 349.23].forEach((f, i) => {
            const t = this.audioCtx.currentTime + i * 0.12;
            const osc = this.audioCtx.createOscillator();
            const gain = this.audioCtx.createGain();
            osc.connect(gain);
            gain.connect(this.audioCtx.destination);
            osc.type = 'sine';
            osc.frequency.setValueAtTime(f, t);
            gain.gain.setValueAtTime(0.11, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
            osc.start(t);
            osc.stop(t + 0.18);
        });
    }

    // Chuẩn hóa chữ đơn / phụ âm / vần không dấu để TTS không bao giờ đọc nhầm sang tiếng Anh
    _normalizeSingleVi(text) {
        const clean = (text || '').trim();
        if (!clean) return '';
        const lower = clean.toLowerCase();

        const singleVowelMap = {
            a: 'âm a',
            e: 'âm e',
            i: 'âm i',
            o: 'âm o',
            u: 'âm u',
            y: 'âm i'
        };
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

        const vMap = window.TV1_PHONETICS && window.TV1_PHONETICS.VOWELS;
        if (vMap && vMap[lower] && vMap[lower].isRhyme) {
            return `vần ${vMap[lower].ttsSound}`;
        }

        return clean;
    }

    _prepareCadenceTexts(beats) {
        if (beats.length === 1) {
            return [this._normalizeSingleVi(beats[0].text)];
        }
        const spoken = beats.map(b => (b.text || '').trim());
        const joined = spoken.join(', ');
        const hasViDiacritic = /[àáảãạăằắẳẵặâầấẩẫậđèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵ]/i.test(joined);
        if (!hasViDiacritic) {
            const vMap = window.TV1_PHONETICS && window.TV1_PHONETICS.VOWELS;
            const lastIdx = spoken.length - 1;
            const lastLower = spoken[lastIdx].toLowerCase();
            if (vMap && vMap[lastLower] && vMap[lastLower].isRhyme) {
                spoken[lastIdx] = `vần ${vMap[lastLower].ttsSound}`;
            } else {
                spoken[0] = this._normalizeSingleVi(spoken[0]);
            }
        }
        return spoken;
    }

    // SHA-1 đồng bộ (UTF-8, 12 ký tự đầu) khớp 100% với tools/extract_phrases.js để tra file MP3 Offline
    _sha1Prefix12(str) {
        const bytes = new TextEncoder().encode(str);
        const words = [];
        for (let i = 0; i < bytes.length; i++) {
            words[i >> 2] = (words[i >> 2] || 0) | (bytes[i] << (24 - (i % 4) * 8));
        }
        const bitLen = bytes.length * 8;
        words[bitLen >> 5] = (words[bitLen >> 5] || 0) | (0x80 << (24 - (bitLen % 32)));
        const lenIdx = (((bitLen + 64) >> 9) << 4) + 15;
        words[lenIdx] = bitLen;

        let h0 = 0x67452301, h1 = 0xefcdab89, h2 = 0x98badcfe, h3 = 0x10325476, h4 = 0xc3d2e1f0;
        const w = new Array(80);
        const rotl = (n, s) => (n << s) | (n >>> (32 - s));

        for (let i = 0; i <= lenIdx; i += 16) {
            let a = h0, b = h1, c = h2, d = h3, e = h4;
            for (let t = 0; t < 80; t++) {
                w[t] = t < 16 ? (words[i + t] || 0) : rotl(w[t - 3] ^ w[t - 8] ^ w[t - 14] ^ w[t - 16], 1);
                let f, k;
                if (t < 20) { f = (b & c) | ((~b) & d); k = 0x5a827999; }
                else if (t < 40) { f = b ^ c ^ d; k = 0x6ed9eba1; }
                else if (t < 60) { f = (b & c) | (b & d) | (c & d); k = 0x8f1bbcdc; }
                else { f = b ^ c ^ d; k = 0xca62c1d6; }
                const temp = (rotl(a, 5) + f + e + k + w[t]) >>> 0;
                e = d; d = c; c = rotl(b, 30) >>> 0; b = a; a = temp;
            }
            h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0;
            h3 = (h3 + d) >>> 0; h4 = (h4 + e) >>> 0;
        }
        return [h0, h1].map(v => v.toString(16).padStart(8, '0')).join('').slice(0, 12);
    }

    /**
     * Đọc một câu / từ liền mạch
     */
    speak(text, { rate = 0.86, onDone } = {}) {
        const clean = this._normalizeSingleVi(text);
        if (!clean) {
            if (onDone) onDone();
            return;
        }
        this.speakCadence([{ text: clean }], { rate, onDone });
    }

    /**
     * Đọc chuỗi nhịp đánh vần LIỀN MẠCH TRONG 1 LUỒNG ÂM THANH DUY NHẤT (예: "cờ, a, ca, sắc, cá")
     * Đồng bộ hóa chính xác vị trí que chỉ bảng `onBeat(beat, index)` theo thời gian thực của giọng đọc!
     */
    speakCadence(beats, { rate = 0.84, onBeat, onDone } = {}) {
        this.init();
        this.stop();
        if (!beats || !beats.length) {
            if (onDone) onDone();
            return;
        }

        const myRun = this.runId;
        this._refreshVoice();
        const spokenTexts = this._prepareCadenceTexts(beats);
        const phrase = spokenTexts.join(', ');

        // Trọng số thời lượng từng nhịp để chia mốc thời gian tự nhiên
        const weights = spokenTexts.map((txt, idx) => Math.max(1.1, txt.length * 0.35) + (idx === spokenTexts.length - 1 ? 0.35 : 0.25));
        const totalWeight = weights.reduce((s, w) => s + w, 0);
        const cumulative = [];
        let acc = 0;
        for (const w of weights) {
            cumulative.push(acc / totalWeight);
            acc += w;
        }

        let lastBeatIdx = -1;
        const triggerBeat = idx => {
            if (myRun !== this.runId || idx <= lastBeatIdx || idx >= beats.length) return;
            lastBeatIdx = idx;
            if (onBeat) onBeat(beats[idx], idx);
        };

        const finish = () => {
            if (myRun !== this.runId) return;
            this._clearTimers();
            if (onDone) onDone();
        };

        const playAudioUrl = (url, playbackRate, onFail) => {
            this.ttsAudio.src = url;
            this.ttsAudio.playbackRate = playbackRate;
            const syncLoop = () => {
                if (myRun !== this.runId) return;
                const dur = this.ttsAudio.duration;
                const cur = this.ttsAudio.currentTime;
                if (dur && isFinite(dur) && dur > 0) {
                    const ratio = cur / dur;
                    for (let i = beats.length - 1; i >= 0; i--) {
                        if (ratio >= cumulative[i] * 0.92) {
                            triggerBeat(i);
                            break;
                        }
                    }
                }
                if (!this.ttsAudio.paused && !this.ttsAudio.ended) {
                    this.rafId = requestAnimationFrame(syncLoop);
                }
            };
            this.ttsAudio.onplay = () => {
                triggerBeat(0);
                this.rafId = requestAnimationFrame(syncLoop);
            };
            this.ttsAudio.onended = () => {
                triggerBeat(beats.length - 1);
                setTimeout(finish, 120);
            };
            this.ttsAudio.onerror = onFail;
            this.ttsAudio.play().catch(onFail);
        };

        const runLiveTts = () => {
            if (myRun !== this.runId) return;
            // 1. Ưu tiên giọng Tiếng Việt nội bộ trên máy (HoaiMy / Siri / Google Tiếng Việt -> Offline 100%, không trễ mạng)
            if ('speechSynthesis' in window && this.viVoice) {
                const utter = new SpeechSynthesisUtterance(phrase);
                utter.voice = this.viVoice;
                utter.lang = this.viVoice.lang || 'vi-VN';
                utter.rate = rate;
                utter.pitch = 1.03;

                // Tính vị trí ký tự bắt đầu của từng nhịp trong chuỗi ghép ', '
                const charStarts = [];
                let pos = 0;
                spokenTexts.forEach(txt => {
                    charStarts.push(pos);
                    pos += txt.length + 2;
                });

                let boundaryUsed = false;
                utter.onboundary = e => {
                    if (myRun !== this.runId || typeof e.charIndex !== 'number') return;
                    for (let i = charStarts.length - 1; i >= 0; i--) {
                        if (e.charIndex >= charStarts[i] - 1) {
                            boundaryUsed = true;
                            triggerBeat(i);
                            break;
                        }
                    }
                };

                // Lịch dự phòng theo nhịp tự nhiên nếu trình duyệt không bắn sự kiện onboundary
                const estTotalMs = Math.max(850, beats.length * (540 / rate));
                triggerBeat(0);
                for (let i = 1; i < beats.length; i++) {
                    const t = setTimeout(() => {
                        if (!boundaryUsed) triggerBeat(i);
                    }, Math.round(cumulative[i] * estTotalMs));
                    this.timers.push(t);
                }

                const guard = setTimeout(finish, estTotalMs + 1800);
                this.timers.push(guard);

                utter.onend = finish;
                utter.onerror = finish;

                try {
                    window.speechSynthesis.speak(utter);
                } catch (_) {
                    finish();
                }
                return;
            }

            // 2. Đọc liền mạch 1 file MP3 duy nhất từ Google TTS khi có mạng (không gọi lẻ 5 request!)
            if (navigator.onLine) {
                const url = `https://translate.googleapis.com/translate_tts?client=gtx&ie=UTF-8&tl=vi&q=${encodeURIComponent(phrase)}`;
                playAudioUrl(
                    url,
                    Math.max(0.8, Math.min(1.05, rate + 0.06)),
                    () => this._fallbackOfflineUtter(phrase, beats, cumulative, rate, triggerBeat, finish)
                );
                return;
            }

            // 3. Dự phòng Offline khi máy không có mạng
            this._fallbackOfflineUtter(phrase, beats, cumulative, rate, triggerBeat, finish);
        };

        // 0. Ưu tiên cao nhất: Kho MP3 Offline vi-VN-HoaiMyNeural đã sinh sẵn trong audio/
        if (window.TV1_AUDIO_HASHES && typeof window.TV1_AUDIO_HASHES.has === 'function') {
            const hash = this._sha1Prefix12(phrase);
            if (window.TV1_AUDIO_HASHES.has(hash)) {
                playAudioUrl(`./audio/${hash}.mp3`, Math.max(0.85, Math.min(1.05, rate + 0.08)), runLiveTts);
                return;
            }
        }

        runLiveTts();
    }

    _fallbackOfflineUtter(phrase, beats, cumulative, rate, triggerBeat, finish) {
        const estTotalMs = Math.max(800, beats.length * 550);
        triggerBeat(0);
        for (let i = 1; i < beats.length; i++) {
            const t = setTimeout(() => triggerBeat(i), Math.round(cumulative[i] * estTotalMs));
            this.timers.push(t);
        }
        if ('speechSynthesis' in window && this.viVoice) {
            try {
                const u = new SpeechSynthesisUtterance(phrase);
                u.voice = this.viVoice;
                u.lang = this.viVoice.lang || 'vi-VN';
                u.rate = rate;
                u.onend = finish;
                u.onerror = finish;
                const guard = setTimeout(finish, estTotalMs + 1200);
                this.timers.push(guard);
                window.speechSynthesis.speak(u);
                return;
            } catch (_) {}
        }
        const endT = setTimeout(finish, estTotalMs);
        this.timers.push(endT);
    }
}

window.teacherAudio = new TeacherAudioEngine();
