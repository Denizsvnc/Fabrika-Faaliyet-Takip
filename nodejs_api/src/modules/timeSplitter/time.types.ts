export interface createEvent {
    kayitNo: number;
    Baslangic: Date;
    Bitis: Date;
    Statu: string;
    DurusNedeni: string;
}

export interface standardStance {
    Baslangic: Date;
    Bitis: Date;
    Statu: string;
    DurusNedeni: string;
}

export interface resultRecord {
    kayitNo: number;
    Baslangic: Date;
    Bitis: Date;
    ToplamSure: string;
    Statu: string;
    DurusNedeni: string;
}