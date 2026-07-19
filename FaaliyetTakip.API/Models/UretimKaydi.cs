namespace FaaliyetTakip.API.Models
{
    public class UretimKaydi
    {
        public int KayitNo { get; set; }
        public DateTime Baslangic { get; set; }
        public DateTime Bitis { get; set; }
        public string Statu { get; set; } = string.Empty;
        public string? DurusNedeni { get; set; }
    }
}