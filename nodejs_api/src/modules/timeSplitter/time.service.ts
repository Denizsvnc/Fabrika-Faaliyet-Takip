import type { createEvent, standardStance, resultRecord } from "./time.types";
import { getSonKayitNo, durusKayitlari, duruslarConfig, saveDatabase } from "../../Database/exportDatabase";
import { getDurusNedeni } from "../../common/helper/stopover.helper";
import { hesaplaTimeline } from "../../common/helper/timelineSplitter.helper";

export const createEvents = async (data: createEvent) => {
    const newData = data;
    const kayitNo = getSonKayitNo() + 1;

    const bitisTarihi = new Date(newData.Bitis);
    const otomatikNeden = getDurusNedeni(bitisTarihi);

    const finalDurusNedeni = otomatikNeden || newData.DurusNedeni;

    const finalStatu = finalDurusNedeni ? "DURUS" : (newData.Statu || "URETIM");

    const datam = {
        KayitNo: kayitNo,
        Baslangic: newData.Baslangic,
        Bitis: newData.Bitis,
        Statu: finalStatu,
        DurusNedeni: finalDurusNedeni || null
    };

    durusKayitlari.push(datam as any);
    saveDatabase();
    return datam;
}

export const getTimelineData = async () => {
    const tablo3Sonuclar = hesaplaTimeline(durusKayitlari as any, duruslarConfig);

    return {
        tablo1Uretimler: durusKayitlari,
        tablo2Duruslar: duruslarConfig,
        tablo3Sonuclar: tablo3Sonuclar
    };
};