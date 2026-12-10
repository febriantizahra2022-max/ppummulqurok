// ====== PENGATURAN (ubah sesuai kebutuhan) ======
const NOMOR_WA = "6288221611636";
const NAMA_PONDOK = "Pondok Pesantren Ummul Qurok";

// ====== MENU NAVIGASI: berubah warna saat halaman digulir ======
const navigasi = document.getElementById("navigasi");
const saatDigulir = () => navigasi.classList.toggle("tergulir", window.scrollY > 40);
window.addEventListener("scroll", saatDigulir);
saatDigulir();

// ====== MENU DI HP (buka/tutup) ======
const tombolMenu = document.getElementById("tombolMenu");
const menu = document.getElementById("menu");
tombolMenu.addEventListener("click", () => menu.classList.toggle("terbuka"));
menu.querySelectorAll("a").forEach((tautan) =>
  tautan.addEventListener("click", () => menu.classList.remove("terbuka"))
);

// ====== ANIMASI MUNCUL SAAT DIGULIR ======
const pengamat = new IntersectionObserver(
  (daftarElemen) => {
    daftarElemen.forEach((elemen) => {
      if (elemen.isIntersecting) {
        elemen.target.classList.add("terlihat");
        pengamat.unobserve(elemen.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".muncul").forEach((elemen) => pengamat.observe(elemen));

// ====== TAHUN OTOMATIS DI KAKI HALAMAN ======
document.getElementById("tahun").textContent = new Date().getFullYear();

// ====== FORMULIR -> DIKIRIM KE WHATSAPP ======
const formulir = document.getElementById("formPpdb");
const catatan = document.getElementById("catatanForm");

formulir.addEventListener("submit", (kejadian) => {
  kejadian.preventDefault();
  catatan.textContent = "";
  let semuaTerisi = true;

  // Periksa kolom wajib: beri garis merah jika masih kosong
  formulir.querySelectorAll("[required]").forEach((kolom) => {
    const kosong = !kolom.value.trim();
    kolom.classList.toggle("salah", kosong);
    if (kosong) semuaTerisi = false;
  });

  if (!semuaTerisi) {
    catatan.textContent = "Mohon lengkapi semua kolom yang wajib diisi.";
    return;
  }

  const data = Object.fromEntries(new FormData(formulir));
  const pesan =
    `Assalamu'alaikum, saya ingin mendaftarkan calon santri ke ${NAMA_PONDOK}.\n\n` +
    `Nama Calon Santri: ${data.nama}\n` +
    `Jenis Kelamin: ${data.jk}\n` +
    `Tanggal Lahir: ${data.lahir}\n` +
    `Asal Sekolah: ${data.sekolah}\n` +
    `Nama Orang Tua/Wali: ${data.wali}\n` +
    `No. WhatsApp: ${data.hp}\n` +
    `Alamat: ${data.alamat}\n\n` +
    `Mohon informasi selanjutnya. Jazakumullahu khairan.`;

  window.open(`https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(pesan)}`, "_blank");
});
