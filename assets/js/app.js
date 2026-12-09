
// ==========================================
// CUACAKITA+
// Integrasi Open-Meteo API
// ==========================================

const GEOCODING_API =
    "https://geocoding-api.open-meteo.com/v1/search";

const WEATHER_API =
    "https://api.open-meteo.com/v1/forecast";

// Kota awal: Semarang
let lokasiAktif = {
    name: "Semarang",
    admin1: "Jawa Tengah",
    latitude: -6.9667,
    longitude: 110.4167
};


// ==========================================
// 1. MENERJEMAHKAN KODE CUACA
// ==========================================

function deskripsiCuaca(kode) {
    const kondisi = {
        0: "Cerah",
        1: "Cerah berawan",
        2: "Berawan sebagian",
        3: "Mendung",
        45: "Berkabut",
        48: "Kabut tebal",
        51: "Gerimis ringan",
        53: "Gerimis sedang",
        55: "Gerimis lebat",
        61: "Hujan ringan",
        63: "Hujan sedang",
        65: "Hujan lebat",
        71: "Salju ringan",
        73: "Salju sedang",
        75: "Salju lebat",
        80: "Hujan lokal ringan",
        81: "Hujan lokal sedang",
        82: "Hujan lokal lebat",
        95: "Badai petir",
        96: "Badai petir dengan hujan es",
        99: "Badai petir kuat"
    };

    return kondisi[kode] || "Kondisi tidak diketahui";
}


function ikonCuaca(kode) {
    if ([0, 1].includes(kode)) return "☀️";
    if ([2, 3, 45, 48].includes(kode)) return "⛅";
    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(kode)) {
        return "🌧️";
    }
    if ([95, 96, 99].includes(kode)) return "⛈️";
    if ([71, 73, 75].includes(kode)) return "❄️";

    return "🌤️";
}


// ==========================================
// 2. MENGAMBIL DATA CUACA
// ==========================================

async function ambilDataCuaca(latitude, longitude) {

    const parameter = new URLSearchParams({
        latitude: latitude,
        longitude: longitude,

        current:
            "temperature_2m,relative_humidity_2m,weather_code",

        hourly:
            "temperature_2m,precipitation_probability,uv_index",

        timezone: "auto",
        forecast_days: "2"
    });

    const response = await fetch(
        `${WEATHER_API}?${parameter}`
    );

    if (!response.ok) {
        throw new Error("Gagal mengambil data cuaca.");
    }

    const data = await response.json();

    if (data.error) {
        throw new Error(data.reason || "Data cuaca tidak tersedia.");
    }

    return data;
}


// ==========================================
// 3. MENAMPILKAN CUACA UTAMA
// ==========================================

async function tampilkanCuaca(lokasi) {

    const status = document.getElementById("status");

    status.textContent = "Mengambil data cuaca...";

    try {

        const data = await ambilDataCuaca(
            lokasi.latitude,
            lokasi.longitude
        );

        const current = data.current;
        const hourly = data.hourly;

        // Menentukan jam terdekat dengan waktu current API
        let index = hourly.time.indexOf(current.time);

        if (index === -1) {
            index = hourly.time.findIndex(
                waktu => waktu >= current.time
            );
        }

        if (index === -1) index = 0;

        // Menampilkan informasi lokasi
        document.getElementById("lokasi").textContent =
            `${lokasi.name}, ${lokasi.admin1 || "Indonesia"}`;

        // Suhu terkini
        document.getElementById("suhu").textContent =
            `${current.temperature_2m}°C`;

        // Kondisi cuaca
        const kondisi = deskripsiCuaca(current.weather_code);

        document.getElementById("kondisi").textContent =
            `${ikonCuaca(current.weather_code)} ${kondisi}`;

        // Kelembapan
        document.getElementById("kelembapan").textContent =
            `${current.relative_humidity_2m}%`;

        // Indeks UV dari data hourly pada jam terdekat
        const nilaiUV = hourly.uv_index[index];

        document.getElementById("uv").textContent =
            nilaiUV != null ? Number(nilaiUV).toFixed(1) : "--";

        // Probabilitas hujan pada jam terdekat
        const peluangHujan =
            hourly.precipitation_probability[index];

        document.getElementById("hujan").textContent =
            `${peluangHujan ?? "--"}%`;

        // Menampilkan prakiraan per jam
        tampilkanPrakiraan(hourly, index);

        status.textContent =
            `Data cuaca berhasil diperbarui. Waktu data: ${current.time}`;

    } catch (error) {

        console.error(error);

        status.textContent =
            "Gagal mengambil data cuaca. Periksa koneksi internet.";

    }
}


// ==========================================
// 4. PRAKIRAAN CUACA PER JAM
// ==========================================

function tampilkanPrakiraan(hourly, index) {

    const container =
        document.getElementById("prakiraan-jam");

    container.replaceChildren();

    for (let i = index; i < index + 4; i++) {

        if (i >= hourly.time.length) break;

        const waktu = hourly.time[i].split("T")[1];

        const suhu = hourly.temperature_2m[i];

        const hujan = hourly.precipitation_probability[i];

        const card = document.createElement("div");

        const jam = document.createElement("span");
        jam.textContent = waktu;

        const temperatur = document.createElement("b");
        temperatur.textContent = `${suhu}°C`;

        const peluang = document.createElement("small");
        peluang.textContent = `Hujan ${hujan ?? "--"}%`;

        card.append(jam, temperatur, peluang);

        container.appendChild(card);
    }
}


// ==========================================
// 5. PENCARIAN LOKASI INDONESIA
// ==========================================

async function cariLokasi(namaLokasi) {

    const hasil = document.getElementById("hasil-pencarian");
    const status = document.getElementById("status");

    hasil.replaceChildren();
    status.textContent = "Mencari lokasi...";

    try {

        const parameter = new URLSearchParams({
            name: namaLokasi,
            count: "10",
            language: "id",
            format: "json",
            countryCode: "ID"
        });

        const response = await fetch(
            `${GEOCODING_API}?${parameter}`
        );

        if (!response.ok) {
            throw new Error("Pencarian lokasi gagal.");
        }

        const data = await response.json();

        if (!data.results || data.results.length === 0) {

            status.textContent =
                "Lokasi tidak ditemukan. Coba nama kota atau kabupaten lain.";

            return;
        }

        status.textContent =
            `Ditemukan ${data.results.length} lokasi. Pilih lokasi yang sesuai.`;

        data.results.forEach(lokasi => {

            const tombol = document.createElement("button");

            tombol.type = "button";

            tombol.className = "hasil-lokasi";

            tombol.textContent =
                `${lokasi.name}, ${lokasi.admin1 || "Indonesia"}`;

            tombol.addEventListener("click", () => {

                lokasiAktif = {
                    name: lokasi.name,
                    admin1: lokasi.admin1,
                    latitude: lokasi.latitude,
                    longitude: lokasi.longitude
                };

                hasil.replaceChildren();

                tampilkanCuaca(lokasiAktif);

            });

            hasil.appendChild(tombol);

        });

    } catch (error) {

        console.error(error);

        status.textContent =
            "Terjadi kesalahan saat mencari lokasi.";

    }
}


// Mengaktifkan form pencarian

document
    .getElementById("form-pencarian")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const nama = document
            .getElementById("input-lokasi")
            .value.trim();

        if (nama.length < 2) return;

        cariLokasi(nama);

    });


// ==========================================
// 6. PERBANDINGAN CUACA ANTARWILAYAH
// ==========================================

const daftarKota = [
    {
        name: "Jakarta",
        latitude: -6.2088,
        longitude: 106.8456
    },
    {
        name: "Surabaya",
        latitude: -7.2575,
        longitude: 112.7521
    },
    {
        name: "Kediri",
        latitude: -7.8167,
        longitude: 112.0167
    },
    {
        name: "Bandung",
        latitude: -6.9175,
        longitude: 107.6191
    }
];


async function tampilkanPerbandingan() {

    const container =
        document.getElementById("perbandingan");

    container.replaceChildren();

    for (const kota of daftarKota) {

        const item = document.createElement("li");

        item.textContent = `${kota.name}: Memuat...`;

        container.appendChild(item);

        try {

            const data = await ambilDataCuaca(
                kota.latitude,
                kota.longitude
            );

            const suhu = data.current.temperature_2m;

            const kode = data.current.weather_code;

            item.replaceChildren();

            const nama = document.createElement("b");
            nama.textContent = kota.name;

            const kondisi = document.createElement("span");
            kondisi.textContent =
                `${ikonCuaca(kode)} ${deskripsiCuaca(kode)}`;

            const temperatur = document.createElement("b");
            temperatur.textContent = `${suhu}°C`;

            item.append(nama, kondisi, temperatur);

        } catch (error) {

            item.textContent =
                `${kota.name}: Data tidak tersedia`;

        }
    }
}


// ==========================================
// 7. MENJALANKAN APLIKASI
// ==========================================

// Memuat cuaca Semarang saat pertama kali dibuka
tampilkanCuaca(lokasiAktif);

// Memuat perbandingan beberapa kota
tampilkanPerbandingan();
