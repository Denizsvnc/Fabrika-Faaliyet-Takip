using System;
using System.Collections.Generic;
using System.Linq;
using FaaliyetTakip.API.Models;

namespace FaaliyetTakip.API.Services
{
    public static class TimelineSplitter
    {
        public static List<SonucKaydi> Hesapla(List<UretimKaydi> uretimler, List<StandartDurus> duruslar)
        {
            var sonucListesi = new List<SonucKaydi>();

            foreach (var uretim in uretimler)
            {
                // İşleyeceğimiz mevcut üretim kaydının başlangıç ve bitiş zamanları
                DateTime uretimBaslangic = uretim.Baslangic;
                DateTime uretimBitis = uretim.Bitis;

                // Günlük molaları ilgili tarihle birleştirip mevcut aralıkla kesişenleri bul
                var oGununMolalari = duruslar.Select(d => new
                {
                    Baslangic = uretimBaslangic.Date.Add(d.Baslangic),
                    Bitis = uretimBaslangic.Date.Add(d.Bitis),
                    d.DurusNedeni
                })
                .Where(m => m.Baslangic < uretimBitis && m.Bitis > uretimBaslangic)
                .OrderBy(m => m.Baslangic)
                .ToList();

                // Kesişen mola yoksa doğrudan ekle
                if (oGununMolalari.Count == 0)
                {
                string statu = string.IsNullOrEmpty(uretim.DurusNedeni) ? "URETIM" : "DURUS";
                    sonucListesi.Add(CreateSonuc(uretim.KayitNo, uretimBaslangic, uretimBitis, statu, uretim.DurusNedeni));
                    continue;
                }

                DateTime gecerliZaman = uretimBaslangic;
                string defaultStatu = string.IsNullOrEmpty(uretim.DurusNedeni) ? "URETIM" : "DURUS";

                foreach (var mola in oGununMolalari)
                {
                    // Mola öncesi üretim kısmı
                    if (mola.Baslangic > gecerliZaman)
                    {
                        sonucListesi.Add(CreateSonuc(uretim.KayitNo, gecerliZaman, mola.Baslangic, defaultStatu, uretim.DurusNedeni));
                    }

                    // Mola (DURUŞ) kısmı
                    DateTime molaBaslangicKırpılmıs = mola.Baslangic < gecerliZaman ? gecerliZaman : mola.Baslangic;
                    DateTime molaBitisKırpılmıs = mola.Bitis > uretimBitis ? uretimBitis : mola.Bitis;

                    if (molaBitisKırpılmıs > molaBaslangicKırpılmıs)
                    {
                        sonucListesi.Add(CreateSonuc(uretim.KayitNo, molaBaslangicKırpılmıs, molaBitisKırpılmıs, "DURUS", mola.DurusNedeni));
                    }

                    gecerliZaman = mola.Bitis;
                }

                // Son mola bittikten sonra kalan kısmı ekle
                if (gecerliZaman < uretimBitis)
                {
                    sonucListesi.Add(CreateSonuc(uretim.KayitNo, gecerliZaman, uretimBitis, defaultStatu, uretim.DurusNedeni));
                }
            }

            return sonucListesi;
        }

        private static SonucKaydi CreateSonuc(int kayitNo, DateTime baslangic, DateTime bitis, string statu, string? neden)
        {
            TimeSpan sure = bitis - baslangic;

            return new SonucKaydi
            {
                KayitNo = kayitNo,
                Baslangic = baslangic,
                Bitis = bitis,
                ToplamSure = sure.ToString(@"hh\:mm\:ss"),
                Statu = statu,
                DurusNedeni = neden
            };
        }
    }
}