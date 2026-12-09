<?php

use CuacaKita\WeatherService;
use PHPUnit\Framework\TestCase;

class WeatherServiceClassTest extends TestCase
{
    private WeatherService $service;

    protected function setUp(): void
    {
        $this->service = new WeatherService([
            'forecast_url' => 'https://api.open-meteo.com/v1/forecast',
            'geocoding_url' => 'https://geocoding-api.open-meteo.com/v1/search',
            'timezone' => 'Asia/Jakarta',
        ]);
    }

    // 1. URL pencarian memakai alamat geocoding Open-Meteo
    public function testBuildSearchUrlMemakaiAlamatGeocoding(): void
    {
        $url = $this->service->buildSearchUrl('Kediri');

        $this->assertStringStartsWith('https://geocoding-api.open-meteo.com/v1/search?', $url);
    }

    // 2. URL pencarian memuat nama kota dan dibatasi Indonesia
    public function testBuildSearchUrlMemuatNamaDanKodeNegara(): void
    {
        $url = $this->service->buildSearchUrl('Kediri');

        $this->assertStringContainsString('name=Kediri', $url);
        $this->assertStringContainsString('countryCode=ID', $url);
    }

    // 3. URL prakiraan memuat koordinat dan zona waktu
    public function testBuildForecastUrlMemuatKoordinatDanZonaWaktu(): void
    {
        $url = $this->service->buildForecastUrl(-7.82, 112.01);

        $this->assertStringStartsWith('https://api.open-meteo.com/v1/forecast?', $url);
        $this->assertStringContainsString('latitude=-7.82', $url);
        $this->assertStringContainsString('longitude=112.01', $url);
        $this->assertStringContainsString('timezone=Asia%2FJakarta', $url);
    }

    // 4. JSON cuaca yang valid diolah menjadi array sederhana
    public function testParseWeatherJsonValid(): void
    {
        $json = '{"current":{"temperature_2m":32.9,"relative_humidity_2m":59,"weather_code":51}}';

        $hasil = $this->service->parseWeather($json);

        $this->assertSame(32.9, $hasil['suhu']);
        $this->assertSame(59, $hasil['kelembapan']);
        $this->assertSame(51, $hasil['kode_cuaca']);
    }

    // 5. JSON rusak harus melempar error
    public function testParseWeatherJsonRusakMelemparError(): void
    {
        $this->expectException(\InvalidArgumentException::class);

        $this->service->parseWeather('bukan json');
    }

    // 6. JSON tanpa data "current" harus melempar error
    public function testParseWeatherTanpaCurrentMelemparError(): void
    {
        $this->expectException(\InvalidArgumentException::class);

        $this->service->parseWeather('{"hourly":{}}');
    }
}
