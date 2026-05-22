// Array untuk menyimpan daftar belanjaan
let keranjang = [];

// Fungsi saat tombol "Tambah ke Keranjang" diklik
function tambahKeKeranjang(namaProduk, harga) {
    // Memeriksa apakah produk tersebut sudah pernah dimasukkan ke keranjang
    const produkEksis = keranjang.find(item => item.nama === namaProduk);

    if (produkEksis) {
        produkEksis.jumlah += 1;
    } else {
        keranjang.push({ nama: namaProduk, harga: harga, jumlah: 1 });
    }

    perbaruiTampilanKeranjang();
}

// Fungsi untuk memperbarui daftar belanjaan di layar
function perbaruiTampilanKeranjang() {
    const container = document.getElementById('cart-items-container');
    const totalElement = document.getElementById('total-harga');

    // Reset isi kontainer keranjang
    container.innerHTML = '';

    if (keranjang.length === 0) {
        container.innerHTML = '<p class="empty-cart">Keranjang masih kosong.</p>';
        totalElement.innerText = 'Rp 0';
        return;
    }

    let totalHarga = 0;

    // Mengulang isi array keranjang untuk ditampilkan ke layar
    keranjang.forEach(item => {
        const itemTotal = item.harga * item.jumlah;
        totalHarga += itemTotal;

        const itemDiv = document.createElement('div');
        itemDiv.classList.add('cart-item');
        itemDiv.innerHTML = `
            <span>${item.nama} (x${item.jumlah})</span>
            <span>Rp ${itemTotal.toLocaleString('id-ID')}</span>
        `;
        container.appendChild(itemDiv);
    });

    // Menampilkan total harga akhir dengan format Rupiah
    totalElement.innerText = 'Rp ' + totalHarga.toLocaleString('id-ID');
}

// Fungsi saat tombol "Beli Sekarang" diklik
function checkout() {
    if (keranjang.length === 0) {
        alert('Keranjang kamu masih kosong, pilih bibit terlebih dahulu!');
        return;
    }

    alert('Terima kasih telah berbelanja! Pesanan bibit Anda sedang kami proses.');

    // Mengosongkan kembali keranjang setelah sukses beli
    keranjang = [];
    perbaruiTampilanKeranjang();

    // 1. ATUR NOMOR WHATSAPP PENJUAL DI SINI
    // Gunakan kode negara (62 untuk Indonesia), jangan pakai tanda '+', jangan pakai angka '0' di depan.
    // Contoh jika nomornya 08123456789 -> tulis: 628123456789
    const nomorWA = "62881023879528";

    // 2. SUSUN TEKS PESANAN
    let pesan = "Saya mau pesan bibit nya dong Agrisha Shop:\n\n";


    keranjang.forEach((item, index) => {
        const itemTotal = item.harga * item.jumlah;
        totalHarga += itemTotal;
        pesan += `${index + 1}. ${item.nama} (x${item.jumlah}) = Rp ${itemTotal.toLocaleString('id-ID')}\n`;
    });


    pesan += `\n\nMohon informasi info pembayaran dan pengiriman ya. Terima kasih!`;

    // 3. ENCODE TEKS AGAR AMAN UNTUK URL LINK
    const pesanFormatURL = encodeURIComponent(pesan);

    // 4. BUAT LINK WHATSAPP
    const urlWhatsApp = `https://api.whatsapp.com/send?phone=${62881023879528}&text=${pesanFormatURL}`;

    // 5. BUKA LINK DI TAB BARU
    window.open(urlWhatsApp, '_blank');

    // 6. OPSIONAL: Kosongkan keranjang belanja setelah dialihkan ke WA
    keranjang = [];
    perbaruiTampilanKeranjang();
}