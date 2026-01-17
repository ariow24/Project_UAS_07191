let keranjang = [];

const menuDiv = document.getElementById("menu");
const keranjangDiv = document.getElementById("keranjang");

menuData.forEach(item => {
    menuDiv.innerHTML += `
        <div class="card">
            <img src="${item.gambar}">
            <h3>${item.nama}</h3>
            <p>Rp ${item.harga}</p>
            <button onclick="tambah(${item.id})">Tambah</button>
        </div>
    `;
});

function tambah(id) {
    const item = menuData.find(m => m.id === id);
    keranjang.push(item);
    renderKeranjang();
}

function renderKeranjang() {
    keranjangDiv.innerHTML = "";
    keranjang.forEach(item => {
        keranjangDiv.innerHTML += `<li>${item.nama} - Rp ${item.harga}</li>`;
    });
}

function kirimPesanan() {
    if (keranjang.length === 0) {
        alert("Keranjang kosong!");
        return;
    }
    localStorage.setItem("pesanan", JSON.stringify(keranjang));
    alert("Pesanan berhasil dikirim!");
    keranjang = [];
    renderKeranjang();   
}

function hapusPesanan(button) {
    // Konfirmasi sebelum menghapus
    if (confirm("Apakah Anda yakin ingin menghapus pesanan ini?")) {
        // Mencari elemen induk (div class="item") dari tombol yang diklik
        const itemPesanan = button.parentElement;
        
        // 1. Hapus dari tampilan (DOM)
        itemPesanan.remove();
        
        // 2. (Opsional) Jika menggunakan Local Storage, tambahkan logika ini:
        const id = itemPesanan.getAttribute('data-id');
        hapusDariStorage(id);
        
        alert("Pesanan telah dihapus.");
    }
}
