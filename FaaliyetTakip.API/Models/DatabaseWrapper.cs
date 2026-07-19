using System.Collections.Generic;

namespace FaaliyetTakip.API.Models
{
    public class DatabaseWrapper
    {
        public List<UretimKaydi> Uretimler { get; set; } = [];
        public List<StandartDurus> Duruslar { get; set; } = [];

    }
}