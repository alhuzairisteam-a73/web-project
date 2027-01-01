const form = document.getElementById('transaksiForm');
const daftar = document.getElementById('daftarTransaksi');
const totalSaldoEl = document.getElementById('totalSaldo');
const totalMasukEl = document.getElementById('totalMasuk');
const totalKeluarEl = document.getElementById('totalKeluar');

let transaksi = JSON.parse(localStorage.getItem('dataKeuangan')) || [];

function formatRupiah(angka) {
    return 'Rp ' + angka.toLocaleString('id-ID');
}

function updateTampilan() {
    daftar.innerHTML = '';
    let masuk = 0;
    let keluar = 0;

    transaksi.forEach((item, index) => {
        if (item.jenis === 'masuk') {
            masuk += item.jumlah;
        } else {
            keluar += item.jumlah;
        }

        const li = document.createElement('li');
        li.className = item.jenis === 'masuk' ? 'item-masuk' : 'item-keluar';
        li.innerHTML = `
            <div>
                <strong>${item.keterangan}</strong><br>
                <small>${item.jenis === 'masuk' ? '+' : '-'} ${formatRupiah(item.jumlah)}</small>
            </div>
            <button class="hapus-btn" onclick="hapusTransaksi(${index})">Hapus</button>
        `;
        daftar.appendChild(li);
    });

    totalMasukEl.textContent = formatRupiah(masuk);
    totalKeluarEl.textContent = formatRupiah(keluar);
    totalSaldoEl.textContent = formatRupiah(masuk - keluar);
    localStorage.setItem('dataKeuangan', JSON.stringify(transaksi));
}

form.addEventListener('submit', function(e) {
    e.preventDefault();
    const keterangan = document.getElementById('keterangan').value;
    const jumlah = parseInt(document.getElementById('jumlah').value);
    const jenis = document.getElementById('jenis').value;

    transaksi.push({ keterangan, jumlah, jenis });
    form.reset();
    updateTampilan();
});

function hapusTransaksi(index) {
    transaksi.splice(index, 1);
    updateTampilan();
}

updateTampilan();