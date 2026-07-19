// Tablo 1: Operatörlerin ham üretim kayıtları
export interface UretimKaydi {
    kayitNo: number;
    baslangic: string; // ISO String veya DateTime formatı (Örn: "2020-05-23T08:30:00")
    bitis: string;
    statu: 'URETIM';
    durusNedeni?: string | null; // Sadece mola dışı manuel duruşlarda veya opsiyonel durumlarda dolu gelir
}

// Tablo 2: Fabrikadaki standart mola saatleri
export interface StandartDurus {
    baslangic: string; // .NET TimeSpan string olarak serileşir (Örn: "10:00:00")
    bitis: string;
    durusNedeni: string;
}

// Tablo 3: Algoritmanın zaman aralıklarını kesiştirip böldüğü nihai çıktı
export interface SonucKaydi {
    kayitNo: number;
    baslangic: string;
    bitis: string;
    toplamSure: string; // "hh:mm:ss" formatında backend'den hesaplanıp gelen string
    statu: 'URETIM' | 'DURUS';
    durusNedeni?: string | null;
}

// GET /api/data endpoint'inden dönecek toplu paketin (Response) tipi
export interface ApiResponseData {
    tablo1Uretimler: UretimKaydi[];
    tablo2Duruslar: StandartDurus[];
    tablo3Sonuclar: SonucKaydi[];
}