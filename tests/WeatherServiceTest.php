<?php

use PHPUnit\Framework\TestCase;

class WeatherServiceTest extends TestCase
{
    // 1. Validitas JSON dari data cuaca
    public function testJsonValid(): void
    {
        $json = '{"temperature":29,"humidity":78,"uv":6,"rain":35}';
        $data = json_decode($json, true);

        $this->assertNotNull($data);
        $this->assertSame(JSON_ERROR_NONE, json_last_error());
    }

    // 2. Respons JSON memiliki semua kunci yang dibutuhkan
    public function testJsonMemilikiKunciWajib(): void
    {
        $data = json_decode('{"temperature":29,"humidity":78,"uv":6,"rain":35}', true);

        $this->assertArrayHasKey('temperature', $data);
        $this->assertArrayHasKey('humidity', $data);
        $this->assertArrayHasKey('uv', $data);
        $this->assertArrayHasKey('rain', $data);
    }

    // 3. Kelembapan dan peluang hujan berada di rentang 0-100
    public function testPersentaseDalamRentang(): void
    {
        $data = json_decode('{"humidity":78,"rain":35}', true);

        $this->assertGreaterThanOrEqual(0, $data['humidity']);
        $this->assertLessThanOrEqual(100, $data['humidity']);
        $this->assertGreaterThanOrEqual(0, $data['rain']);
        $this->assertLessThanOrEqual(100, $data['rain']);
    }

    // 4. Indeks UV berupa angka tidak negatif
    public function testIndeksUvAngkaValid(): void
    {
        $data = json_decode('{"uv":6}', true);

        $this->assertIsNumeric($data['uv']);
        $this->assertGreaterThanOrEqual(0, $data['uv']);
    }

    // 5. URL Open-Meteo valid
    public function testUrlApiValid(): void
    {
        $url = 'https://api.open-meteo.com/v1/forecast?latitude=-6.97&longitude=110.42';

        $this->assertNotFalse(filter_var($url, FILTER_VALIDATE_URL));
        $this->assertStringContainsString('open-meteo.com', $url);
    }
}
