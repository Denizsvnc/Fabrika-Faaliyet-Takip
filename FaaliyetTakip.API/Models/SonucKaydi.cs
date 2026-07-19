namespace FaaliyetTakip.API.Models
{
    public class SonucKaydi
    {
        public int KayitNo { get; set; }
        public DateTime Baslangic { get; set; }
        public DateTime Bitis { get; set; }
        public string ToplamSure { get; set; } = string.Empty;
        public string Statu { get; set; } = string.Empty;
        public string? DurusNedeni { get; set; }
    }
}