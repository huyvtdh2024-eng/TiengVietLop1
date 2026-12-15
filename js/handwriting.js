// BỘ MẪU CHỮ VIẾT THƯỜNG CHUẨN TIỂU HỌC VIỆT NAM (QUYẾT ĐỊNH 31/2002/QĐ-BGDĐT - CỠ VỪA LỚP 1)
// Hệ tọa độ đơn vị ô ly (1 đơn vị = 1 ô ly nhỏ):
// - Đường kẻ ngang 1 (ĐK 1 - dòng kẻ đậm gốc): y = 0
// - Đi lên trên: ĐK 2 (y = -1), ĐK 3 (y = -2), ĐK 4 (y = -3), ĐK 5 (y = -4), ĐK 6 đậm (y = -5)
// - Đi xuống dưới ĐK 1: y = +1, +2 (đáy p, q), +3 (đáy nét khuyết dưới g, y)

(function () {
    // Nội suy đường cong Cubic Bézier mượt
    function cubic(p0, p1, p2, p3, steps = 22) {
        const pts = [];
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const mt = 1 - t;
            const x = mt * mt * mt * p0[0] + 3 * mt * mt * t * p1[0] + 3 * mt * t * t * p2[0] + t * t * t * p3[0];
            const y = mt * mt * mt * p0[1] + 3 * mt * mt * t * p1[1] + 3 * mt * t * t * p2[1] + t * t * t * p3[1];
            pts.push([x, y]);
        }
        return pts;
    }

    function line(p0, p1, steps = 12) {
        const pts = [];
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            pts.push([p0[0] + (p1[0] - p0[0]) * t, p0[1] + (p1[1] - p0[1]) * t]);
        }
        return pts;
    }

    function joinSegs(...segs) {
        const out = [];
        segs.forEach((seg, idx) => {
            if (idx === 0) out.push(...seg);
            else out.push(...seg.slice(1));
        });
        return out;
    }

    // Nét cong kín chuẩn Lớp 1: đặt bút dưới ĐK 3 bên phải, vòng ngược chiều kim đồng hồ khép kín (rộng 1.5 ly, cao 2 ly)
    function closedOval(ox = 0) {
        const cx = ox + 0.75;
        const cy = -1.0;
        const rx = 0.75;
        const ry = 1.0;
        const pts = [];
        const total = 44;
        // Bắt đầu từ góc -35 độ (dưới ĐK 3 bên phải), quay ngược chiều kim đồng hồ đủ 360 độ
        const startRad = -0.62;
        for (let i = 0; i <= total; i++) {
            const a = startRad - (i / total) * Math.PI * 2;
            pts.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
        }
        return pts;
    }

    // Nét móc ngược phải (từ độ cao topY kéo thẳng xuống chạm ĐK 1 rồi móc dừng đúng ở ĐK 2: y = -1)
    function underturnHook(x, topY = -2.0) {
        return joinSegs(
            line([x, topY], [x, -0.45], Math.max(10, Math.round(Math.abs(topY) * 7))),
            cubic([x, -0.45], [x, 0.02], [x + 0.16, 0.02], [x + 0.28, 0.0], 10),
            cubic([x + 0.28, 0.0], [x + 0.42, -0.02], [x + 0.54, -0.48], [x + 0.65, -1.0], 12)
        );
    }

    // Nét hất đầu chữ (đặt bút ở ĐK 2 y = -1, đưa xiên nhẹ lên ĐK 3 y = -2)
    function entryUpstroke(ox = 0) {
        return cubic([ox, -1.0], [ox + 0.16, -1.25], [ox + 0.34, -1.68], [ox + 0.5, -2.0], 12);
    }

    // Nét khuyết trên cao 5 ô ly (đặt bút ở ĐK 2, vươn lên chạm ĐK 6 y = -5, kéo thẳng dọc xuống)
    function upperLoop5Ly(ox = 0, endY = 0.0) {
        const stemX = ox + 0.45;
        return joinSegs(
            cubic([ox + 0.08, -1.0], [ox + 0.55, -1.85], [ox + 1.18, -3.15], [ox + 1.12, -4.15], 18),
            cubic([ox + 1.12, -4.15], [ox + 1.08, -4.78], [ox + 0.88, -5.0], [ox + 0.72, -5.0], 12),
            cubic([ox + 0.72, -5.0], [ox + 0.52, -5.0], [stemX, -4.55], [stemX, -3.7], 12),
            line([stemX, -3.7], [stemX, endY], 18)
        );
    }

    // Nét khuyết dưới kéo xuống 3 ô ly dưới ĐK 1 (y = +3.0), vòng cắt tại ĐK 1 đưa lên ĐK 2
    function lowerLoop3Ly(stemX) {
        return joinSegs(
            line([stemX, -2.0], [stemX, 1.9], 18),
            cubic([stemX, 1.9], [stemX, 2.68], [stemX - 0.22, 3.0], [stemX - 0.42, 3.0], 12),
            cubic([stemX - 0.42, 3.0], [stemX - 0.68, 3.0], [stemX - 0.78, 2.45], [stemX - 0.68, 1.75], 12),
            cubic([stemX - 0.68, 1.75], [stemX - 0.55, 0.95], [stemX - 0.12, 0.18], [stemX + 0.55, -1.0], 16)
        );
    }

    // Nét móc hai đầu (rộng 1.15 ly ở bụng, kết thúc bằng móc ngược dừng tại ĐK 2)
    function doubleHookArch(startX) {
        const rightX = startX + 1.12;
        return joinSegs(
            cubic([startX, -1.22], [startX + 0.12, -1.78], [startX + 0.38, -2.0], [startX + 0.62, -2.0], 12),
            cubic([startX + 0.62, -2.0], [startX + 0.92, -2.0], [rightX, -1.75], [rightX, -1.35], 10),
            underturnHook(rightX, -1.35)
        );
    }

    // Dấu phụ chữ cái: dấu mũ (^), dấu á (˘), nét râu (ơ, ư)
    function circumflexStroke(cx, baseY = -2.28) {
        return joinSegs(
            line([cx - 0.34, baseY], [cx, baseY - 0.42], 8),
            line([cx, baseY - 0.42], [cx + 0.34, baseY], 8)
        );
    }

    function breveStroke(cx, baseY = -2.62) {
        return cubic([cx - 0.35, baseY], [cx - 0.16, baseY + 0.34], [cx + 0.16, baseY + 0.34], [cx + 0.35, baseY], 14);
    }

    function hornStroke(hx, hy = -2.0) {
        return cubic([hx, hy - 0.08], [hx + 0.32, hy - 0.32], [hx + 0.34, hy + 0.12], [hx + 0.04, hy + 0.25], 14);
    }

    function dotStroke(cx, cy, r = 0.08) {
        const pts = [];
        for (let i = 0; i <= 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
        }
        return pts;
    }

    // BẢNG ĐỊNH NGHĨA 29 CHỮ CÁI VIẾT THƯỜNG CHUẨN QĐ-31
    const BASE_GLYPHS = {
        'o': () => ({
            width: 1.65, anchorX: 0.75, hasHat: false,
            strokes: [closedOval(0)]
        }),
        'ô': () => ({
            width: 1.65, anchorX: 0.75, hasHat: true,
            strokes: [closedOval(0), circumflexStroke(0.75)]
        }),
        'ơ': () => ({
            width: 1.72, anchorX: 0.75, hasHat: false,
            strokes: [closedOval(0), hornStroke(1.36, -1.92)]
        }),
        'a': () => ({
            width: 2.15, anchorX: 0.75, hasHat: false,
            strokes: [closedOval(0), underturnHook(1.5, -2.0)]
        }),
        'ă': () => ({
            width: 2.15, anchorX: 0.75, hasHat: true,
            strokes: [closedOval(0), underturnHook(1.5, -2.0), breveStroke(0.75)]
        }),
        'â': () => ({
            width: 2.15, anchorX: 0.75, hasHat: true,
            strokes: [closedOval(0), underturnHook(1.5, -2.0), circumflexStroke(0.75)]
        }),
        'c': () => {
            const pts = joinSegs(
                cubic([1.36, -1.55], [1.22, -1.88], [0.98, -2.0], [0.74, -2.0], 10),
                cubic([0.74, -2.0], [0.28, -2.0], [0.0, -1.58], [0.0, -1.0], 12),
                cubic([0.0, -1.0], [0.0, -0.4], [0.28, 0.0], [0.76, 0.0], 12),
                cubic([0.76, 0.0], [1.08, 0.0], [1.32, -0.25], [1.46, -0.68], 10)
            );
            return { width: 1.55, anchorX: 0.75, hasHat: false, strokes: [pts] };
        },
        'e': () => {
            const pts = joinSegs(
                cubic([0.08, -0.35], [0.58, -0.62], [1.32, -1.12], [1.32, -1.58], 14),
                cubic([1.32, -1.58], [1.32, -1.88], [1.05, -2.0], [0.78, -2.0], 10),
                cubic([0.78, -2.0], [0.3, -2.0], [0.04, -1.55], [0.04, -1.0], 12),
                cubic([0.04, -1.0], [0.04, -0.38], [0.34, 0.0], [0.8, 0.0], 12),
                cubic([0.8, 0.0], [1.12, 0.0], [1.34, -0.24], [1.48, -0.65], 10)
            );
            return { width: 1.55, anchorX: 0.78, hasHat: false, strokes: [pts] };
        },
        'ê': () => {
            const base = BASE_GLYPHS['e']();
            base.hasHat = true;
            base.strokes.push(circumflexStroke(0.78));
            return base;
        },
        'i': () => ({
            width: 1.15, anchorX: 0.5, hasHat: true,
            strokes: [entryUpstroke(0), underturnHook(0.5, -2.0), dotStroke(0.5, -2.45)]
        }),
        'u': () => {
            const cup = joinSegs(
                line([0.5, -2.0], [0.5, -0.52], 12),
                cubic([0.5, -0.52], [0.5, 0.0], [0.78, 0.0], [1.05, 0.0], 10),
                cubic([1.05, 0.0], [1.42, 0.0], [1.68, -0.6], [1.75, -1.2], 10),
                line([1.75, -1.2], [1.75, -2.0], 8)
            );
            return {
                width: 2.4, anchorX: 1.12, hasHat: false,
                strokes: [entryUpstroke(0), cup, underturnHook(1.75, -2.0)]
            };
        },
        'ư': () => {
            const base = BASE_GLYPHS['u']();
            base.strokes.push(hornStroke(1.78, -1.95));
            return base;
        },
        't': () => ({
            width: 1.18, anchorX: 0.5, hasHat: false,
            strokes: [
                entryUpstroke(0),
                underturnHook(0.5, -3.0),
                line([0.12, -2.0], [0.92, -2.0], 8)
            ]
        }),
        'd': () => ({
            width: 2.15, anchorX: 0.75, hasHat: false,
            strokes: [closedOval(0), underturnHook(1.5, -4.0)]
        }),
        'đ': () => ({
            width: 2.15, anchorX: 0.75, hasHat: false,
            strokes: [closedOval(0), underturnHook(1.5, -4.0), line([1.12, -3.0], [1.88, -3.0], 8)]
        }),
        'n': () => {
            const leftArch = joinSegs(
                cubic([0.05, -1.48], [0.16, -1.85], [0.36, -2.0], [0.54, -2.0], 10),
                cubic([0.54, -2.0], [0.72, -2.0], [0.82, -1.8], [0.82, -1.45], 8),
                line([0.82, -1.45], [0.82, 0.0], 12)
            );
            return {
                width: 2.58, anchorX: 1.3, hasHat: false,
                strokes: [leftArch, doubleHookArch(0.82)]
            };
        },
        'm': () => {
            const arch1 = joinSegs(
                cubic([0.05, -1.48], [0.16, -1.85], [0.36, -2.0], [0.54, -2.0], 10),
                cubic([0.54, -2.0], [0.72, -2.0], [0.82, -1.8], [0.82, -1.45], 8),
                line([0.82, -1.45], [0.82, 0.0], 12)
            );
            const arch2 = joinSegs(
                cubic([0.82, -1.22], [0.94, -1.78], [1.18, -2.0], [1.4, -2.0], 10),
                cubic([1.4, -2.0], [1.68, -2.0], [1.88, -1.75], [1.88, -1.35], 10),
                line([1.88, -1.35], [1.88, 0.0], 12)
            );
            return {
                width: 3.65, anchorX: 1.85, hasHat: false,
                strokes: [arch1, arch2, doubleHookArch(1.88)]
            };
        },
        'l': () => {
            const pts = joinSegs(
                upperLoop5Ly(0, -0.48),
                cubic([0.45, -0.48], [0.45, 0.0], [0.68, 0.0], [0.84, 0.0], 10),
                cubic([0.84, 0.0], [1.04, 0.0], [1.2, -0.48], [1.32, -1.0], 10)
            );
            return { width: 1.38, anchorX: 0.65, hasHat: false, strokes: [pts] };
        },
        'b': () => {
            const pts = joinSegs(
                upperLoop5Ly(0, -0.55),
                cubic([0.45, -0.55], [0.45, 0.0], [0.76, 0.0], [1.06, 0.0], 10),
                cubic([1.06, 0.0], [1.48, 0.0], [1.68, -0.52], [1.68, -1.15], 12),
                cubic([1.68, -1.15], [1.68, -1.72], [1.52, -1.98], [1.34, -1.95], 10),
                cubic([1.34, -1.95], [1.18, -1.9], [1.16, -1.6], [1.36, -1.55], 10),
                cubic([1.36, -1.55], [1.54, -1.52], [1.7, -1.62], [1.86, -1.75], 8)
            );
            return { width: 1.9, anchorX: 1.0, hasHat: false, strokes: [pts] };
        },
        'h': () => ({
            width: 2.22, anchorX: 1.0, hasHat: false,
            strokes: [upperLoop5Ly(0, 0.0), doubleHookArch(0.45)]
        }),
        'k': () => {
            const knot = joinSegs(
                cubic([0.45, -1.15], [0.62, -1.75], [0.95, -2.0], [1.25, -2.0], 12),
                cubic([1.25, -2.0], [1.54, -2.0], [1.66, -1.72], [1.56, -1.42], 10),
                cubic([1.56, -1.42], [1.44, -1.1], [1.02, -0.92], [0.82, -1.04], 10),
                cubic([0.82, -1.04], [0.72, -1.12], [0.85, -1.24], [1.08, -1.05], 8),
                cubic([1.08, -1.05], [1.34, -0.85], [1.44, -0.52], [1.48, -0.25], 10),
                cubic([1.48, -0.25], [1.54, 0.0], [1.7, 0.0], [1.82, 0.0], 8),
                cubic([1.82, 0.0], [1.96, 0.0], [2.06, -0.48], [2.16, -1.0], 10)
            );
            return {
                width: 2.18, anchorX: 1.0, hasHat: false,
                strokes: [upperLoop5Ly(0, 0.0), knot]
            };
        },
        'g': () => ({
            width: 2.08, anchorX: 0.75, hasHat: false, hasDescender: true,
            strokes: [closedOval(0), lowerLoop3Ly(1.5)]
        }),
        'y': () => {
            const cup = joinSegs(
                line([0.5, -2.0], [0.5, -0.52], 12),
                cubic([0.5, -0.52], [0.5, 0.0], [0.78, 0.0], [1.05, 0.0], 10),
                cubic([1.05, 0.0], [1.42, 0.0], [1.68, -0.6], [1.75, -1.2], 10),
                line([1.75, -1.2], [1.75, -2.0], 8)
            );
            return {
                width: 2.32, anchorX: 1.12, hasHat: false, hasDescender: true,
                strokes: [entryUpstroke(0), cup, lowerLoop3Ly(1.75)]
            };
        },
        'p': () => ({
            width: 2.28, anchorX: 1.1, hasHat: false, hasDescender: true,
            strokes: [
                entryUpstroke(0),
                line([0.5, -2.0], [0.5, 2.0], 18),
                doubleHookArch(0.5)
            ]
        }),
        'q': () => ({
            width: 2.08, anchorX: 0.75, hasHat: false, hasDescender: true,
            strokes: [
                closedOval(0),
                joinSegs(
                    line([1.5, -2.0], [1.5, 2.0], 18),
                    line([1.5, 2.0], [2.05, -1.0], 14)
                )
            ]
        }),
        'r': () => {
            const pts = joinSegs(
                cubic([0.05, 0.0], [0.28, -0.75], [0.68, -1.78], [0.68, -2.18], 14),
                cubic([0.68, -2.18], [0.68, -2.35], [0.46, -2.32], [0.46, -2.08], 10),
                cubic([0.46, -2.08], [0.46, -1.88], [0.95, -1.95], [1.22, -1.92], 10),
                underturnHook(1.22, -1.92)
            );
            return { width: 1.9, anchorX: 0.9, hasHat: false, strokes: [pts] };
        },
        's': () => {
            const pts = joinSegs(
                cubic([0.05, 0.0], [0.35, -0.75], [0.82, -1.78], [0.82, -2.18], 14),
                cubic([0.82, -2.18], [0.82, -2.35], [0.58, -2.32], [0.58, -2.06], 10),
                cubic([0.58, -2.06], [0.58, -1.82], [1.46, -1.55], [1.46, -0.82], 14),
                cubic([1.46, -0.82], [1.46, -0.25], [1.12, 0.0], [0.76, 0.0], 12),
                cubic([0.76, 0.0], [0.5, 0.0], [0.36, -0.22], [0.44, -0.52], 10)
            );
            return { width: 1.58, anchorX: 0.8, hasHat: false, strokes: [pts] };
        },
        'v': () => {
            const pts = joinSegs(
                cubic([0.05, -1.48], [0.16, -1.85], [0.36, -2.0], [0.52, -2.0], 10),
                cubic([0.52, -2.0], [0.68, -2.0], [0.78, -1.75], [0.78, -1.35], 8),
                cubic([0.78, -1.35], [0.78, -0.45], [0.94, 0.0], [1.22, 0.0], 12),
                cubic([1.22, 0.0], [1.54, 0.0], [1.72, -0.62], [1.72, -1.32], 12),
                cubic([1.72, -1.32], [1.72, -1.78], [1.56, -1.98], [1.38, -1.95], 10),
                cubic([1.38, -1.95], [1.22, -1.9], [1.2, -1.6], [1.4, -1.55], 10),
                cubic([1.4, -1.55], [1.58, -1.52], [1.74, -1.64], [1.88, -1.76], 8)
            );
            return { width: 1.92, anchorX: 1.15, hasHat: false, strokes: [pts] };
        },
        'x': () => {
            // Hai nét cong chạm lưng nhau chuẩn Tiểu học )(
            const leftBack = joinSegs(
                cubic([0.12, -1.55], [0.26, -1.88], [0.48, -2.0], [0.7, -2.0], 10),
                cubic([0.7, -2.0], [0.98, -2.0], [1.14, -1.55], [1.14, -1.0], 12),
                cubic([1.14, -1.0], [1.14, -0.42], [0.96, 0.0], [0.68, 0.0], 12),
                cubic([0.68, 0.0], [0.42, 0.0], [0.22, -0.22], [0.12, -0.55], 10)
            );
            const rightBack = joinSegs(
                cubic([2.14, -1.55], [2.0, -1.88], [1.78, -2.0], [1.56, -2.0], 10),
                cubic([1.56, -2.0], [1.28, -2.0], [1.14, -1.55], [1.14, -1.0], 12),
                cubic([1.14, -1.0], [1.14, -0.42], [1.3, 0.0], [1.58, 0.0], 12),
                cubic([1.58, 0.0], [1.86, 0.0], [2.04, -0.22], [2.16, -0.58], 10)
            );
            return { width: 2.26, anchorX: 1.14, hasHat: false, strokes: [leftBack, rightBack] };
        }
    };

    // Tách 1 ký tự Tiếng Việt có dấu thanh thành { baseChar, toneId }
    const TONE_MARKS_MAP = {
        '\u0300': 'huyen',
        '\u0301': 'sac',
        '\u0309': 'hoi',
        '\u0303': 'nga',
        '\u0323': 'nang'
    };

    function splitCharAndTone(ch) {
        const nfd = ch.toLowerCase().normalize('NFD');
        let tone = null;
        let stripped = '';
        for (const c of nfd) {
            if (TONE_MARKS_MAP[c]) tone = TONE_MARKS_MAP[c];
            else stripped += c;
        }
        return { base: stripped.normalize('NFC'), tone };
    }

    function buildToneStroke(tone, cx, hasHat) {
        const topBase = hasHat ? -2.85 : -2.28;
        const shiftX = hasHat ? 0.16 : 0;
        const x = cx + shiftX;

        if (tone === 'huyen') {
            return line([x - 0.22, topBase - 0.36], [x + 0.16, topBase], 8);
        }
        if (tone === 'sac') {
            return line([x + 0.24, topBase - 0.38], [x - 0.14, topBase], 8);
        }
        if (tone === 'hoi') {
            return joinSegs(
                cubic([x - 0.12, topBase - 0.42], [x + 0.18, topBase - 0.46], [x + 0.2, topBase - 0.18], [x, topBase - 0.12], 12),
                line([x, topBase - 0.12], [x - 0.02, topBase + 0.02], 5)
            );
        }
        if (tone === 'nga') {
            return cubic([x - 0.26, topBase - 0.12], [x - 0.06, topBase - 0.42], [x + 0.08, topBase + 0.08], [x + 0.28, topBase - 0.26], 14);
        }
        if (tone === 'nang') {
            return dotStroke(cx, 0.42, 0.08);
        }
        return null;
    }

    /**
     * Xây dựng danh sách nét viết thường chuẩn QĐ-31 cho cả chữ/tiếng/từ (vd: "a", "bà", "ghế", "nghé", "ba ba")
     */
    function buildHandwritingPaths(text) {
        const clean = (text || '').trim().toLowerCase().normalize('NFC');
        const allStrokes = [];
        let cursorX = 0;
        let hasDescender = false;

        for (const ch of clean) {
            if (ch === ' ') {
                cursorX += 1.25;
                continue;
            }
            const { base, tone } = splitCharAndTone(ch);
            const maker = BASE_GLYPHS[base];
            if (!maker) continue;

            const glyph = maker();
            if (glyph.hasDescender) hasDescender = true;

            // Dịch chuyển toàn bộ nét của chữ sang vị trí cursorX
            const pendingTone = tone ? buildToneStroke(tone, cursorX + glyph.anchorX, glyph.hasHat) : null;
            glyph.strokes.forEach(st => {
                allStrokes.push(st.map(([px, py]) => [px + cursorX, py]));
            });
            if (pendingTone) {
                allStrokes.push(pendingTone);
            }
            cursorX += glyph.width + 0.08;
        }

        return {
            strokes: allStrokes,
            totalWidthUnits: Math.max(1.5, cursorX - 0.08),
            hasDescender
        };
    }

    /**
     * Tạo thẻ SVG nhỏ hiển thị chữ viết thường trên lưới ô ly (dùng cho Thẻ chữ mới ở Hoạt động 1)
     */
    function createMiniOlySvg(text) {
        const data = buildHandwritingPaths(text);
        const unit = 16; // 1 ô ly = 16px trong khung mẫu nhỏ
        const padX = 16;
        const topUnits = 5.4;
        const botUnits = data.hasDescender ? 3.4 : 1.0;
        const widthPx = Math.max(96, Math.round(data.totalWidthUnits * unit + padX * 2));
        const heightPx = Math.round((topUnits + botUnits) * unit);
        const baseLineY = Math.round(topUnits * unit);
        const startX = Math.round((widthPx - data.totalWidthUnits * unit) / 2);

        let gridLines = '';
        for (let ly = -5; ly <= (data.hasDescender ? 3 : 0); ly++) {
            const y = baseLineY + ly * unit;
            const isBold = ly === 0 || ly === -5;
            gridLines += `<line x1="0" y1="${y}" x2="${widthPx}" y2="${y}" stroke="${isBold ? '#38bdf8' : '#bae6fd'}" stroke-width="${isBold ? 1.6 : 0.9}" />`;
        }
        for (let gx = 0; gx <= widthPx; gx += unit) {
            gridLines += `<line x1="${gx}" y1="0" x2="${gx}" y2="${heightPx}" stroke="#e0f2fe" stroke-width="0.8" />`;
        }

        let pathsHtml = '';
        data.strokes.forEach(st => {
            const d = st.map(([ux, uy], i) => {
                const x = (startX + ux * unit).toFixed(1);
                const y = (baseLineY + uy * unit).toFixed(1);
                return `${i === 0 ? 'M' : 'L'}${x} ${y}`;
            }).join(' ');
            pathsHtml += `<path d="${d}" fill="none" stroke="#1d4ed8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />`;
        });

        return `<svg width="${widthPx}" height="${heightPx}" viewBox="0 0 ${widthPx} ${heightPx}" style="border-radius:10px; border:2px solid #7dd3fc; background:#ffffff; display:block; margin:6px auto 0 auto;">${gridLines}${pathsHtml}</svg>`;
    }

    window.TV1_HANDWRITING = {
        buildHandwritingPaths,
        createMiniOlySvg
    };
})();
