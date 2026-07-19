using FaaliyetTakip.API.Models;
using FaaliyetTakip.API.Services;

var builder = WebApplication.CreateBuilder(args);

// CORS configuration
var allowedOrigins = builder.Configuration
    .GetSection("Cors:AllowedOrigins")
    .Get<string[]>() ?? [];

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy.WithOrigins(allowedOrigins)
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

builder.Services.AddSingleton<DataRepository>();

var app = builder.Build();

app.UseCors("AllowFrontend");

app.MapGet("/api/data", (DataRepository repo) =>
{
    var db = repo.ReadData();
    var tablo3Sonuclari = TimelineSplitter.Hesapla(db.Uretimler, db.Duruslar);

    // Return aggregated response for frontend
    var response = new
    {
        Tablo1Uretimler = db.Uretimler,
        Tablo2Duruslar = db.Duruslar,
        Tablo3Sonuclar = tablo3Sonuclari
    };

    return Results.Ok(response);
});

app.MapPost("/api/uretim", (UretimKaydi yeniKayit, DataRepository repo) =>
{
    var db = repo.ReadData();

    int yeniID = db.Uretimler.Count > 0 ? db.Uretimler.Max(u => u.KayitNo) + 1 : 1;
    yeniKayit.KayitNo = yeniID;

    db.Uretimler.Add(yeniKayit);
    repo.WriteData(db);

    return Results.Created($"/api/uretim/{yeniKayit.KayitNo}", yeniKayit);
});

app.Run();