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

    <section class="card-utama">
        <p id="lokasi">Semarang, Jawa Tengah</p>
        <h2 id="suhu">29°C</h2>
        <p id="kondisi">Berawan</p>
        <div class="info">
            <div><strong id="kelembapan">78%</strong><span>Kelembapan</span></div>
            <div><strong id="uv">6</strong><span>Indeks UV</span></div>
            <div><strong id="hujan">35%</strong><span>Peluang hujan</span></div>
        </div>
    </section>

    <section>
        <h3>Prakiraan per jam</h3>
        <div class="jam" id="prakiraan-jam">
            <div>10.00<br><b>29°</b></div>
            <div>11.00<br><b>30°</b></div>
            <div>12.00<br><b>31°</b></div>
            <div>13.00<br><b>28°</b></div>
        </div>
    </section>

    <section>
        <h3>Perbandingan beberapa kota</h3>
        <ul class="kota" id="perbandingan">
            <li><b>Jakarta</b><span>Cerah</span><b>31°C</b></li>
            <li><b>Surabaya</b><span>Cerah</span><b>32°C</b></li>
            <li><b>Kediri</b><span>Hujan ringan</span><b>28°C</b></li>
        </ul>
    </section>
</main>
<script src="assets/js/app.js"></script>
</body>
</html>
