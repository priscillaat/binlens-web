const API_URL = "https://binlens-v2-production.up.railway.app";
const MODEL_INPUT_SIZE = 288;

fetch(`${API_URL}/health`).catch(() => {});

const fotoTong = {
  merah: "static/assets/tong-merah.png",
  hijau: "static/assets/tong-hijau.png",
  biru: "static/assets/tong-biru.png",
  kuning: "static/assets/tong-kuning.png",
  abu: "static/assets/tong-abu.png"
};

const warnaBadgeTong = {
  merah: "#dc2626",
  hijau: "#1d8e3e",
  biru: "#1a64b8",
  kuning: "#e5a800",
  abu: "#757575",
  netral: "#6b7280"
};

const kategoriRingkasan = [
  { key: "biru", label: "Daur Ulang", warna: "#1a64b8" },
  { key: "abu", label: "Residu", warna: "#9e9e9e" },
  { key: "kuning", label: "Anorganik", warna: "#eab308" },
  { key: "hijau", label: "Organik", warna: "#1d8e3e" },
  { key: "merah", label: "Berbahaya", warna: "#dc2626" }
];

const infoKelasSampah = {
  battery: {
    nama: "Baterai (B3)",
    tong: "Merah - Berbahaya (B3)",
    binKey: "merah",
    arahan: "Buang ke tempat sampah Merah (Berbahaya / B3).",
    catatan: "Jangan dicampur dengan sampah rumah tangga biasa karena mengandung zat kimia berbahaya. Kumpulkan terpisah ke titik limbah B3/elektronik."
  },
  biological: {
    nama: "Sampah Organik",
    tong: "Hijau - Organik",
    binKey: "hijau",
    arahan: "Buang ke tempat sampah Hijau (Organik).",
    catatan: "Pisahkan dari pengikat, plastik, atau bahan anorganik lain agar sampah organik dapat terurai atau diolah menjadi kompos."
  },
  cardboard: {
    nama: "Kardus",
    tong: "Biru - Daur Ulang",
    binKey: "biru",
    arahan: "Buang ke tempat sampah Biru (Daur Ulang).",
    catatan: "Pastikan kardus dalam kondisi kering dan lipat atau pipihkan terlebih dahulu agar menghemat ruang."
  },
  glass: {
    nama: "Kaca",
    tong: "Kuning - Anorganik",
    binKey: "kuning",
    arahan: "Buang ke tempat sampah Kuning (Anorganik).",
    catatan: "Pastikan benda kaca dalam keadaan aman. Jika pecah atau tajam, bungkus rapat dan pisahkan ke tempat sampah Merah demi keselamatan petugas."
  },
  metal: {
    nama: "Logam",
    tong: "Kuning - Anorganik",
    binKey: "kuning",
    arahan: "Buang ke tempat sampah Kuning (Anorganik).",
    catatan: "Pastikan benda berbahan logam bersih dari sisa kotoran atau cairan agar mudah diproses ulang."
  },
  no_waste: {
    nama: "Bukan Sampah",
    tong: "Netral - Standby",
    binKey: "netral",
    arahan: "Tidak terdeteksi objek sampah.",
    catatan: "Arahkan kamera lebih dekat ke objek sampah di dalam bingkai pindai."
  },
  paper: {
    nama: "Kertas",
    tong: "Biru - Daur Ulang",
    binKey: "biru",
    arahan: "Buang ke tempat sampah Biru (Daur Ulang).",
    catatan: "Pastikan kertas dalam keadaan kering dan tidak terlalu berminyak atau kotor agar tetap layak didaur ulang."
  },
  plastic: {
    nama: "Plastik Daur Ulang",
    tong: "Kuning - Anorganik",
    binKey: "kuning",
    arahan: "Buang ke tempat sampah Kuning (Anorganik).",
    catatan: "Pastikan botol atau wadah plastik bersih dan kering dari sisa cairan atau makanan agar lebih mudah dipilah dan didaur ulang."
  },
  plastic_residu: {
    nama: "Plastik Residu",
    tong: "Abu-abu - Residu",
    binKey: "abu",
    arahan: "Buang ke tempat sampah Abu-abu (Residu).",
    catatan: "Bungkus sachet berlapis, kresek tipis, atau plastik terkontaminasi memiliki nilai daur ulang rendah sehingga dipisahkan dari plastik keras."
  },
  tissue: {
    nama: "Tisu Bekas",
    tong: "Abu-abu - Residu",
    binKey: "abu",
    arahan: "Buang ke tempat sampah Abu-abu (Residu).",
    catatan: "Serat tisu terlalu pendek dan umumnya sudah terkontaminasi sehingga tidak dapat didaur ulang bersama kertas biasa."
  },
  trash: {
    nama: "Sampah Residu",
    tong: "Abu-abu - Residu",
    binKey: "abu",
    arahan: "Buang ke tempat sampah Abu-abu (Residu).",
    catatan: "Kategori sampah ini (termasuk kemasan minuman berlapis/UHT, styrofoam, dan residu campuran) sulit didaur ulang secara konvensional. Pastikan tidak tercampur limbah B3."
  }
};

const splashScreen = document.getElementById("splashScreen");
const authSection = document.getElementById("authSection");
const appUtama = document.getElementById("appUtama");
const headerAtas = document.getElementById("headerAtas");
const btnKembaliHeader = document.getElementById("btnKembaliHeader");
const navBawah = document.getElementById("navBawah");

const btnMulaiSekarang = document.getElementById("btnMulaiSekarang");
const formLoginWrap = document.getElementById("formLoginWrap");
const formRegisterWrap = document.getElementById("formRegisterWrap");
const linkKeRegister = document.getElementById("linkKeRegister");
const linkKeLogin = document.getElementById("linkKeLogin");
const formLogin = document.getElementById("formLogin");
const formRegister = document.getElementById("formRegister");
const pesanLogin = document.getElementById("pesanLogin");
const pesanRegister = document.getElementById("pesanRegister");

const semuaTab = document.querySelectorAll(".tab-konten");
const semuaItemNav = document.querySelectorAll(".item-nav");

const btnBukaKamera = document.getElementById("btnBukaKamera");
const inputGaleriHome = document.getElementById("inputGaleriHome");
const kotakPreviewHome = document.getElementById("kotakPreviewHome");
const imgPreviewHome = document.getElementById("imgPreviewHome");
const btnDeteksiUpload = document.getElementById("btnDeteksiUpload");

const videoKamera = document.getElementById("videoKamera");
const canvasFoto = document.getElementById("canvasFoto");
const kotakRoi = document.querySelector(".kotak-roi");
const btnKembaliKamera = document.getElementById("btnKembaliKamera");
const btnFlashKamera = document.getElementById("btnFlashKamera");
const btnGantiKamera = document.getElementById("btnGantiKamera");
const btnInfoKamera = document.getElementById("btnInfoKamera");
const inputGaleriKamera = document.getElementById("inputGaleriKamera");
const btnShutter = document.getElementById("btnShutter");
const btnToggleHD = document.getElementById("btnToggleHD");
const inputKameraBawaan = document.getElementById("inputKameraBawaan");
const teksModeHD = document.getElementById("teksModeHD");

const modalPanduanSampah = document.getElementById("modalPanduanSampah");
const btnTutupPanduan = document.getElementById("btnTutupPanduan");

const panelHasil = document.getElementById("panelHasil");
const hasilLoading = document.getElementById("hasilLoading");
const hasilKetemu = document.getElementById("hasilKetemu");
const hasilTidakDikenali = document.getElementById("hasilTidakDikenali");
const hasilError = document.getElementById("hasilError");

const fotoHasilScan = document.getElementById("fotoHasilScan");
const badgeTongHasil = document.getElementById("badgeTongHasil");
const namaSampahHasil = document.getElementById("namaSampahHasil");
const teksKeyakinanHasil = document.getElementById("teksKeyakinanHasil");
const gambarTongHasil = document.getElementById("gambarTongHasil");
const judulArahanHasil = document.getElementById("judulArahanHasil");
const catatanHasil = document.getElementById("catatanHasil");
const metrikConf = document.getElementById("metrikConf");
const metrikEntropy = document.getElementById("metrikEntropy");
const metrikWaktu = document.getElementById("metrikWaktu");
const daftarTop3 = document.getElementById("daftarTop3");

const fotoHasilUnknown = document.getElementById("fotoHasilUnknown");
const badgeUnknown = document.getElementById("badgeUnknown");
const judulTidakDikenali = document.getElementById("judulTidakDikenali");
const subTidakDikenali = document.getElementById("subTidakDikenali");
const kotakPeringatanUnknown = document.querySelector(".kartu-peringatan-unknown");
const pesanTidakDikenali = document.getElementById("pesanTidakDikenali");
const metrikConfUnknown = document.getElementById("metrikConfUnknown");
const metrikEntropyUnknown = document.getElementById("metrikEntropyUnknown");
const metrikWaktuUnknown = document.getElementById("metrikWaktuUnknown");
const daftarTop3Unknown = document.getElementById("daftarTop3Unknown");
const pesanError = document.getElementById("pesanError");

const btnScanLagi = document.getElementById("btnScanLagi");
const btnCobaLagiUnknown = document.getElementById("btnCobaLagiUnknown");
const btnKembaliError = document.getElementById("btnKembaliError");

const filterTanggalRiwayat = document.getElementById("filterTanggalRiwayat");
const btnResetTanggal = document.getElementById("btnResetTanggal");
const riwayatKosong = document.getElementById("riwayatKosong");
const riwayatAdaIsi = document.getElementById("riwayatAdaIsi");
const grafikDonat = document.getElementById("grafikDonat");
const legendaDonat = document.getElementById("legendaDonat");
const listRiwayatScan = document.getElementById("listRiwayatScan");
const btnMulaiDeteksiRiwayat = document.getElementById("btnMulaiDeteksiRiwayat");

const profilNama = document.getElementById("profilNama");
const profilEmail = document.getElementById("profilEmail");
const statTotalScan = document.getElementById("statTotalScan");
const statAkunDibuat = document.getElementById("statAkunDibuat");
const statTerakhirLogin = document.getElementById("statTerakhirLogin");

const btnBukaLogout = document.getElementById("btnBukaLogout");
const modalLogout = document.getElementById("modalLogout");
const btnBatalLogout = document.getElementById("btnBatalLogout");
const btnYaLogout = document.getElementById("btnYaLogout");

const areaKamera = document.querySelector(".area-kamera");
const fotoLatarHasil = document.getElementById("fotoLatarHasil");
const indikatorAuto = document.getElementById("indikatorAuto");
const teksAuto = document.getElementById("teksAuto");
const barAuto = document.getElementById("barAuto");
const judulRingkasan = document.getElementById("judulRingkasan");
const btnHariIni = document.getElementById("btnHariIni");
const labelAkun = document.getElementById("labelAkun");
const kartuTamu = document.getElementById("kartuTamu");
const badgeTamu = document.getElementById("badgeTamu");
const btnDaftarDariTamu = document.getElementById("btnDaftarDariTamu");
const judulLogout = document.getElementById("judulLogout");
const teksLogout = document.getElementById("teksLogout");

let fileTerpilih = null;
let urlPreviewTerpilih = "";
let streamKamera = null;
let arahKamera = "environment";
let pakaiHD = true;
let nyalaFlash = false;
let idKameraTorch = null;
let menungguKameraBawaan = false;

function tampilPesanAuth(el, teks, sukses = false) {
  if (!el) return;
  el.textContent = teks;
  el.classList.toggle("sukses", !!sukses);
  el.style.display = teks ? "block" : "none";
}

function tampilAuth(mode) {
  splashScreen.style.display = "none";
  appUtama.style.display = "none";
  authSection.style.display = "flex";
  tampilPesanAuth(pesanLogin, "");
  tampilPesanAuth(pesanRegister, "");

  if (mode === "register") {
    formRegisterWrap.style.display = "block";
    formLoginWrap.style.display = "none";
  } else {
    formLoginWrap.style.display = "block";
    formRegisterWrap.style.display = "none";
  }
}

const KEY_DAFTAR_AKUN = "binlens_daftar_akun";
const KEY_SESI = "binlens_sesi";

function ambilDaftarAkun() {
  try {
    const daftar = JSON.parse(localStorage.getItem(KEY_DAFTAR_AKUN) || "[]");
    if (Array.isArray(daftar)) return daftar;
  } catch {}
  return [];
}

function simpanDaftarAkun(daftar) {
  localStorage.setItem(KEY_DAFTAR_AKUN, JSON.stringify(daftar));
}

(function migrasiAkunLama() {
  try {
    const lama = JSON.parse(localStorage.getItem("binlens_akun") || "null");
    if (lama && lama.email) {
      const daftar = ambilDaftarAkun();
      if (!daftar.some((a) => a.email.toLowerCase() === String(lama.email).toLowerCase())) {
        daftar.push(lama);
        simpanDaftarAkun(daftar);
        const riwayatLama = localStorage.getItem("binlens_riwayat");
        if (riwayatLama) {
          localStorage.setItem("binlens_riwayat_" + String(lama.email).toLowerCase(), riwayatLama);
        }
      }
      localStorage.removeItem("binlens_akun");
      localStorage.removeItem("binlens_riwayat");
      localStorage.removeItem(KEY_SESI);
    }
  } catch {}
})();

function ambilAkunTerdaftar() {
  const emailSesi = localStorage.getItem(KEY_SESI);
  if (!emailSesi) return null;
  return ambilDaftarAkun().find((a) => a.email.toLowerCase() === emailSesi.toLowerCase()) || null;
}

function simpanAkunAktif(akunBaru) {
  const daftar = ambilDaftarAkun().map((a) =>
    a.email.toLowerCase() === akunBaru.email.toLowerCase() ? akunBaru : a
  );
  simpanDaftarAkun(daftar);
}

const ID_TAMU = "__tamu__";
const KEY_RIWAYAT_TAMU = "binlens_riwayat_tamu";

function sedangTamu() {
  return localStorage.getItem(KEY_SESI) === ID_TAMU;
}

function ambilPengguna() {
  if (sedangTamu()) {
    return { nama: "Tamu", email: "Tanpa akun", dibuat: "-", terakhirLogin: "-", tamu: true };
  }
  return ambilAkunTerdaftar();
}

function keyRiwayat() {
  if (sedangTamu()) return KEY_RIWAYAT_TAMU;
  const akun = ambilAkunTerdaftar();
  return "binlens_riwayat_" + (akun ? akun.email.toLowerCase() : "kosong");
}

function modeAuthAwal() {
  return ambilDaftarAkun().length > 0 ? "login" : "register";
}

function tanggalLokal(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const t = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${t}`;
}

const namaBulanPanjang = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember"
];
const namaBulanPendek = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

function formatTanggalPanjang(iso) {
  const [y, m, t] = iso.split("-").map(Number);
  return `${t} ${namaBulanPanjang[m - 1]} ${y}`;
}

function formatTanggalPendek(iso) {
  const [, m, t] = iso.split("-").map(Number);
  return `${t} ${namaBulanPendek[m - 1]}`;
}

function resetPreviewHome() {
  fileTerpilih = null;
  urlPreviewTerpilih = "";
  if (imgPreviewHome) imgPreviewHome.removeAttribute("src");
  if (kotakPreviewHome) kotakPreviewHome.style.display = "none";
  if (inputGaleriHome) inputGaleriHome.value = "";
}

function tampilAplikasi(halAwal = "hal-deteksi") {
  const pengguna = ambilPengguna();

  if (!pengguna) {
    tampilAuth(modeAuthAwal());
    return;
  }

  splashScreen.style.display = "none";
  authSection.style.display = "none";
  appUtama.style.display = "flex";
  if (filterTanggalRiwayat) filterTanggalRiwayat.value = tanggalLokal(new Date());
  updateProfil();
  renderRiwayat();
  bukaHalaman(halAwal);
}

btnMulaiSekarang?.addEventListener("click", () => {
  if (ambilPengguna()) {
    tampilAplikasi("hal-deteksi");
  } else {
    tampilAuth(modeAuthAwal());
  }
});

linkKeRegister?.addEventListener("click", (e) => {
  e.preventDefault();
  tampilAuth("register");
});

linkKeLogin?.addEventListener("click", (e) => {
  e.preventDefault();
  tampilAuth("login");
});

function formatWaktuSekarang(tgl) {
  const bulan = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];
  const jam = String(tgl.getHours()).padStart(2, "0");
  const menit = String(tgl.getMinutes()).padStart(2, "0");
  return `${tgl.getDate()} ${bulan[tgl.getMonth()]} ${tgl.getFullYear()}, ${jam}:${menit}`;
}

formRegister?.addEventListener("submit", (e) => {
  e.preventDefault();
  tampilPesanAuth(pesanRegister, "");

  const nama = document.getElementById("regNama").value.trim();
  const email = document.getElementById("regEmail").value.trim().toLowerCase();
  const pass = document.getElementById("regPass").value;
  const konfirm = document.getElementById("regKonfirmPass").value;

  if (!nama || !email || !pass) {
    tampilPesanAuth(pesanRegister, "Lengkapi semua data pendaftaran terlebih dahulu.");
    return;
  }
  if (pass.length < 4) {
    tampilPesanAuth(pesanRegister, "Password minimal 4 karakter.");
    return;
  }
  if (pass !== konfirm) {
    tampilPesanAuth(pesanRegister, "Konfirmasi password tidak cocok.");
    return;
  }

  const daftar = ambilDaftarAkun();
  if (daftar.some((a) => a.email.toLowerCase() === email)) {
    tampilPesanAuth(pesanRegister, "Email sudah terdaftar. Silakan masuk.");
    return;
  }
  if (daftar.some((a) => String(a.nama).toLowerCase() === nama.toLowerCase())) {
    tampilPesanAuth(pesanRegister, "Nama sudah dipakai akun lain. Gunakan nama berbeda.");
    return;
  }

  const waktuSekarang = formatWaktuSekarang(new Date());
  daftar.push({
    nama,
    email,
    password: pass,
    dibuat: waktuSekarang,
    terakhirLogin: waktuSekarang
  });
  simpanDaftarAkun(daftar);
  formRegister.reset();
  tampilAuth("login");
  document.getElementById("loginNama").value = email;
  tampilPesanAuth(pesanLogin, "Akun berhasil dibuat! Silakan masuk dengan akun yang baru kamu daftarkan.", true);
  document.getElementById("loginPass").focus();
});

formLogin?.addEventListener("submit", (e) => {
  e.preventDefault();
  tampilPesanAuth(pesanLogin, "");

  const idInput = document.getElementById("loginNama").value.trim().toLowerCase();
  const passInput = document.getElementById("loginPass").value;
  const daftar = ambilDaftarAkun();

  if (daftar.length === 0) {
    tampilPesanAuth(pesanLogin, "Belum ada akun. Silakan daftar terlebih dahulu.");
    return;
  }

  const akun = daftar.find(
    (a) => String(a.nama).toLowerCase() === idInput || a.email.toLowerCase() === idInput
  );

  if (!akun) {
    tampilPesanAuth(pesanLogin, "Akun tidak ditemukan. Periksa nama/email atau daftar dulu.");
    return;
  }
  if (passInput !== akun.password) {
    tampilPesanAuth(pesanLogin, "Password salah.");
    return;
  }

  simpanAkunAktif({ ...akun, terakhirLogin: formatWaktuSekarang(new Date()) });
  localStorage.removeItem(KEY_RIWAYAT_TAMU);
  localStorage.setItem(KEY_SESI, akun.email.toLowerCase());
  formLogin.reset();
  tampilAplikasi("hal-deteksi");
});

document.querySelectorAll(".btn-tamu").forEach((btn) => {
  btn.addEventListener("click", () => {
    localStorage.removeItem(KEY_RIWAYAT_TAMU);
    localStorage.setItem(KEY_SESI, ID_TAMU);
    tampilAplikasi("hal-deteksi");
  });
});

btnDaftarDariTamu?.addEventListener("click", () => {
  keluarSesi();
  tampilAuth("register");
});

function keluarSesi() {
  if (sedangTamu()) localStorage.removeItem(KEY_RIWAYAT_TAMU);
  localStorage.removeItem(KEY_SESI);
  resetPreviewHome();
  matikanKamera();
  tutupPanelHasil();
}

function updateProfil() {
  const pengguna = ambilPengguna();
  if (!pengguna) return;
  const tamu = !!pengguna.tamu;

  const dataRiwayat = ambilRiwayat();
  if (profilNama) profilNama.textContent = pengguna.nama;
  if (profilEmail) profilEmail.textContent = pengguna.email;
  if (statTotalScan) statTotalScan.textContent = `${dataRiwayat.length} kali`;
  if (statAkunDibuat) statAkunDibuat.textContent = pengguna.dibuat;
  if (statTerakhirLogin) statTerakhirLogin.textContent = pengguna.terakhirLogin || "-";

  if (labelAkun) labelAkun.textContent = tamu ? "Mode Tamu" : "Akun lokal";
  if (kartuTamu) kartuTamu.style.display = tamu ? "block" : "none";
  if (badgeTamu) badgeTamu.style.display = tamu ? "inline-block" : "none";
  if (btnBukaLogout) btnBukaLogout.textContent = tamu ? "KELUAR" : "LOGOUT";
}

function bukaHalaman(idHal) {
  semuaTab.forEach((sec) => sec.classList.toggle("aktif", sec.id === idHal));
  semuaItemNav.forEach((btn) => btn.classList.toggle("aktif", btn.dataset.hal === idHal));

  const sedangKamera = idHal === "hal-kamera";
  document.body.classList.toggle("sedang-kamera", sedangKamera);
  if (headerAtas) headerAtas.style.display = sedangKamera ? "none" : "flex";
  if (btnKembaliHeader) {
    btnKembaliHeader.style.visibility = idHal === "hal-deteksi" ? "hidden" : "visible";
  }
  if (navBawah) navBawah.style.display = sedangKamera ? "none" : "grid";

  if (!sedangKamera) {
    matikanKamera();
    tutupPanelHasil();
  }
  if (idHal === "hal-riwayat") {
    renderRiwayat();
  }
  if (idHal === "hal-profil") {
    updateProfil();
  }
}

semuaItemNav.forEach((btn) => {
  btn.addEventListener("click", () => bukaHalaman(btn.dataset.hal));
});

btnKembaliHeader?.addEventListener("click", () => bukaHalaman("hal-deteksi"));
document.getElementById("btnKeProfil")?.addEventListener("click", () => bukaHalaman("hal-profil"));

btnMulaiDeteksiRiwayat?.addEventListener("click", () => {
  bukaHalaman("hal-kamera");
  nyalakanKamera();
});

function siapkanGambarUpload(file, maxSide = 640, quality = 0.88) {
  return new Promise((resolve) => {
    const objUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const rasio = Math.min(1, maxSide / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * rasio));
        const h = Math.max(1, Math.round(img.height * rasio));

        const c = document.createElement("canvas");
        c.width = w;
        c.height = h;
        const ctx = c.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);

        const previewUrl = c.toDataURL("image/jpeg", quality);
        c.toBlob(
          (blob) => {
            URL.revokeObjectURL(objUrl);
            resolve({ blob: blob || file, previewUrl });
          },
          "image/jpeg",
          quality
        );
      } catch {
        resolve({ blob: file, previewUrl: objUrl });
      }
    };
    img.onerror = () => {
      resolve({ blob: file, previewUrl: objUrl });
    };
    img.src = objUrl;
  });
}

function buatPreviewJelas(file, maks = 1280, quality = 0.92) {
  return new Promise((resolve) => {
    const objUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const rasio = Math.min(1, maks / Math.max(img.width, img.height));
        const c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(img.width * rasio));
        c.height = Math.max(1, Math.round(img.height * rasio));
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL("image/jpeg", quality));
      } catch {
        resolve("");
      }
      URL.revokeObjectURL(objUrl);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objUrl);
      resolve("");
    };
    img.src = objUrl;
  });
}

inputGaleriHome?.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  fileTerpilih = file;
  urlPreviewTerpilih = URL.createObjectURL(file);
  imgPreviewHome.src = urlPreviewTerpilih;
  kotakPreviewHome.style.display = "block";
});

btnDeteksiUpload?.addEventListener("click", async () => {
  if (!fileTerpilih) return;
  const file = fileTerpilih;
  resetPreviewHome();
  bukaHalaman("hal-kamera");
  const { blob, previewUrl } = await siapkanGambarUpload(file);
  await kirimPrediksi(blob, previewUrl);
});

btnBukaKamera?.addEventListener("click", () => {
  bukaHalaman("hal-kamera");
  nyalakanKamera();
});

btnKembaliKamera?.addEventListener("click", () => {
  if (panelHasil.style.display === "block") {
    tutupPanelHasil();
    nyalakanKamera();
  } else {
    bukaHalaman("hal-deteksi");
  }
});

btnInfoKamera?.addEventListener("click", () => {
  modalPanduanSampah.style.display = "flex";
});

btnTutupPanduan?.addEventListener("click", () => {
  modalPanduanSampah.style.display = "none";
});

btnGantiKamera?.addEventListener("click", async () => {
  arahKamera = arahKamera === "environment" ? "user" : "environment";
  idKameraTorch = null;
  const labelKamera = btnGantiKamera.querySelector("span");
  if (labelKamera) {
    labelKamera.textContent = arahKamera === "environment" ? "Putar" : "Depan";
  }
  btnGantiKamera.classList.toggle("aktif-kontrol", arahKamera === "user");

  if (streamKamera) {
    await nyalakanKamera();
  }
});

function pulihkanSetelahKameraBawaanBatal() {
  if (!menungguKameraBawaan) return;
  menungguKameraBawaan = false;
  const diHalamanKamera = document.getElementById("hal-kamera")?.classList.contains("aktif");
  if (diHalamanKamera && panelHasil.style.display !== "block") {
    nyalakanKamera();
  }
}

btnToggleHD?.addEventListener("click", () => {
  if (!inputKameraBawaan) return;
  menungguKameraBawaan = true;
  matikanKamera();
  inputKameraBawaan.click();
});

inputKameraBawaan?.addEventListener("change", async (e) => {
  const file = e.target.files?.[0];
  e.target.value = "";
  if (!file) {
    pulihkanSetelahKameraBawaanBatal();
    return;
  }
  menungguKameraBawaan = false;
  const { blob, previewUrl } = await siapkanGambarUpload(file);
  const previewJelas = await buatPreviewJelas(file);
  await kirimPrediksi(blob, previewJelas || previewUrl);
});

inputKameraBawaan?.addEventListener("cancel", pulihkanSetelahKameraBawaanBatal);
window.addEventListener("focus", () => setTimeout(pulihkanSetelahKameraBawaanBatal, 1500));
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") setTimeout(pulihkanSetelahKameraBawaanBatal, 1500);
});

let timerToastKamera = null;

function tampilToastKamera(teks) {
  let el = document.getElementById("toastKamera");
  if (!el) {
    el = document.createElement("div");
    el.id = "toastKamera";
    el.className = "toast-kamera";
    areaKamera?.appendChild(el);
  }
  el.textContent = teks;
  el.classList.add("tampil");
  clearTimeout(timerToastKamera);
  timerToastKamera = setTimeout(() => el.classList.remove("tampil"), 3500);
}

function adaTorch(track) {
  try {
    const caps = track?.getCapabilities ? track.getCapabilities() : {};
    return !!caps.torch;
  } catch {
    return false;
  }
}

async function terapkanTorch(track, hidup) {
  try {
    await track.applyConstraints({ advanced: [{ torch: hidup }] });
    const settings = track.getSettings ? track.getSettings() : {};
    if (typeof settings.torch === "boolean" && settings.torch !== hidup) return false;
    return true;
  } catch {
    return false;
  }
}

// Banyak HP Android punya beberapa lensa belakang; hanya sebagian yang punya senter.
async function cobaLensaBelakangDenganTorch() {
  try {
    const semua = (await navigator.mediaDevices.enumerateDevices()).filter((d) => d.kind === "videoinput");
    let kandidat = semua.filter((d) => /back|rear|belakang|environment/i.test(d.label));
    if (kandidat.length === 0) kandidat = semua.filter((d) => !/front|user|depan/i.test(d.label));
    for (const d of kandidat.slice(0, 4)) {
      idKameraTorch = d.deviceId;
      const nyala = await nyalakanKamera(true);
      if (nyala && adaTorch(streamKamera.getVideoTracks()[0])) return true;
    }
  } catch {}
  idKameraTorch = null;
  await nyalakanKamera(true);
  return false;
}

function aturTampilanFlash(hidup) {
  nyalaFlash = hidup;
  const labelFlash = btnFlashKamera.querySelector("span");
  if (labelFlash) labelFlash.textContent = hidup ? "Flash ON" : "Flash";
  btnFlashKamera.classList.toggle("aktif-kontrol", hidup);
}

btnFlashKamera?.addEventListener("click", async () => {
  if (!streamKamera) return;
  const targetHidup = !nyalaFlash;

  if (!targetHidup) {
    const trackAktif = streamKamera.getVideoTracks()[0];
    if (trackAktif) await terapkanTorch(trackAktif, false);
    aturTampilanFlash(false);
    return;
  }

  if (arahKamera === "user") {
    tampilToastKamera("Flash hanya tersedia di kamera belakang.");
    return;
  }

  let berhasil = false;
  let track = streamKamera.getVideoTracks()[0];
  if (adaTorch(track)) {
    berhasil = await terapkanTorch(track, true);
  } else {
    const ketemu = await cobaLensaBelakangDenganTorch();
    if (ketemu && streamKamera) {
      track = streamKamera.getVideoTracks()[0];
      berhasil = await terapkanTorch(track, true);
    }
  }

  if (berhasil) {
    aturTampilanFlash(true);
  } else {
    aturTampilanFlash(false);
    tampilToastKamera("Flash tidak didukung browser ini. Pakai tombol Kamera HD untuk flash kamera bawaan HP.");
  }
});

inputGaleriKamera?.addEventListener("change", async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  e.target.value = "";
  matikanKamera();
  const { blob, previewUrl } = await siapkanGambarUpload(file);
  await kirimPrediksi(blob, previewUrl);
});

async function nyalakanKamera(senyap = false) {
  matikanKamera();
  try {
    streamKamera = await navigator.mediaDevices.getUserMedia({
      video: {
        ...(idKameraTorch ? { deviceId: { exact: idKameraTorch } } : { facingMode: { ideal: arahKamera } }),
        width: pakaiHD ? { ideal: 1920 } : { ideal: 640 },
        height: pakaiHD ? { ideal: 1080 } : { ideal: 480 }
      },
      audio: false
    });
    videoKamera.srcObject = streamKamera;
    videoKamera.classList.toggle("mirror", arahKamera === "user");
    await videoKamera.play().catch(() => {});

    const track = streamKamera.getVideoTracks()[0];
    const caps = track?.getCapabilities ? track.getCapabilities() : {};
    if (caps && Array.isArray(caps.focusMode) && caps.focusMode.includes("continuous")) {
      track.applyConstraints({ advanced: [{ focusMode: "continuous" }] }).catch(() => {});
    }

    mulaiAutoScan();
    return true;
  } catch {
    if (!senyap) tampilPanelHasil("error", "Izin kamera ditolak atau kamera tidak tersedia.");
    return false;
  }
}

function matikanKamera() {
  hentikanAutoScan();
  if (streamKamera) {
    streamKamera.getTracks().forEach((tr) => tr.stop());
    streamKamera = null;
  }
  nyalaFlash = false;
  if (btnFlashKamera) {
    const labelFlash = btnFlashKamera.querySelector("span");
    if (labelFlash) labelFlash.textContent = "Flash";
    btnFlashKamera.classList.remove("aktif-kontrol");
  }
}

function hitungKoordinatRoi(vw, vh) {
  if (kotakRoi && videoKamera) {
    const vRect = videoKamera.getBoundingClientRect();
    const bRect = kotakRoi.getBoundingClientRect();
    if (vRect.width > 0 && vRect.height > 0 && bRect.width > 0 && bRect.height > 0) {
      const scale = Math.max(vRect.width / vw, vRect.height / vh);
      const renderedW = vw * scale;
      const renderedH = vh * scale;
      const offsetX = (renderedW - vRect.width) / 2;
      const offsetY = (renderedH - vRect.height) / 2;

      let sx = ((bRect.left - vRect.left) + offsetX) / scale;
      let sy = ((bRect.top - vRect.top) + offsetY) / scale;
      let sw = bRect.width / scale;
      let sh = bRect.height / scale;

      sx = Math.max(0, Math.min(vw - 1, sx));
      sy = Math.max(0, Math.min(vh - 1, sy));
      sw = Math.max(1, Math.min(vw - sx, sw));
      sh = Math.max(1, Math.min(vh - sy, sh));
      return { sx, sy, sw, sh };
    }
  }

  const sw = Math.floor(vw * 0.72);
  const sh = Math.floor(vh * 0.56);
  return {
    sx: Math.floor((vw - sw) / 2),
    sy: Math.floor((vh - sh) / 2),
    sw,
    sh
  };
}

function jepretFoto() {
  hentikanAutoScan();
  if (!videoKamera.videoWidth || !videoKamera.videoHeight) {
    tampilPanelHasil(
      "error",
      "Kamera tidak terdeteksi di perangkat ini. Klik Galeri untuk memilih foto dan mengetes deteksi AI."
    );
    return;
  }

  const vw = videoKamera.videoWidth;
  const vh = videoKamera.videoHeight;
  const { sx, sy, sw, sh } = hitungKoordinatRoi(vw, vh);

  canvasFoto.width = MODEL_INPUT_SIZE;
  canvasFoto.height = MODEL_INPUT_SIZE;
  const ctx = canvasFoto.getContext("2d");
  ctx.drawImage(videoKamera, sx, sy, sw, sh, 0, 0, MODEL_INPUT_SIZE, MODEL_INPUT_SIZE);

  const skalaJelas = Math.min(1, 1280 / Math.max(sw, sh));
  const kanvasJelas = document.createElement("canvas");
  kanvasJelas.width = Math.max(1, Math.round(sw * skalaJelas));
  kanvasJelas.height = Math.max(1, Math.round(sh * skalaJelas));
  kanvasJelas.getContext("2d").drawImage(videoKamera, sx, sy, sw, sh, 0, 0, kanvasJelas.width, kanvasJelas.height);
  const dataUrlJelas = kanvasJelas.toDataURL("image/jpeg", 0.92);
  canvasFoto.toBlob(async (blob) => {
    if (!blob) return;
    matikanKamera();
    await kirimPrediksi(blob, dataUrlJelas);
  }, "image/jpeg", 0.85);
}

btnShutter?.addEventListener("click", jepretFoto);

const DURASI_AUTO_MS = 3000;
const AMBANG_GERAK = 20;
const TEKS_AWAL_AUTO = "Arahkan ke objek, tahan 3 detik untuk scan otomatis";
const canvasSampel = document.createElement("canvas");
canvasSampel.width = 32;
canvasSampel.height = 24;
let timerAuto = null;
let framePrev = null;
let mulaiStabil = 0;
let gerakBeruntun = 0;

function aturIndikatorAuto(teks, persen) {
  if (teksAuto) teksAuto.textContent = teks;
  if (barAuto) barAuto.style.width = `${persen}%`;
}

function resetAuto(teks = TEKS_AWAL_AUTO) {
  mulaiStabil = 0;
  gerakBeruntun = 0;
  aturIndikatorAuto(teks, 0);
}

function ambilSampelFrame() {
  const vw = videoKamera.videoWidth;
  const vh = videoKamera.videoHeight;
  if (!vw || !vh) return null;
  const { sx, sy, sw, sh } = hitungKoordinatRoi(vw, vh);
  const ctx = canvasSampel.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(videoKamera, sx, sy, sw, sh, 0, 0, 32, 24);
  const px = ctx.getImageData(0, 0, 32, 24).data;
  const gray = new Float32Array(32 * 24);
  let total = 0;
  for (let i = 0; i < gray.length; i++) {
    const g = px[i * 4] * 0.299 + px[i * 4 + 1] * 0.587 + px[i * 4 + 2] * 0.114;
    gray[i] = g;
    total += g;
  }
  const mean = total / gray.length;
  let varSum = 0;
  for (let i = 0; i < gray.length; i++) varSum += (gray[i] - mean) ** 2;
  return { data: gray, mean, std: Math.sqrt(varSum / gray.length) };
}

function cekAutoScan() {
  if (!streamKamera) {
    hentikanAutoScan();
    return;
  }
  if (panelHasil.style.display === "block" || modalPanduanSampah.style.display === "flex") {
    resetAuto();
    return;
  }

  const f = ambilSampelFrame();
  if (!f) {
    resetAuto();
    return;
  }

  if (f.mean < 25 || f.std < 10) {
    framePrev = f.data;
    resetAuto("Arahkan kamera ke objek sampah");
    return;
  }

  let selisih = Infinity;
  if (framePrev) {
    let jumlah = 0;
    for (let i = 0; i < f.data.length; i++) jumlah += Math.abs(f.data[i] - framePrev[i]);
    selisih = jumlah / f.data.length;
  }
  framePrev = f.data;

  if (selisih > AMBANG_GERAK) {
    gerakBeruntun++;
    if (gerakBeruntun >= 2) {
      resetAuto("Tahan kamera agar tetap stabil pada objek");
    }
    return;
  }
  gerakBeruntun = 0;

  if (!mulaiStabil) mulaiStabil = Date.now();
  const lewat = Date.now() - mulaiStabil;
  const sisa = Math.max(0, Math.ceil((DURASI_AUTO_MS - lewat) / 1000));
  aturIndikatorAuto(`Objek terdeteksi stabil... scan dalam ${sisa} detik`, Math.min(100, (lewat / DURASI_AUTO_MS) * 100));

  if (lewat >= DURASI_AUTO_MS) {
    jepretFoto();
  }
}

function mulaiAutoScan() {
  hentikanAutoScan();
  framePrev = null;
  resetAuto();
  if (indikatorAuto) indikatorAuto.style.display = "block";
  timerAuto = setInterval(cekAutoScan, 250);
}

function hentikanAutoScan() {
  if (timerAuto) {
    clearInterval(timerAuto);
    timerAuto = null;
  }
  mulaiStabil = 0;
  framePrev = null;
  if (indikatorAuto) indikatorAuto.style.display = "none";
}

function setLatarHasil(src) {
  if (!fotoLatarHasil) return;
  if (src) {
    fotoLatarHasil.src = src;
    fotoLatarHasil.style.display = "block";
  } else {
    fotoLatarHasil.removeAttribute("src");
    fotoLatarHasil.style.display = "none";
  }
}

function tutupPanelHasil() {
  panelHasil.style.display = "none";
  areaKamera?.classList.remove("mode-hasil");
  setLatarHasil("");
}

function tampilPanelHasil(status, msg = "") {
  panelHasil.style.display = "block";
  areaKamera?.classList.add("mode-hasil");
  hasilLoading.style.display = status === "loading" ? "block" : "none";
  hasilKetemu.style.display = status === "found" ? "block" : "none";
  hasilTidakDikenali.style.display = status === "unknown" ? "block" : "none";
  hasilError.style.display = status === "error" ? "block" : "none";

  if (status === "unknown" && msg) pesanTidakDikenali.textContent = msg;
  if (status === "error" && msg) pesanError.textContent = msg;
}

function isiDaftarTop3(container, items) {
  if (!container) return;
  container.innerHTML = "";
  (Array.isArray(items) ? items : []).forEach((item) => {
    const span = document.createElement("span");
    span.className = "chip-top3";
    const infoFallback = infoKelasSampah[String(item.key || "").toLowerCase()] || {};
    span.textContent = `${item.nama || infoFallback.nama || item.key} : ${item.prob}%`;
    container.appendChild(span);
  });
}

btnScanLagi?.addEventListener("click", () => {
  tutupPanelHasil();
  nyalakanKamera();
});

btnCobaLagiUnknown?.addEventListener("click", () => {
  tutupPanelHasil();
  nyalakanKamera();
});

btnKembaliError?.addEventListener("click", () => {
  tutupPanelHasil();
  bukaHalaman("hal-deteksi");
});

async function kirimPrediksi(blob, previewSrc) {
  setLatarHasil(previewSrc);
  tampilPanelHasil("loading");

  const formData = new FormData();
  formData.append("file", blob, "foto.jpg");
  const mulai = performance.now();

  try {
    const res = await fetch(`${API_URL}/predict`, {
      method: "POST",
      body: formData
    });
    const waktuTotal = Math.round(performance.now() - mulai);
    const rawText = await res.text();
    let data = null;
    try {
      data = rawText ? JSON.parse(rawText) : null;
    } catch {}

    if (!res.ok || !data) {
      throw new Error((data && data.detail) || `Error ${res.status}: Respons server tidak valid.`);
    }

    const latencyAi = Number(data.latency_ms ?? 0);
    const waktuJaringan = Math.max(0, Math.round(waktuTotal - latencyAi));
    const conf = Number(data.confidence ?? 0);
    const entropyText = data.entropy !== undefined ? Number(data.entropy).toFixed(3) : "-";
    const waktuText = `${data.latency_ms ?? "-"} / ${waktuJaringan} ms`;

    if (data.status === "tidak_dikenali") {
      const isNoWaste = data.reason === "no_waste" || String(data.class_key || "").toLowerCase() === "no_waste";

      if (previewSrc && fotoHasilUnknown) fotoHasilUnknown.src = previewSrc;

      if (badgeUnknown) {
        badgeUnknown.textContent = isNoWaste ? "Tidak Ada Sampah" : "Perlu Scan Ulang";
        badgeUnknown.classList.toggle("badge-unknown-netral", isNoWaste);
        badgeUnknown.classList.toggle("badge-unknown-ragu", !isNoWaste);
      }

      if (judulTidakDikenali) {
        judulTidakDikenali.textContent = isNoWaste ? "Bukan Objek Sampah" : "Objek Kurang Jelas";
      }

      if (subTidakDikenali) {
        subTidakDikenali.textContent = isNoWaste
          ? "Tangan kosong atau latar tanpa objek sampah"
          : `Penyaringan ketidakpastian aktif (min ${data.threshold_conf ?? 72}%, maks entropy ${data.threshold_entropy ?? 0.75})`;
      }

      if (kotakPeringatanUnknown) {
        kotakPeringatanUnknown.classList.toggle("netral", isNoWaste);
      }

      if (metrikConfUnknown) metrikConfUnknown.textContent = `${conf.toFixed(1)}%`;
      if (metrikEntropyUnknown) metrikEntropyUnknown.textContent = entropyText;
      if (metrikWaktuUnknown) metrikWaktuUnknown.textContent = waktuText;
      isiDaftarTop3(daftarTop3Unknown, data.top3);

      tampilPanelHasil(
        "unknown",
        data.pesan ||
          (isNoWaste
            ? "Tidak terdeteksi objek sampah. Arahkan kamera lebih dekat ke objek sampah di dalam bingkai pindai."
            : "Objek kurang jelas atau meragukan. Letakkan objek di latar polos, dekatkan ke dalam bingkai, dan pastikan cahaya cukup.")
      );
      return;
    }

    const key = String(data.class_key || "").toLowerCase();
    const info = infoKelasSampah[key] || {};
    const binKey = String(data.bin_key || info.binKey || "").toLowerCase();
    const nama = data.jenis_sampah || info.nama || key || "Sampah";
    const tong = data.tempat_sampah || info.tong || "-";
    const arahan = data.arahan || info.arahan || "-";
    const catatan = data.catatan || info.catatan || "";

    if (previewSrc) fotoHasilScan.src = previewSrc;

    badgeTongHasil.textContent = tong;
    badgeTongHasil.style.background = data.warna || warnaBadgeTong[binKey] || "#eab308";
    badgeTongHasil.style.color = binKey === "kuning" ? "#181818" : "#ffffff";

    if (fotoTong[binKey]) {
      gambarTongHasil.src = fotoTong[binKey];
      gambarTongHasil.style.display = "block";
    } else {
      gambarTongHasil.style.display = "none";
    }

    namaSampahHasil.textContent = nama;
    teksKeyakinanHasil.textContent = `Tingkat keyakinan AI: ${conf.toFixed(1)}%`;
    judulArahanHasil.textContent = arahan;
    catatanHasil.textContent = catatan;

    metrikConf.textContent = `${conf.toFixed(1)}%`;
    metrikEntropy.textContent = entropyText;
    metrikWaktu.textContent = waktuText;
    isiDaftarTop3(daftarTop3, data.top3);

    tampilPanelHasil("found");
    simpanRiwayat(nama, binKey, `${conf.toFixed(1)}%`, previewSrc).catch(() => {});
  } catch (err) {
    tampilPanelHasil("error", err.message || "Gagal menghubungi server AI.");
  }
}

function ambilRiwayat() {
  try {
    return JSON.parse(localStorage.getItem(keyRiwayat()) || "[]");
  } catch {
    return [];
  }
}

function buatThumbnail(src, maks = 480) {
  return new Promise((resolve) => {
    if (!src) return resolve("");
    const img = new Image();
    img.onload = () => {
      try {
        const rasio = Math.min(1, maks / Math.max(img.width, img.height));
        const c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(img.width * rasio));
        c.height = Math.max(1, Math.round(img.height * rasio));
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL("image/jpeg", 0.72));
      } catch {
        resolve("");
      }
    };
    img.onerror = () => resolve("");
    img.src = src;
  });
}

function tulisRiwayat(list) {
  const data = list.slice(0, 60);
  while (data.length > 0) {
    try {
      localStorage.setItem(keyRiwayat(), JSON.stringify(data));
      return;
    } catch {
      data.pop();
    }
  }
}

async function simpanRiwayat(nama, binKey, keyakinan, fotoSrc) {
  const foto = await buatThumbnail(fotoSrc);
  const list = ambilRiwayat();
  const sekarang = new Date();
  const jamMenit = sekarang.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });

  list.unshift({
    id: Date.now(),
    nama,
    binKey,
    keyakinan,
    tanggal: tanggalLokal(sekarang),
    jam: jamMenit,
    foto
  });

  tulisRiwayat(list);
  renderRiwayat();
  updateProfil();
}

function renderDonat(rows) {
  const total = rows.length || 1;
  const hitung = { biru: 0, abu: 0, kuning: 0, hijau: 0, merah: 0 };

  rows.forEach((item) => {
    const k = Object.prototype.hasOwnProperty.call(hitung, item.binKey) ? item.binKey : "abu";
    hitung[k] += 1;
  });

  let mulaiPersen = 0;
  const bagian = [];
  legendaDonat.innerHTML = "";

  kategoriRingkasan.forEach((kat) => {
    const persen = Math.round((hitung[kat.key] / total) * 100);
    const akhirPersen = Math.min(100, mulaiPersen + persen);
    bagian.push(`${kat.warna} ${mulaiPersen}% ${akhirPersen}%`);
    mulaiPersen = akhirPersen;

    const row = document.createElement("div");
    row.className = "baris-legenda";
    row.innerHTML = `
      <span class="kiri-legenda">
        <span class="kotak-warna" style="background:${kat.warna}"></span>
        <span>${kat.label}</span>
      </span>
      <strong>${persen}%</strong>
    `;
    legendaDonat.appendChild(row);
  });

  grafikDonat.style.background =
    rows.length > 0 ? `conic-gradient(${bagian.join(", ")})` : "#d8e2da";
}

function renderRiwayat() {
  const tglFilter = filterTanggalRiwayat?.value || "";
  const semua = ambilRiwayat();
  const rows = tglFilter ? semua.filter((r) => r.tanggal === tglFilter) : semua;

  if (judulRingkasan) {
    if (!tglFilter) judulRingkasan.textContent = "Ringkasan Semua Riwayat";
    else if (tglFilter === tanggalLokal(new Date())) judulRingkasan.textContent = "Ringkasan Hari Ini";
    else judulRingkasan.textContent = `Ringkasan ${formatTanggalPanjang(tglFilter)}`;
  }

  if (rows.length === 0) {
    const adaDataLain = semua.length > 0;
    const h3 = riwayatKosong.querySelector("h3");
    const p = riwayatKosong.querySelector("p");
    if (h3) h3.textContent = adaDataLain ? "Tidak ada riwayat di tanggal ini" : "Belum ada Riwayat";
    if (p) {
      p.innerHTML = adaDataLain
        ? "Pilih tanggal lain atau tekan<br />Semua untuk melihat seluruh riwayat."
        : "Mulai scan sampah untuk melihat<br />hasil deteksi disini.";
    }
    riwayatKosong.style.display = "flex";
    riwayatAdaIsi.style.display = "none";
    return;
  }

  riwayatKosong.style.display = "none";
  riwayatAdaIsi.style.display = "block";
  renderDonat(rows);

  listRiwayatScan.innerHTML = "";
  rows.forEach((r) => {
    const kat = kategoriRingkasan.find((k) => k.key === r.binKey) || kategoriRingkasan[1];
    const waktu = tglFilter ? r.jam : `${formatTanggalPendek(r.tanggal)} • ${r.jam}`;

    const li = document.createElement("li");
    li.className = "item-riwayat-scan";

    const kiri = document.createElement("div");
    kiri.className = "kiri-riwayat";

    const foto = document.createElement("img");
    foto.alt = r.nama;
    if (r.foto) {
      foto.src = r.foto;
      foto.className = "foto-scan-riwayat";
    } else {
      foto.src = fotoTong[r.binKey] || fotoTong.abu;
      foto.className = "foto-scan-riwayat foto-cadangan";
    }

    const teks = document.createElement("div");
    const judul = document.createElement("div");
    judul.className = "judul-riwayat";
    judul.textContent = r.nama;
    const persen = document.createElement("div");
    persen.className = "persen-riwayat";
    persen.textContent = `Keyakinan ${r.keyakinan}`;
    const badge = document.createElement("span");
    badge.className = "badge-tong-riwayat";
    badge.textContent = kat.label;
    badge.style.background = kat.warna;
    if (kat.key === "kuning") badge.style.color = "#181818";
    teks.append(judul, persen, badge);

    kiri.append(foto, teks);

    const jam = document.createElement("span");
    jam.className = "jam-riwayat";
    jam.textContent = waktu;

    li.append(kiri, jam);
    listRiwayatScan.appendChild(li);
  });
}

filterTanggalRiwayat?.addEventListener("change", renderRiwayat);
btnHariIni?.addEventListener("click", () => {
  filterTanggalRiwayat.value = tanggalLokal(new Date());
  renderRiwayat();
});
btnResetTanggal?.addEventListener("click", () => {
  filterTanggalRiwayat.value = "";
  renderRiwayat();
});

btnBukaLogout?.addEventListener("click", () => {
  const tamu = sedangTamu();
  if (judulLogout) judulLogout.textContent = tamu ? "Keluar dari Mode Tamu?" : "Yakin ingin logout?";
  if (teksLogout) {
    teksLogout.textContent = tamu
      ? "Riwayat scan tamu akan dihapus saat kamu keluar."
      : "Anda akan keluar dari akun ini. Riwayat scan tetap tersimpan.";
  }
  modalLogout.style.display = "flex";
});

btnBatalLogout?.addEventListener("click", () => {
  modalLogout.style.display = "none";
});

btnYaLogout?.addEventListener("click", () => {
  keluarSesi();
  modalLogout.style.display = "none";
  tampilAuth(modeAuthAwal());
});