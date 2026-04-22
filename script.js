// --- BAGIAN FORM (SIMPAN DATA KE GUDANG BROWSER) ---
const formKontak = document.getElementById('pendaftaranForm');
const textTerakhir = document.getElementById('pesan'); // ID untuk tulisan "Terakhir diinput"

if (formKontak) {
    formKontak.onsubmit = function(e) {
        e.preventDefault();
        
        let nama = document.getElementById('nama').value;
        let email = document.getElementById('email').value;
        let minat = document.getElementById('minat').value;

        // Ambil data lama dari localStorage (kalau ada), kalau kosong buat array baru []
        let daftarAnggota = JSON.parse(localStorage.getItem('dataTersimpan')) || [];

        // Masukkan data baru ke dalam daftar
        daftarAnggota.push({ nama, email, minat });

        // SIMPAN KEMBALI KE GUDANG BROWSER
        localStorage.setItem('dataTersimpan', JSON.stringify(daftarAnggota));

        // Update tulisan di bawah tombol submit
        if (textTerakhir) {
            textTerakhir.innerText = "Terakhir diinput: " + nama;
        }

        alert("Data " + nama + " berhasil aman di memori browser!");
        this.reset();
    };
}

// --- BAGIAN INDEX (AMBIL DATA DARI GUDANG UNTUK TABEL) ---
const tabelBody = document.getElementById('tabel-data');

if (tabelBody) {
    // Ambil data dari gudang browser
    let daftarAnggota = JSON.parse(localStorage.getItem('dataTersimpan')) || [];

    // Kosongkan isi tabel biar tidak double
    tabelBody.innerHTML = "";

    // Tampilkan semua data yang ada di gudang ke dalam tabel
    daftarAnggota.forEach(function(item) {
        let baris = `<tr>
            <td>${item.nama}</td>
            <td>${item.email}</td>
            <td>${item.minat}</td>
        </tr>`;
        tabelBody.innerHTML += baris;
    });
}