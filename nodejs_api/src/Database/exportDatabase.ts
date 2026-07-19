import fs from "fs";
import path from "path";

const dbPath = path.join(__dirname, "mockData.json");

let config = { Uretimler: [] as any[], Duruslar: [] as any[] };

try {
    const fileContent = fs.readFileSync(dbPath, "utf-8");
    config = JSON.parse(fileContent);
} catch (error) {
    console.error("Veritabanı okunamadı:", error);
}

export const durusKayitlari = config.Uretimler;
export const getSonKayitNo = () => durusKayitlari.at(-1)?.KayitNo ?? 0;
export const duruslarConfig = config.Duruslar;

export const saveDatabase = () => {
    try {
        fs.writeFileSync(dbPath, JSON.stringify({
            Uretimler: durusKayitlari,
            Duruslar: duruslarConfig
        }, null, 2), "utf-8");
    } catch (error) {
        console.error("Veritabanı kaydedilemedi:", error);
    }
};