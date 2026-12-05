// Find the artwork's real dominant colour (and a second one) and tint the hover panel with them.
// Pixels are grouped into 36 hue bands weighted by how vivid and bright they are; the strongest band
// gives the accent, the next distinct band gives the gradient partner.
export const toHsl = (r: number, g: number, b: number) => {
    r /= 255; g /= 255; b /= 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
    const l = (mx + mn) / 2;
    let h = 0;
    if (d) {
        if (mx === r) h = ((g - b) / d) % 6;
        else if (mx === g) h = (b - r) / d + 2;
        else h = (r - g) / d + 4;
        h *= 60;
        if (h < 0) h += 360;
    }
    const sat = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
    return { h, s: sat, l };
};

export function tintFromImage(img: HTMLImageElement, card: HTMLElement) {
    try {
        if (card.dataset.tinted) return;

        const size = 48;
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = size;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, size, size);
        const data = ctx.getImageData(0, 0, size, size).data;

        const BINS = 36;
        const weight = new Array(BINS).fill(0);
        const sum = Array.from({ length: BINS }, () => [0, 0, 0, 0]); // r, g, b, weight
        let totalW = 0;
        let whiteN = 0, chromaN = 0;

        for (let i = 0; i < data.length; i += 4) {
            const R = data[i], G = data[i + 1], B = data[i + 2];
            const { h, s, l } = toHsl(R, G, B);
            const mxc = Math.max(R, G, B), mnc = Math.min(R, G, B);
            // white-ish: bright and almost no colour (white / very light grey backgrounds)
            if (l > 0.78 && (mxc ? (mxc - mnc) / mxc : 0) < 0.12) whiteN++;
            if (l < 0.1 || l > 0.93 || s < 0.22) continue; // skip near-black, near-white and grey pixels
            chromaN++;
            const w = s * (1 - Math.abs(l - 0.5) * 1.4); // vivid, mid-tone pixels count most
            const bin = Math.floor(h / 10) % BINS;
            weight[bin] += w;
            sum[bin][0] += R * w; sum[bin][1] += G * w; sum[bin][2] += B * w; sum[bin][3] += w;
            totalW += w;
        }

        const pixels = size * size;

        // mostly white artwork: the white IS its colour, so use a clean white scheme
        if (whiteN > chromaN && whiteN > pixels * 0.35) {
            const set = (k: string, v: string) => card.style.setProperty(k, v);
            set('--tint', 'hsl(220 12% 90%)');
            set('--tint-2', 'hsl(0 0% 100%)');
            set('--tint-light', 'hsl(0 0% 96%)');
            set('--tint-dark', 'hsl(225 10% 8%)');
            set('--btn-1', 'hsl(0 0% 99%)');
            set('--btn-2', 'hsl(220 14% 82%)');
            set('--btn-text', '#0a0c14');
            card.dataset.tinted = '1';
            return;
        }

        // artwork with almost no colour (greys, black): keep the panel neutral
        if (totalW < pixels * 0.02) {
            card.style.setProperty('--tint', 'hsl(36 10% 70%)');
            card.style.setProperty('--tint-2', 'hsl(36 10% 82%)');
            card.style.setProperty('--tint-light', 'hsl(36 12% 88%)');
            card.style.setProperty('--tint-dark', 'hsl(36 8% 8%)');
            card.style.setProperty('--btn-1', 'hsl(36 12% 52%)');
            card.style.setProperty('--btn-2', 'hsl(36 12% 38%)');
            card.style.setProperty('--btn-text', '#fff');
            card.dataset.tinted = '1';
            return;
        }

        // smoothed score per band (neighbours help), strongest band wins
        const score = weight.map((w, i) => w + 0.6 * (weight[(i + BINS - 1) % BINS] + weight[(i + 1) % BINS]));
        const top = score.indexOf(Math.max(...score));

        const cluster = (centre: number) => {
            let r = 0, g = 0, b = 0, w = 0;
            for (const d of [-1, 0, 1]) {
                const s = sum[(centre + d + BINS) % BINS];
                r += s[0]; g += s[1]; b += s[2]; w += s[3];
            }
            return toHsl(r / w, g / w, b / w);
        };

        const main = cluster(top);

        // second colour: strongest band at least 40° away, if it is a real part of the picture
        let second = -1, secondScore = 0;
        score.forEach((sc, i) => {
            const dist = Math.min(Math.abs(i - top), BINS - Math.abs(i - top));
            if (dist >= 4 && sc > secondScore) { second = i; secondScore = sc; }
        });
        const partner = second >= 0 && secondScore >= score[top] * 0.45
            ? cluster(second)
            : { h: (main.h + 24) % 360, s: main.s, l: main.l };

        const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
        const hs = Math.round(main.h);
        const sMain = Math.round(clamp(main.s, 0.5, 0.88) * 100);
        const lMain = Math.round(clamp(main.l, 0.5, 0.62) * 100);
        const h2 = Math.round(partner.h);
        const s2 = Math.round(clamp(partner.s, 0.5, 0.9) * 100);
        const l2 = Math.round(clamp(partner.l, 0.52, 0.66) * 100);

        card.style.setProperty('--tint', `hsl(${hs} ${sMain}% ${lMain}%)`);
        card.style.setProperty('--tint-2', `hsl(${h2} ${s2}% ${l2}%)`);
        card.style.setProperty('--tint-light', `hsl(${hs} ${Math.min(sMain + 10, 95)}% 82%)`);
        card.style.setProperty('--tint-dark', `hsl(${hs} ${Math.round(sMain * 0.4)}% 8%)`);
        card.style.setProperty('--btn-1', `hsl(${hs} ${Math.min(sMain + 6, 92)}% ${Math.max(lMain - 8, 42)}%)`);
        card.style.setProperty('--btn-2', `hsl(${h2} ${Math.min(s2 + 4, 92)}% ${Math.max(l2 - 18, 36)}%)`);
        card.style.setProperty('--btn-text', '#fff');
        card.dataset.tinted = '1';
    } catch {
        /* keep the neutral default */
    }
}

