namespace FaaliyetTakip.API.Models
{
    public class StandartDurus
    {
        public TimeSpan Baslangic { get; set; }
        public TimeSpan Bitis { get; set; }
        public string DurusNedeni { get; set; } = string.Empty;
    }
}