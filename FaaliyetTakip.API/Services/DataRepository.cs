using System.IO;
using System.Text.Json;
using FaaliyetTakip.API.Models;

namespace FaaliyetTakip.API.Services
{
    public class DataRepository
    {
        private readonly string _filepath;
        private readonly JsonSerializerOptions _jsonOptions;

        public DataRepository()
        {
            _filepath = Path.Combine(Directory.GetCurrentDirectory(), "Data", "mockData.json");
            _jsonOptions = new JsonSerializerOptions
            {
                PropertyNameCaseInsensitive = true,
                WriteIndented = true,
                Encoder = System.Text.Encodings.Web.JavaScriptEncoder.UnsafeRelaxedJsonEscaping
            };
        }

        public DatabaseWrapper ReadData()
        {
            if (!File.Exists(_filepath))
            {
                return new DatabaseWrapper();
            }

            string jsonString = File.ReadAllText(_filepath);
            return JsonSerializer.Deserialize<DatabaseWrapper>(jsonString, _jsonOptions) ?? new DatabaseWrapper();
        }

        public void WriteData(DatabaseWrapper data)
        {
            Directory.CreateDirectory(Path.GetDirectoryName(_filepath)!);
            string jsonString = JsonSerializer.Serialize(data, _jsonOptions);
            File.WriteAllText(_filepath, jsonString);
        }
    }
}