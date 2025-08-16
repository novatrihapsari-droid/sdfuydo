function pesan(namaProduk, hargaProduk) {
    localStorage.setItem("jasa", namaProduk);
    localStorage.setItem("harga", hargaProduk);
    window.location.href = "transaksi.html";
}

document.addEventListener("DOMContentLoaded", function () {
    const inputJasa = document.getElementById("jasa");
    if (inputJasa) {
        inputJasa.value = localStorage.getItem("jasa") || "";
    }

    const inputHarga = document.getElementById("harga");
    if (inputHarga) {
        inputHarga.value = localStorage.getItem("harga") || "";
    }

    const form = document.getElementById("formTransaksi");
    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();
            const data = new FormData(form);

            const jumlahPesan = parseInt(data.get("jumlah")) || 0;
            const hargaSatuan = parseInt(data.get("harga")) || 0;
            const total = jumlahPesan * hargaSatuan;

            const invoiceData= {
                nama: data.get("nama"),
                email: data.get("email"),
                alamat: data.get("alamat"),
                jasa: data.get("jasa"),
                jumlah: jumlahPesan,
                total: total,
                tanggal: data.get("tanggal")
            };
            localStorage.setItem("invoice", JSON.stringify(invoiceData));
            window.location.href = "invoice.html";
        });
    }

    const hasil = document.getElementById("hasilInvoice");
    if (hasil) {
        const data = JSON.parse(localStorage.getItem("invoice"));
        if (data) {
            hasil.innerHTML = `          
            <p><strong>Nama:</strong>${data.nama}</p>
            <p><strong>Email:</strong>${data.email}</p>
            <p><strong>Alamat:</strong>${data.alamat}</p>
            <p><strong>Produk:</strong>${data.jasa}</p>
            <p><strong>Jumlah:</strong>${data.jumlah}</p>
            <p><strong>Total Harga:</strong>${data.total}</p>
            <p><strong>Tanggal:</strong>${data.tanggal}</p>
            <h3>Terimakasih telah memesan di YummyCats!</h3>
            `;
        } else {
            hasil.innerHTML = `<p class="no-order">Belum ada pesanan</p>`;
        }
    }
});