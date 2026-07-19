import type { Durus } from "./stopover.helper";

export interface UretimKaydi {
    KayitNo: number;
    Baslangic: string; // ISO formati alacak
    Bitis: string;
    Statu: string;
    DurusNedeni: string | null;
}

export interface SonucKaydi {
    KayitNo: number;
    Baslangic: string;
    Bitis: string;
    ToplamSure: string;
    Statu: string;
    DurusNedeni: string | null;
}

const parseTimeStr = (timeStr: string) => {
    const [h, m, s] = timeStr.split(':').map(Number);
    return { h: h || 0, m: m || 0, s: s || 0 };
}

const formatDuration = (ms: number): string => {
    const totalSeconds = Math.floor(ms / 1000);
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;

    const pad = (n: number) => n.toString().padStart(2, '0');
    return `${pad(h)}:${pad(m)}:${pad(s)}`;
}

const formatISO = (d: Date): string => {
    const pad = (n: number) => n.toString().padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

export const hesaplaTimeline = (uretimler: UretimKaydi[], duruslar: Durus[]): SonucKaydi[] => {
    const sonucListesi: SonucKaydi[] = [];

    for (const uretim of uretimler) {
        if (!uretim.Baslangic || !uretim.Bitis) continue;

        const uretimBaslangic = new Date(uretim.Baslangic);
        const uretimBitis = new Date(uretim.Bitis);

        const baseDate = new Date(uretimBaslangic);
        baseDate.setHours(0, 0, 0, 0);

        const oGununMolalari = duruslar.map(d => {
            const bas = parseTimeStr(d.Baslangic);
            const bit = parseTimeStr(d.Bitis);

            const mBaslangic = new Date(baseDate);
            mBaslangic.setHours(bas.h, bas.m, bas.s, 0);

            const mBitis = new Date(baseDate);
            mBitis.setHours(bit.h, bit.m, bit.s, 0);

            return {
                Baslangic: mBaslangic,
                Bitis: mBitis,
                DurusNedeni: d.DurusNedeni
            };
        }).filter(m => m.Baslangic.getTime() < uretimBitis.getTime() && m.Bitis.getTime() > uretimBaslangic.getTime())
            .sort((a, b) => a.Baslangic.getTime() - b.Baslangic.getTime());

        const defaultStatu = !uretim.DurusNedeni ? "URETIM" : "DURUS";

        const createSonuc = (kayitNo: number, bas: Date, bit: Date, statu: string, neden: string | null): SonucKaydi => {
            const sureMs = bit.getTime() - bas.getTime();
            return {
                KayitNo: kayitNo,
                Baslangic: formatISO(bas),
                Bitis: formatISO(bit),
                ToplamSure: formatDuration(sureMs),
                Statu: statu,
                DurusNedeni: neden
            };
        };

        if (oGununMolalari.length === 0) {
            sonucListesi.push(createSonuc(uretim.KayitNo, uretimBaslangic, uretimBitis, defaultStatu, uretim.DurusNedeni));
            continue;
        }

        let gecerliZaman = new Date(uretimBaslangic);

        for (const mola of oGununMolalari) {
            if (mola.Baslangic.getTime() > gecerliZaman.getTime()) {
                sonucListesi.push(createSonuc(uretim.KayitNo, gecerliZaman, mola.Baslangic, defaultStatu, uretim.DurusNedeni));
            }

            const molaBasKirpik = mola.Baslangic.getTime() < gecerliZaman.getTime() ? gecerliZaman : mola.Baslangic;
            const molaBitKirpik = mola.Bitis.getTime() > uretimBitis.getTime() ? uretimBitis : mola.Bitis;

            if (molaBitKirpik.getTime() > molaBasKirpik.getTime()) {
                sonucListesi.push(createSonuc(uretim.KayitNo, molaBasKirpik, molaBitKirpik, "DURUS", mola.DurusNedeni));
            }

            gecerliZaman = mola.Bitis;
        }

        if (gecerliZaman.getTime() < uretimBitis.getTime()) {
            sonucListesi.push(createSonuc(uretim.KayitNo, gecerliZaman, uretimBitis, defaultStatu, uretim.DurusNedeni));
        }
    }

    return sonucListesi;
};
