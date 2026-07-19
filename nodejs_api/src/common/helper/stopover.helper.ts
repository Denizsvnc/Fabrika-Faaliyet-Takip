import { duruslarConfig } from "../../Database/exportDatabase";

const duruslar: Durus[] = duruslarConfig;

export interface Durus {
    Baslangic: string;
    Bitis: string;
    DurusNedeni: string;
}
export const getDurusNedeni = (date: Date): string | null => {
    const currentSeconds =
        date.getHours() * 3600 +
        date.getMinutes() * 60 +
        date.getSeconds();

    const durus = duruslar.find((d) => {
        const [bh = 0, bm = 0, bs = 0] = d.Baslangic.split(":").map(Number);
        const [eh = 0, em = 0, es = 0] = d.Bitis.split(":").map(Number);

        const baslangic = bh * 3600 + bm * 60 + bs;
        const bitis = eh * 3600 + em * 60 + es;

        return currentSeconds >= baslangic && currentSeconds <= bitis;
    });

    return durus?.DurusNedeni ?? null;
};