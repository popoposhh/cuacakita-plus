# CuacaKita+

**Smart Weather & Forecast Indonesia**

CuacaKita+ adalah aplikasi web REST Client sederhana yang menampilkan prakiraan cuaca kota-kota di Indonesia. Data diambil dari satu Open Public API, yaitu Open-Meteo (https://open-meteo.com).

Proyek ini adalah Tugas Besar Pertemuan 12: CI/CD, Automatic Testing dengan GitHub Actions.

- Repository: https://github.com/popoposhh/cuacakita-plus

## Anggota Kelompok

| Nama | NPM | Peran | Tanggung Jawab |
|---|---|---|---|
| Delia Selvi Angie | 2143030084 | Maintainer (Ketua) | Repository, GitHub Projects, proteksi branch main, GitHub Actions (CI/CD), review dan merge Pull Request, integrasi akhir (Issue #1) |
| Nabella Putri Kumalla | 2413030093 | Developer | UI/UX dan frontend (Issue #2) |
| Nabila Fadilatul Puspita Ayu | 2413030015 | Developer | Integrasi API, pencarian lokasi, pengolahan data (Issue #3) |
| Enjelika | 2413030101 | Developer | PHPUnit dan test case (Issue #4) |

## Deskripsi Project

Pengguna dapat mencari kota di Indonesia dan melihat kondisi cuaca terkininya.

Fitur utama:
- Pencarian lokasi di seluruh Indonesia
- Kartu cuaca: suhu, kelembapan, indeks UV, peluang hujan
- Prakiraan per jam dengan persentase kemungkinan hujan
- Perbandingan cuaca beberapa kota

## Tampilan Aplikasi

(Tempel screenshot aplikasi di sini)

## Teknologi

- Frontend: HTML, CSS, JavaScript
- Backend: PHP (`config/api.php`, `src/WeatherService.php`)
- API: Open-Meteo (publik dan gratis)
- Testing: PHPUnit
- CI/CD: GitHub Actions

Catatan: data cuaca pada halaman diambil lewat `assets/js/app.js`. Kelas `WeatherService` (PHP) berisi logika penyusunan URL dan pengolahan JSON yang diuji oleh PHPUnit.

## Catatan API Key

Open-Meteo tidak memerlukan API key, sehingga GitHub Secret tidak digunakan. Jika API diganti dengan layanan yang memerlukan key, key disimpan di GitHub Secret (Settings, Secrets and variables, Actions) dan tidak boleh ditulis langsung di kode.

## Struktur Repository

    cuacakita-plus/
    ├── .github/workflows/tests.yml
    ├── assets/
    │   ├── css/style.css
    │   └── js/app.js
    ├── config/api.php
    ├── src/WeatherService.php
    ├── tests/
    │   ├── WeatherServiceTest.php
    │   └── WeatherServiceClassTest.php
    ├── .gitignore
    ├── composer.json
    ├── phpunit.xml
    ├── index.php
    └── README.md

## Cara Menjalankan Aplikasi

1. Install XAMPP, lalu jalankan Apache lewat XAMPP Control Panel.
2. Letakkan folder project di `C:\xampp\htdocs`.
3. Buka di browser: `http://localhost/cuacakita-plus-main/`

Alternatif tanpa XAMPP: buka terminal di dalam folder project, jalankan `php -S localhost:8000`, lalu buka `http://localhost:8000`.

## Cara Menjalankan Test

    composer install
    vendor/bin/phpunit

## Alur Kerja Git

1. Maintainer membuat repository, mengundang anggota, dan membuat GitHub Projects (Todo, In Progress, Done).
2. Branch `main` dilindungi: perubahan hanya lewat Pull Request.
3. Setiap Developer bekerja di feature branch sendiri (contoh: `feature/ui`, `feature/testing`) dan membuat Pull Request dengan `Closes #nomor-issue`.
4. GitHub Actions menjalankan PHPUnit otomatis. Maintainer me-review dan me-merge jika test lulus.

## Automatic Testing (GitHub Actions)

Workflow: `.github/workflows/tests.yml`

- Trigger: push dan Pull Request ke branch `main`
- Langkah: checkout repository, setup PHP 8.3, `composer install`, `vendor/bin/phpunit`

### Penjelasan Test Case (11 test)

`tests/WeatherServiceTest.php`

| No | Test | Penjelasan |
|---|---|---|
| 1 | testJsonValid | JSON cuaca dapat di-decode tanpa error (valid JSON response) |
| 2 | testJsonMemilikiKunciWajib | JSON memiliki kunci temperature, humidity, uv, rain |
| 3 | testPersentaseDalamRentang | Kelembapan dan peluang hujan berada di rentang 0-100 |
| 4 | testIndeksUvAngkaValid | Indeks UV berupa angka tidak negatif |
| 5 | testUrlApiValid | URL Open-Meteo valid dan memuat domain open-meteo.com |

`tests/WeatherServiceClassTest.php`

| No | Test | Penjelasan |
|---|---|---|
| 6 | testBuildSearchUrlMemakaiAlamatGeocoding | URL pencarian memakai endpoint geocoding Open-Meteo |
| 7 | testBuildSearchUrlMemuatNamaDanKodeNegara | URL memuat nama kota dan dibatasi Indonesia (countryCode=ID) |
| 8 | testBuildForecastUrlMemuatKoordinatDanZonaWaktu | URL prakiraan memuat latitude, longitude, dan zona waktu |
| 9 | testParseWeatherJsonValid | JSON cuaca valid diolah menjadi suhu, kelembapan, kode cuaca |
| 10 | testParseWeatherJsonRusakMelemparError | JSON rusak melempar InvalidArgumentException |
| 11 | testParseWeatherTanpaCurrentMelemparError | JSON tanpa data `current` melempar error |

## Kesimpulan

Dengan GitHub Actions, setiap perubahan ke `main` diuji otomatis oleh PHPUnit sehingga kode yang masuk sudah terverifikasi. Pembagian peran Maintainer dan Developer, Issues, GitHub Projects, dan Pull Request membuat pengerjaan tim lebih terstruktur dan mudah dipantau.
