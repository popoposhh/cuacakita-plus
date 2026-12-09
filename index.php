
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CuacaKita+</title>
    <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>

<main class="app">
    <h1>CuacaKita+</h1>

    <!-- PENCARIAN LOKASI -->
    <section class="pencarian">
        <h3>Cari Lokasi di Indonesia</h3>

        <form id="form-pencarian">
            <input
                type="text"
                id="input-lokasi"
                placeholder="Contoh: Kediri, Jakarta, Bandung..."
                autocomplete="off"
                required
            >
            <button type="submit">Cari</button>
        </form>

        <div id="hasil-pencarian"></div>
        <p id="status"></p>
    </section>

    <!-- CUACA UTAMA -->
    <section class="card-utama">
        <p id="lokasi">Memuat lokasi...</p>
        <h2 id="suhu">--°C</h2>
        <p id="kondisi">Memuat kondisi cuaca...</p>

        <div class="info">
            <div>
                <strong id="kelembapan">--%</strong>
                <span>Kelembapan</span>
            </div>

            <div>
                <strong id="uv">--</strong>
                <span>Indeks UV</span>
            </div>

            <div>
                <strong id="hujan">--%</strong>
                <span>Peluang hujan</span>
            </div>
        </div>
    </section>

    <!-- PRAKIRAAN PER JAM -->
    <section>
        <h3>Prakiraan per jam</h3>
        <div class="jam" id="prakiraan-jam">
            <p>Memuat prakiraan...</p>
        </div>
    </section>

    <!-- PERBANDINGAN KOTA -->
    <section>
        <h3>Perbandingan beberapa kota</h3>
        <ul class="kota" id="perbandingan">
            <li>Memuat data kota...</li>
        </ul>
    </section>

    <footer>
        <p>Sumber data cuaca: Open-Meteo</p>
    </footer>

</main>

<script src="assets/js/app.js"></script>
</body>
</html>
