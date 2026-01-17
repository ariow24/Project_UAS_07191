let keranjang = [];
let total = 0;

function tambahKeKeranjang(nama, harga){
  keranjang.push({nama, harga});
  total += harga;
  renderKeranjang();
}

function renderKeranjang(){
  const list = document.getElementById("keranjang");
  const totalEl = document.getElementById("total");
  list.innerHTML = "";

  keranjang.forEach((item, index) => {
    list.innerHTML += `
      <li>
        ${item.nama} - Rp ${item.harga}
        <button onclick="hapusItem(${index})">Hapus</button>
      </li>
    `;
  });

  totalEl.innerText = total;
}

function checkout(){
  if(keranjang.length === 0){
    alert("Keranjang masih kosong");
    return;
  }
  alert("Pesanan berhasil dikirim ke kasir!");
  keranjang = [];
  total = 0;
  renderKeranjang();
}