<?php

namespace CuacaKita;

class WeatherService
{
    private array $config;

    public function __construct(?array $config = null)
    {
        $this->config = $config ?? require __DIR__ . '/../config/api.php';
    }

    // Menyusun URL prakiraan cuaca
    public function buildForecastUrl(float $latitude, float $longitude): string
    {
        $params = http_build_query([
            'latitude' => $latitude,
            'longitude' => $longitude,
            'current' => 'temperature_2m,relative_humidity_2m,weather_code',
            'hourly' => 'temperature_2m,precipitation_probability,uv_index',
            'timezone' => $this->config['timezone'],
        ]);

        return $this->config['forecast_url'] . '?' . $params;
    }

    // Menyusun URL pencarian lokasi (Indonesia)
    public function buildSearchUrl(string $name): string
    {
        $params = http_build_query([
            'name' => $name,
            'count' => 5,
            'language' => 'id',
            'countryCode' => 'ID',
        ]);

        return $this->config['geocoding_url'] . '?' . $params;
    }

    // Mengolah JSON cuaca menjadi array sederhana
    public function parseWeather(string $json): array
    {
        $data = json_decode($json, true);

        if (!is_array($data) || !isset($data['current'])) {
            throw new \InvalidArgumentException('Data cuaca tidak valid');
        }

        return [
            'suhu' => $data['current']['temperature_2m'] ?? null,
            'kelembapan' => $data['current']['relative_humidity_2m'] ?? null,
            'kode_cuaca' => $data['current']['weather_code'] ?? null,
        ];
    }
}
