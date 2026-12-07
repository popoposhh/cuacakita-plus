// CuacaKita+ script

// Pilih ikon cuaca sesuai kondisi
function ikonCuaca(kondisi) {
    const k = kondisi.toLowerCase();
    if (k.includes("hujan")) return "🌧️";
    if (k.includes("berawan")) return "⛅";
    return "☀️";
}

// Fungsi untuk menampilkan data cuaca ke kartu utama.
// Nanti dipanggil dengan data asli dari API (Nabila).
function tampilkanCuaca(data) {
    document.getElementById("lokasi").textContent = data.lokasi;
    document.getElementById("suhu").textContent = data.suhu + "°C";
    document.getElementById("kondisi").textContent =
        ikonCuaca(data.kondisi) + " " + data.kondisi;
    document.getElementById("kelembapan").textContent = data.kelembapan + "%";
    document.getElementById("uv").textContent = data.uv;
    document.getElementById("hujan").textContent = data.hujan + "%";
}

// Data contoh sementara (dihapus setelah API Nabila siap)
tampilkanCuaca({
    lokasi: "Semarang, Jawa Tengah",
    suhu: 29,
    kondisi: "Berawan",
    kelembapan: 78,
    uv: 6,
    hujan: 35
});
