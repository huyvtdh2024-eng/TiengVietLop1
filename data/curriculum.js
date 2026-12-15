// HỢP NHẤT TOÀN BỘ CHƯƠNG TRÌNH SGK TIẾNG VIỆT LỚP 1 - BỘ "KẾT NỐI TRI THỨC VỚI CUỘC SỐNG"
// Bao gồm: Tập 1 - Học Âm (Bài 1..30) + Tập 1 - Học Vần (Bài 31..83) + Tập 2 (Vần mở rộng & 8 Chủ điểm)

window.TV1_DATA = {
    CONSONANTS: window.TV1_PHONETICS.CONSONANTS,
    VOWELS: window.TV1_PHONETICS.VOWELS,
    TONES: window.TV1_PHONETICS.TONES,
    SECTIONS: [
        { id: 'all', label: '📚 Tất cả' },
        { id: 'tap1-am', label: '🔤 Tập 1: Học Âm (Bài 1–30)' },
        { id: 'tap1-van', label: '🧩 Tập 1: Học Vần (Bài 31–83)' },
        { id: 'tap2', label: '📖 Tập 2: Vần khó & 8 Chủ điểm' }
    ],
    LESSONS: [].concat(
        window.TV1_LESSONS_TAP1_AM || [],
        window.TV1_LESSONS_TAP1_VAN || [],
        window.TV1_LESSONS_TAP2 || []
    )
};
