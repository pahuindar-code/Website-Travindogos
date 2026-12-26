/* NOMOR WHATSAPP ADMIN */
const WA = "082291523783";

/* DATA PRODUK TRAVINDOGOS */
const DATA = [
  // PRODUK UTAMA
  {
    id: "01",
    nama: "Fast Boat Tickets",
    grup: "utama",
    fase: 1,
    gambar: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600"
  },
  {
    id: "02",
    nama: "Flight Tickets",
    grup: "utama",
    fase: 2,
    gambar: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600"
  },
  {
    id: "03",
    nama: "Hotel & Villa Booking",
    grup: "utama",
    fase: 1,
    gambar: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600"
  },
  {
    id: "04",
    nama: "Snorkeling & Island Hopping",
    grup: "utama",
    fase: 1,
    gambar: "https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?w=600"
  },
  {
    id: "05",
    nama: "Tour Packages",
    grup: "utama",
    fase: 1,
    gambar: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600"
  },

  // TRANSPORTASI
  {
    id: "06",
    nama: "Airport Transfers",
    grup: "transportasi",
    fase: 1,
    gambar: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600"
  },
  {
    id: "07",
    nama: "Car Rental",
    grup: "transportasi",
    fase: 2,
    gambar: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600"
  },
  {
    id: "08",
    nama: "Motorbike Rental",
    grup: "transportasi",
    fase: 2,
    gambar: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600"
  },
  {
    id: "09",
    nama: "Bus & Shuttle Tickets",
    grup: "transportasi",
    fase: 2,
    gambar: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=600"
  },
  {
    id: "10",
    nama: "Private Boat Charter",
    grup: "transportasi",
    fase: 2,
    gambar: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600"
  },

  // PENGIRIMAN DAN LOGISTIK
  {
    id: "11",
    nama: "Important Document Delivery",
    grup: "logistik",
    fase: 3,
    gambar: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600"
  },
  {
    id: "12",
    nama: "Domestic & International Parcel",
    grup: "logistik",
    fase: 3,
    gambar: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600"
  },
  {
    id: "13",
    nama: "Same Day Delivery",
    grup: "logistik",
    fase: 3,
    gambar: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600"
  },

  // LAYANAN TAMBAHAN
  {
    id: "15",
    nama: "Restaurant Reservation",
    grup: "tambahan",
    fase: 3,
    gambar: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600"
  },
  {
    id: "16",
    nama: "Cooking Class",
    grup: "tambahan",
    fase: 3,
    gambar: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=600"
  },
  {
    id: "17",
    nama: "Spa & Massage Booking",
    grup: "tambahan",
    fase: 3,
    gambar: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600"
  },
  {
    id: "18",
    nama: "Event & Activity",
    grup: "tambahan",
    fase: 3,
    gambar: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600"
  }
];

/*
  MENAMPILKAN PRODUK HANYA DALAM BENTUK KARTU.
  Tidak ada perintah untuk membuat daftar tulisan
  produk di bawah kartu.
*/

const target = {
  utama: document.getElementById("produkUtama"),
  transportasi: document.getElementById("produkTransportasi"),
  logistik: document.getElementById("produkLogistik"),
  tambahan: document.getElementById("produkTambahan")
};

DATA.forEach(item => {
  const kartu = document.createElement("article");
  kartu.className = "product-card";

  const gambar = document.createElement("img");
  gambar.src = item.gambar;
  gambar.alt = item.nama;
  gambar.loading = "lazy";

  const info = document.createElement("div");
  info.className = "product-info";

  const fase = document.createElement("small");
  fase.textContent = item.id + " - Fase " + item.fase;

  const judul = document.createElement("h3");
  judul.textContent = item.nama;

  const tombol = document.createElement("button");
  tombol.textContent =
    item.grup === "tambahan" ? "WhatsApp" : "Pesan";

  tombol.type = "button";

  tombol.addEventListener("click", () => {
    pilihLayanan(item.nama);
  });

  info.appendChild(fase);
  info.appendChild(judul);
  info.appendChild(tombol);

  kartu.appendChild(gambar);
  kartu.appendChild(info);

  // Produk hanya dimasukkan ke dalam kartu.
  target[item.grup].appendChild(kartu);
});

/* PILIHAN LAYANAN DALAM FORM */
const select = document.getElementById("layananSelect");

DATA.forEach(item => {
  const option = document.createElement("option");
  option.value = item.nama;
  option.textContent = item.nama;
  select.appendChild(option);
});

/* KLIK TOMBOL PESAN */
function pilihLayanan(nama) {
  select.value = nama;

  document.getElementById("pesan").scrollIntoView({
    behavior: "smooth"
  });
}

/* FORM PEMESANAN WHATSAPP */
document.getElementById("bookingForm")
.addEventListener("submit", function(e) {
  e.preventDefault();

  const nama = document.getElementById("nama").value;
  const telepon = document.getElementById("telepon").value;
  const layanan = select.value;
  const tanggal = document.getElementById("tanggal").value;
  const jumlah = document.getElementById("jumlah").value;
  const tujuan = document.getElementById("tujuan").value;
  const catatan = document.getElementById("catatan").value;

  const pesan = `
HALO ADMIN TRAVINDOGOS!

Saya ingin melakukan pemesanan.

Nama: ${nama}
Nomor WhatsApp: ${telepon}
Layanan: ${layanan}
Tanggal: ${tanggal}
Jumlah: ${jumlah}
Tujuan: ${tujuan}
Catatan: ${catatan}

Mohon informasi lebih lanjut.
Terima kasih.
  `;

  if (WA === "62XXXXXXXXXXX") {
    alert("Silakan ganti nomor WhatsApp admin di script.js terlebih dahulu.");
    return;
  }

  const link = "https://wa.me/" + WA +
    "?text=" + encodeURIComponent(pesan);

  window.open(link, "_blank");
});

/* MENU NAVIGASI HP */
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

navMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
  });
});

/* TAHUN FOOTER */
document.getElementById("tahun").textContent =
  new Date().getFullYear();