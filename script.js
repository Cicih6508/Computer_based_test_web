/* Ikon: Lucide (lisensi ISC) */
"use strict";
/* CBT-AI - antarmuka web. Semua data diambil dari server Python (server.py). */

const IKON = {
  "graduation-cap": "<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\" /><path d=\"M22 10v6\" /><path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\" />",
  "presentation": "<path d=\"M2 3h20\" /><path d=\"M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3\" /><path d=\"m7 21 5-5 5 5\" />",
  "wallet": "<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\" /><path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\" />",
  "arrow-left": "<path d=\"m12 19-7-7 7-7\" /><path d=\"M19 12H5\" />",
  "arrow-right": "<path d=\"M5 12h14\" /><path d=\"m12 5 7 7-7 7\" />",
  "log-out": "<path d=\"m16 17 5-5-5-5\" /><path d=\"M21 12H9\" /><path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\" />",
  "plus": "<path d=\"M5 12h14\" /><path d=\"M12 5v14\" />",
  "pencil": "<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" /><path d=\"m15 5 4 4\" />",
  "trash-2": "<path d=\"M10 11v6\" /><path d=\"M14 11v6\" /><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\" /><path d=\"M3 6h18\" /><path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\" />",
  "key-round": "<path d=\"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z\" /><circle cx=\"16.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\" />",
  "power": "<path d=\"M12 2v10\" /><path d=\"M18.4 6.6a9 9 0 1 1-12.77.04\" />",
  "file-pen-line": "<path d=\"M14.364 13.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 0 0-3.004-3.004z\" /><path d=\"M14.487 7.858A1 1 0 0 1 14 7V2\" /><path d=\"M20 19.645V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l2.516 2.516\" /><path d=\"M8 18h1\" />",
  "chart-column": "<path d=\"M3 3v16a2 2 0 0 0 2 2h16\" /><path d=\"M18 17V9\" /><path d=\"M13 17V5\" /><path d=\"M8 17v-3\" />",
  "user-plus": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /><circle cx=\"9\" cy=\"7\" r=\"4\" /><line x1=\"19\" x2=\"19\" y1=\"8\" y2=\"14\" /><line x1=\"22\" x2=\"16\" y1=\"11\" y2=\"11\" />",
  "table": "<path d=\"M12 3v18\" /><rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /><path d=\"M3 9h18\" /><path d=\"M3 15h18\" />",
  "badge-check": "<path d=\"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76\" /><path d=\"m16 9-5.5 5.5L8 12\" />",
  "house": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />",
  "credit-card": "<rect width=\"20\" height=\"14\" x=\"2\" y=\"5\" rx=\"2\" /><line x1=\"2\" x2=\"22\" y1=\"10\" y2=\"10\" /><path d=\"M6 14h2\" />",
  "award": "<path d=\"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526\" /><circle cx=\"12\" cy=\"8\" r=\"6\" />",
  "check": "<path d=\"M20 6 9 17l-5-5\" />",
  "x": "<path d=\"M18 6 6 18\" /><path d=\"m6 6 12 12\" />",
  "circle-alert": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\" /><line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\" />",
  "save": "<path d=\"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z\" /><path d=\"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7\" /><path d=\"M7 3v4a1 1 0 0 0 1 1h7\" />",
  "eye": "<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\" /><circle cx=\"12\" cy=\"12\" r=\"3\" />",
  "eye-off": "<path d=\"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49\" /><path d=\"M14.084 14.158a3 3 0 0 1-4.242-4.242\" /><path d=\"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143\" /><path d=\"m2 2 20 20\" />",
  "lock": "<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\" /><path d=\"M7 11V7a5 5 0 0 1 10 0v4\" />",
  "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M12 6v6l4 2\" />",
  "refresh-cw": "<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\" /><path d=\"M21 3v5h-5\" /><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\" /><path d=\"M8 16H3v5\" />",
  "shield-check": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" /><path d=\"m9 12 2 2 4-4\" />",
  "inbox": "<polyline points=\"22 12 16 12 14 15 10 15 8 12 2 12\" /><path d=\"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11\" />",
  "list": "<path d=\"M3 5h.01\" /><path d=\"M3 12h.01\" /><path d=\"M3 19h.01\" /><path d=\"M8 5h13\" /><path d=\"M8 12h13\" /><path d=\"M8 19h13\" />"
};

/* ---------- alat bantu ---------- */
const $ = (s) => document.querySelector(s);
const app = $("#app");
let saya = {};

// membuat elemen; teks selalu dimasukkan sebagai teks (aman dari HTML sisipan)
function h(tag, attr = {}, ...anak) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attr || {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else if (k === "class") el.className = v;
    else if (k === "value") el.dataset.awal = v;
    else el.setAttribute(k, v === true ? "" : v);
  }
  el.append(...anak.flat(Infinity).filter((a) => a !== null && a !== undefined && a !== false));
  if (attr && attr.value !== undefined) el.value = attr.value;
  return el;
}
function ikon(nama) {
  const t = document.createElement("template");
  t.innerHTML = `<svg class="ikon" viewBox="0 0 24 24" aria-hidden="true">${IKON[nama]}</svg>`;
  return t.content.firstChild;
}
const tombol = (label, nama, aksi, kelas = "", attr = {}) =>
  h("button", { type: "button", class: "tombol " + kelas, onclick: aksi, ...attr }, nama && ikon(nama), label);
const merek = (sub) => h("div", { class: "merek" }, h("span", { class: "lambang" }, ikon("graduation-cap")),
  h("div", {}, "CBT-AI", sub && h("small", {}, sub)));
const medan = (label, input, ket) => h("label", { class: "medan" }, label, input, ket && h("small", {}, ket));
const kosong = (nama, pesan, ...lain) => h("div", { class: "kosong" }, ikon(nama), h("p", {}, pesan), ...lain);
const rupiah = (n) => "Rp" + Number(n).toLocaleString("id-ID");
const angka = (n) => (n === null || n === "" ? "-" : Number(n).toLocaleString("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
const KELAS_STATUS = { LUNAS: "ya", AKTIF: "ya", FINAL: "ya", MENUNGGU: "tunggu", "MENUNGGU KOREKSI": "tunggu", BELUM: "tidak", DITOLAK: "tidak", NONAKTIF: "tidak" };
const lencana = (s) => h("span", { class: "lencana " + (KELAS_STATUS[s] || "") }, s);
const tabel = (kepala, baris) => h("div", { class: "gulir" }, h("table", {},
  h("thead", {}, h("tr", {}, kepala.map((k) => h("th", {}, k)))),
  h("tbody", {}, baris.map((b) => h("tr", {}, b.map((s) => h("td", {}, s)))))));

function beritahu(pesan, galat) {
  const el = h("div", { class: galat ? "merah" : "" }, ikon(galat ? "circle-alert" : "check"), pesan);
  $("#notif").append(el);
  setTimeout(() => el.remove(), 3200);
}

let antrean = 0;
async function api(jalur, data) {
  if (antrean++ === 0) $("#sibuk").hidden = false;
  try {
    const opsi = data === undefined ? {} : { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) };
    const [res] = await Promise.all([fetch("/api/" + jalur, opsi), new Promise((r) => setTimeout(r, 280))]);
    const isi = await res.json();
    if (!res.ok) throw Object.assign(new Error(isi.galat), isi, { status: res.status });
    return isi;
  } catch (e) {
    if (e instanceof TypeError || e instanceof SyntaxError) e.message = "Tidak terhubung ke server. Klik dua kali jalankan.bat, lalu coba lagi.";
    throw e;
  } finally {
    if (--antrean === 0) $("#sibuk").hidden = true;
  }
}
// menjalankan aksi; galat ditampilkan, sesi habis kembali ke portal
async function coba(fn) {
  try { return await fn(); }
  catch (e) {
    beritahu(e.message, true);
    if (e.status === 401) portal();
  }
}

function formulir(isi, labelKirim, namaIkon, kirim) {
  const galat = h("div", { class: "galat", role: "alert", hidden: true });
  const btn = h("button", { class: "tombol penuh" }, ikon(namaIkon), labelKirim);
  return h("form", { class: "formulir", novalidate: true, onsubmit: async (ev) => {
    ev.preventDefault();
    galat.hidden = true; btn.disabled = true;
    try { await kirim(Object.fromEntries(new FormData(ev.target))); }
    catch (e) {
      if (e.kembali) { beritahu(e.message, true); e.kembali_ke ? e.kembali_ke() : portal(); return; }
      if (e.status === 401) { beritahu(e.message, true); portal(); return; }
      galat.replaceChildren(ikon("circle-alert"), e.message); galat.hidden = false;
    } finally { btn.disabled = false; }
  } }, ...isi, galat, btn);
}

function bukaDialog(judul, ...isi) {
  const d = $("#dialog");
  d.replaceChildren(h("h2", {}, judul), ...isi);
  d.showModal();
}
const tutupDialog = () => $("#dialog").close();
$("#dialog").addEventListener("close", (e) => { if (!e.target.open) e.target.replaceChildren(); });

/* ---------- action button ---------- */
function aturAksi(daftar) {
  const wadah = $("#aksi");
  wadah.replaceChildren();
  if (!daftar) return;
  let menu = null;
  const utama = h("button", { type: "button", class: "aksi-utama", "aria-label": "Aksi cepat", "aria-expanded": "false" }, ikon("plus"));
  const tutup = () => { menu?.remove(); menu = null; utama.setAttribute("aria-expanded", "false"); };
  utama.addEventListener("click", () => {
    if (menu) return tutup();
    menu = h("div", { class: "aksi-menu kaca" }, daftar.map(([label, nama, fn]) =>
      h("button", { type: "button", onclick: () => { tutup(); fn(); } }, ikon(nama), label)));
    wadah.prepend(menu);
    utama.setAttribute("aria-expanded", "true");
  });
  wadah.append(utama);
  wadah.tutup = tutup;
}
document.addEventListener("click", (e) => { if (!e.target.closest("#aksi")) $("#aksi").tutup?.(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") $("#aksi").tutup?.(); });
document.addEventListener("pointermove", (e) => {
  const k = e.target.closest?.(".kaca");
  if (!k) return;
  const r = k.getBoundingClientRect();
  k.style.setProperty("--mx", e.clientX - r.left + "px");
  k.style.setProperty("--my", e.clientY - r.top + "px");
});

function tampil(...isi) {
  if ($("#dialog").open) tutupDialog();
  app.replaceChildren(...isi);
  window.scrollTo(0, 0);
}
async function keluar() {
  await coba(() => api("keluar", {}));
  portal();
}

/* =========================================================
   PORTAL DAN HALAMAN MASUK
   ========================================================= */
function portal() {
  saya = {};
  const peran = [
    ["Mahasiswa", "graduation-cap", "Konfirmasi pembayaran, kerjakan ujian dengan token, dan lihat nilai Anda.", masukMahasiswa],
    ["Dosen", "presentation", "Kelola soal dan token ujian, koreksi esai, dan pantau statistik kelas.", () => masukPin("dosen")],
    ["Admin Keuangan", "wallet", "Daftarkan peserta dan verifikasi pembayaran biaya ujian.", () => masukPin("admin")],
  ];
  tampil(
    h("div", { class: "wadah" },
      h("header", { class: "kepala" }, merek("Computer Based Test"),
        h("div", { class: "tanggal" }, new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" }))),
      h("section", { class: "pita" }, h("h1", {}, "Portal ujian berbasis komputer"),
        h("p", {}, "Pilih peran Anda untuk masuk. Setiap peran memiliki ruang kerja sendiri.")),
      h("div", { class: "pintu" }, peran.map(([nama, ik, ket, fn]) =>
        h("button", { type: "button", class: "kartu-peran kaca", onclick: fn },
          h("span", { class: "lambang" }, ikon(ik)), h("h2", {}, nama), h("p", { class: "redup" }, ket),
          h("span", { class: "masuk" }, "Masuk", ikon("arrow-right"))))),
      h("ol", { class: "alur" }, [
        ["Terdaftar", "Admin keuangan mendaftarkan NIM Anda."],
        ["Bayar", "Kirim kode bukti, lalu tunggu status LUNAS."],
        ["Ujian", "Masukkan token dari dosen dan jawab soal satu per satu."],
        ["Nilai", "Nilai akhir tampil setelah esai dikoreksi."],
      ].map(([j, k]) => h("li", {}, h("h3", {}, j), h("p", { class: "redup" }, k))))));
  aturAksi(peran.map(([nama, ik, , fn]) => ["Masuk " + nama, ik, fn]));
}

const tombolKembali = () => h("div", { class: "kembali" }, tombol("Portal", "arrow-left", portal, "halus kecil"));

function masukMahasiswa() {
  tampil(h("main", { class: "masuk-hal m-mahasiswa" }, tombolKembali(),
    h("div", { class: "masuk-kartu kaca" }, h("span", { class: "lambang" }, ikon("graduation-cap")),
      h("h2", {}, "Masuk sebagai mahasiswa"), h("p", { class: "redup" }, "Gunakan NIM yang sudah didaftarkan admin keuangan."),
      formulir([medan("NIM", h("input", { name: "nim", inputmode: "numeric", maxlength: 10, autocomplete: "off", placeholder: "10 digit" }))],
        "Masuk", "arrow-right", async (d) => { saya = await api("mahasiswa/masuk", d); mhs("beranda"); }))));
  aturAksi(null);
  $("input[name=nim]").focus();
}

function masukPin(peran) {
  const dosen = peran === "dosen";
  const pin = h("input", { name: "pin", type: "password", inputmode: "numeric", autocomplete: "off" });
  const mata = h("button", { type: "button", "aria-label": "Tampilkan PIN", onclick: () => {
    pin.type = pin.type === "password" ? "text" : "password";
    mata.replaceChildren(ikon(pin.type === "password" ? "eye" : "eye-off"));
  } }, ikon("eye"));
  const form = formulir([
    medan(dosen ? "ID dosen" : "ID admin", h("input", { name: "id", autocomplete: "off", autocapitalize: "characters", placeholder: dosen ? "Contoh: D01" : "Contoh: A01" })),
    medan("PIN", h("div", { class: "sandi" }, pin, mata), "Tiga kali salah akan kembali ke portal."),
  ], "Masuk", "lock", async (d) => {
    saya = await api("login", { ...d, peran });
    beritahu("Selamat datang, " + saya.nama + ".");
    dosen ? dsn("soal") : adm("data");
  });
  const kepala = [h("span", { class: "lambang" }, ikon(dosen ? "presentation" : "wallet")),
    h("h2", {}, dosen ? "Login dosen" : "Login admin keuangan")];
  tampil(dosen
    ? h("main", { class: "masuk-hal m-dosen" }, tombolKembali(),
        h("div", { class: "sisi" }, h("h1", {}, "Ruang kerja dosen"), h("p", {}, "Bank soal, token ujian, koreksi esai, dan statistik kelas dalam satu tempat.")),
        h("div", { class: "tengah" }, h("div", { class: "masuk-kartu kaca" }, kepala, form)))
    : h("main", { class: "masuk-hal m-admin" }, tombolKembali(),
        h("div", { class: "masuk-kartu kaca" },
          h("div", {}, kepala, h("p", { class: "redup" }, "Kelola pendaftaran dan verifikasi pembayaran peserta ujian.")), form)));
  aturAksi(null);
  $("input[name=id]").focus();
}

/* =========================================================
   MAHASISWA
   ========================================================= */
const TAB_MHS = [["beranda", "Beranda", "house"], ["bayar", "Pembayaran", "credit-card"], ["ujian", "Ujian", "file-pen-line"], ["nilai", "Nilai", "award"]];

async function mhs(tab) {
  const d = await coba(() => api("mahasiswa/beranda"));
  if (!d) return;
  if (tab === "ujian" && d.ujian) return soalUjian(d.ujian);
  const isi = h("main", { class: "isi wadah" });
  tampil(
    h("header", { class: "bilah kaca" }, merek(d.nama + ", " + d.nim), tombol("Keluar", "log-out", keluar, "halus kecil")),
    isi,
    h("nav", { class: "tabbar kaca", "aria-label": "Menu mahasiswa" }, TAB_MHS.map(([id, label, ik]) =>
      h("button", { type: "button", "aria-current": id === tab ? "page" : false, onclick: () => mhs(id) }, ikon(ik), label))));
  aturAksi([["Mulai ujian", "file-pen-line", () => mhs("ujian")], ["Lihat nilai", "award", () => mhs("nilai")],
    ["Konfirmasi pembayaran", "credit-card", () => mhs("bayar")], ["Keluar", "log-out", keluar]]);

  if (tab === "beranda") {
    const pesan = { LUNAS: "Pembayaran terverifikasi. Anda bisa memulai ujian.", MENUNGGU: "Konfirmasi Anda sedang diverifikasi admin.",
      DITOLAK: "Bukti pembayaran ditolak. Silakan konfirmasi ulang.", BELUM: "Anda belum membayar biaya ujian." }[d.status];
    isi.append(
      h("section", { class: "sambut" }, h("h2", {}, "Halo, " + d.nama), h("p", {}, pesan)),
      h("div", { class: "petak" },
        h("section", { class: "panel kaca" }, h("h3", {}, "Status pembayaran"), lencana(d.status), tombol("Buka pembayaran", "credit-card", () => mhs("bayar"), "halus")),
        h("section", { class: "panel kaca" }, h("h3", {}, d.ujian ? "Ujian belum selesai" : "Ujian"),
          h("p", { class: "redup" }, d.ujian ? `${d.ujian.nama_ujian}, soal ${d.ujian.nomor} dari ${d.ujian.jumlah}.` : "Siapkan token dari dosen Anda."),
          tombol(d.ujian ? "Lanjutkan ujian" : "Mulai ujian", "file-pen-line", () => mhs("ujian"))),
        h("section", { class: "panel kaca" }, h("h3", {}, "Hasil ujian"), h("p", { class: "redup" }, "Nilai akhir, predikat, dan catatan dosen."), tombol("Lihat nilai", "award", () => mhs("nilai"), "halus"))));
  } else if (tab === "bayar") {
    const panel = h("section", { class: "panel kaca" },
      h("div", { class: "judul-baris" }, h("h2", {}, "Konfirmasi pembayaran"), lencana(d.status)),
      h("p", {}, "Biaya ujian ", h("strong", {}, rupiah(d.nominal))));
    if (d.status === "LUNAS") panel.append(kosong("badge-check", "Pembayaran Anda sudah LUNAS."));
    else if (d.status === "MENUNGGU") panel.append(kosong("clock", `Konfirmasi ${d.kode_bukti} sedang diverifikasi admin.`, tombol("Periksa lagi", "refresh-cw", () => mhs("bayar"), "halus")));
    else panel.append(formulir([medan("Kode bukti bayar", h("input", { name: "kode", maxlength: 20, placeholder: "TRX-0002", autocomplete: "off" }),
      "Simulasi: pakai kode fiktif, bukan nomor rekening atau kartu.")], "Kirim konfirmasi", "arrow-right", async (f) => {
      beritahu((await api("mahasiswa/bayar", f)).pesan); mhs("bayar");
    }));
    isi.append(panel);
  } else if (tab === "ujian") {
    if (d.status !== "LUNAS") {
      isi.append(h("section", { class: "panel kaca" }, kosong("lock",
        { MENUNGGU: "Konfirmasi pembayaran Anda sedang diverifikasi admin.", DITOLAK: "Bukti pembayaran ditolak. Silakan konfirmasi ulang.", BELUM: "Anda belum membayar biaya ujian." }[d.status],
        tombol("Buka pembayaran", "credit-card", () => mhs("bayar")))));
      return;
    }
    isi.append(h("section", { class: "panel kaca ujian" }, h("h2", {}, "Masukkan token ujian"),
      h("p", { class: "redup" }, "Token diberikan oleh dosen. Soal dikerjakan berurutan dan tidak bisa kembali ke soal sebelumnya."),
      formulir([medan("Token ujian", h("input", { name: "token", maxlength: 10, autocomplete: "off", autocapitalize: "characters" }))],
        "Mulai ujian", "key-round", async (f) => {
          try { soalUjian((await api("mahasiswa/mulai", f)).ujian); }
          catch (e) { e.kembali_ke = () => mhs("beranda"); throw e; }
        })));
  } else {
    const n = await coba(() => api("mahasiswa/nilai"));
    if (!n) return;
    isi.append(h("h2", {}, "Nilai ujian"));
    if (!n.rekap.length) isi.append(h("section", { class: "panel kaca" }, kosong("inbox", "Belum ada ujian yang dikerjakan.")));
    isi.append(h("div", { class: "petak" }, n.rekap.map((r) => h("section", { class: "panel kaca" },
      h("h3", {}, r.nama_ujian), lencana(r.status),
      r.status === "FINAL"
        ? [h("div", { class: "nilai-besar" }, angka(r.nilai)), h("p", {}, "Predikat: ", h("strong", {}, r.predikat)),
           h("p", { class: "redup" }, `Poin PG ${r.poin_pg}, esai ${r.poin_esai}, dari ${r.total}`),
           r.catatan.map((c) => h("p", { class: "jawaban" }, "Catatan dosen: " + c))]
        : [h("p", {}, "Skor PG sementara: ", h("strong", {}, r.poin_pg)), h("p", { class: "redup" }, "Nilai esai sedang dikoreksi dosen.")],
      h("small", { class: "redup" }, r.token + ", " + r.waktu)))));
  }
}

function soalUjian(u) {
  const akhir = u.nomor === u.jumlah;
  const isian = u.jenis === "PG"
    ? h("div", { class: "opsi", role: "radiogroup", "aria-label": "Pilihan jawaban" }, u.opsi.map((teks, i) =>
        h("label", {}, h("input", { type: "radio", name: "jawaban", value: "ABCD"[i] }), h("b", {}, "ABCD"[i]), h("span", {}, teks))))
    : medan("Jawaban esai", h("textarea", { name: "jawaban", rows: 7, maxlength: 5000 }), saya.esai_wajib ? "Wajib diisi." : "Boleh dikosongkan.");
  tampil(h("header", { class: "bilah kaca" }, merek(u.nama_ujian), h("span", { class: "lencana" }, `Soal ${u.nomor} / ${u.jumlah}`)),
    h("main", { class: "isi wadah" }, h("div", { class: "ujian" },
      h("div", { class: "kemajuan", "aria-hidden": "true" }, Array.from({ length: u.jumlah }, (_, i) =>
        h("i", { class: i < u.nomor - 1 ? "lewat" : i === u.nomor - 1 ? "kini" : "" }))),
      h("section", { class: "panel kaca" },
        h("div", { class: "judul-baris" }, lencana(u.jenis), h("span", { class: "redup" }, "Bobot " + u.bobot)),
        h("p", { class: "soal-teks" }, u.pertanyaan),
        formulir([isian, u.jenis === "PG" && h("small", { class: "redup" }, "Tanpa pilihan berarti soal dilewati.")].filter(Boolean),
          akhir ? "Selesaikan ujian" : "Simpan dan lanjut", akhir ? "check" : "arrow-right", async (f) => {
            if (akhir && !confirm("Selesaikan ujian? Jawaban tidak bisa diubah lagi.")) return;
            const r = await api("mahasiswa/jawab", { nomor: u.nomor, jawaban: f.jawaban || "" });
            r.hasil ? hasilUjian(r.hasil) : soalUjian(r.ujian);
          })))));
  aturAksi(null);
}

function hasilUjian(r) {
  const final = r.status_nilai === "FINAL";
  tampil(h("main", { class: "masuk-hal m-mahasiswa" }, h("div", { class: "masuk-kartu kaca" },
    h("span", { class: "lambang" }, ikon("badge-check")), h("h2", {}, "Ujian selesai"),
    h("p", { class: "redup" }, final ? "Nilai akhir Anda" : "Skor PG sementara"),
    h("div", { class: "nilai-besar" }, final ? angka(r.nilai_akhir) : r.poin_pg),
    h("p", {}, final ? r.predikat : "Nilai esai sedang dikoreksi dosen."),
    h("div", { class: "formulir" }, tombol("Kembali ke menu", "house", () => mhs("beranda"))))));
}

/* =========================================================
   DOSEN
   ========================================================= */
const MENU_DSN = [["tambah", "Tambah soal", "plus"], ["soal", "Lihat soal saya", "list"], ["ubah", "Ubah soal", "pencil"],
  ["hapus", "Hapus soal", "trash-2"], ["token", "Buat token ujian", "key-round"], ["status", "Aktif / nonaktifkan", "power"],
  ["koreksi", "Koreksi esai", "file-pen-line"], ["statistik", "Statistik kelas", "chart-column"]];

async function dsn(menu) {
  const isi = h("main", { class: "isi" });
  const nav = h("nav", { class: "samping", "aria-label": "Menu dosen" }, merek(saya.nama),
    MENU_DSN.map(([id, label, ik]) => h("button", { type: "button", "aria-current": id === menu ? "page" : false,
      onclick: () => (id === "tambah" ? editorSoal() : dsn(id)) }, ikon(ik), label)),
    h("button", { type: "button", class: "akhir", onclick: keluarDosen }, ikon("save"), "Simpan dan keluar"));
  tampil(h("div", { class: "d-kerangka" }, nav, isi));
  const aktif = nav.querySelector("[aria-current]");
  if (aktif && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = aktif.offsetLeft - 60;
  aturAksi([["Tambah soal", "plus", () => editorSoal()], ["Buat token ujian", "key-round", () => dsn("token")],
    ["Koreksi esai", "file-pen-line", () => dsn("koreksi")], ["Simpan dan keluar", "save", keluarDosen]]);
  const judul = MENU_DSN.find((m) => m[0] === menu)[1];
  isi.append(h("h2", {}, judul));
  await coba(async () => {
    if (["soal", "ubah", "hapus"].includes(menu)) await daftarSoal(isi, menu);
    else if (menu === "token" || menu === "status") await halamanToken(isi, menu);
    else if (menu === "koreksi") await halamanKoreksi(isi);
    else await halamanStatistik(isi);
  });
}
async function keluarDosen() { await keluar(); beritahu("Data tersimpan. Sampai jumpa."); }

async function daftarSoal(isi, menu) {
  const { soal } = await api("dosen/soal");
  if (!soal.length) return isi.append(h("section", { class: "panel kaca" }, kosong("inbox", "Belum ada soal.", tombol("Tambah soal", "plus", () => editorSoal()))));
  isi.append(h("p", { class: "redup" }, `${soal.length} soal milik ${saya.id}.`),
    h("section", { class: "panel kaca" }, soal.map((s) => h("article", { class: "butir" },
      h("div", { class: "judul-baris" },
        h("div", { class: "baris-tombol" }, h("strong", {}, "#" + s.id_soal), lencana(s.jenis), h("span", { class: "redup" }, `Bobot ${s.bobot}`)),
        h("div", { class: "baris-tombol" },
          menu !== "hapus" && tombol("Ubah", "pencil", () => editorSoal(s), "halus kecil"),
          menu !== "ubah" && tombol("Hapus", "trash-2", () => konfirmasiHapus(s, menu), "bahaya kecil"))),
      h("p", {}, s.pertanyaan),
      s.jenis === "PG" && h("ul", { class: "pilihan-soal" }, [..."abcd"].map((x) => h("li", { class: s.kunci === x.toUpperCase() ? "benar" : "" },
        `${x.toUpperCase()}. ${s["opsi_" + x]}${s.kunci === x.toUpperCase() ? " (kunci)" : ""}`)))))));
}

function editorSoal(s) {
  const d = s || { jenis: "PG", kunci: "A", bobot: "10" };
  const pg = h("div", { class: "formulir" },
    h("div", { class: "dua" }, [..."abcd"].map((x) => medan("Opsi " + x.toUpperCase(), h("input", { name: "opsi_" + x, value: d["opsi_" + x] || "" })))),
    medan("Kunci jawaban", h("select", { name: "kunci", value: d.kunci || "A" }, [..."ABCD"].map((x) => h("option", { value: x }, x)))));
  // nilai select perlu diset setelah opsinya ada
  pg.querySelector("select").value = d.kunci || "A";
  const jenis = h("select", { name: "jenis", onchange: (e) => { pg.hidden = e.target.value !== "PG"; } },
    h("option", { value: "PG" }, "Pilihan ganda (PG)"), h("option", { value: "ESAI" }, "Esai"));
  jenis.value = d.jenis; pg.hidden = d.jenis !== "PG";
  bukaDialog(s ? "Ubah soal #" + s.id_soal : "Tambah soal", formulir([
    medan("Jenis soal", jenis),
    medan("Pertanyaan", h("textarea", { name: "pertanyaan", value: d.pertanyaan || "" })),
    pg,
    medan("Bobot", h("input", { name: "bobot", type: "number", min: 1, max: 100, value: d.bobot }), "Bilangan bulat 1-100."),
  ], "Simpan soal", "save", async (f) => {
    beritahu((await api("dosen/soal/simpan", { ...f, id_soal: s ? s.id_soal : "" })).pesan);
    dsn("soal");
  }), tombol("Batal", "x", tutupDialog, "halus penuh"));
}

function konfirmasiHapus(s, menu) {
  bukaDialog(`Hapus soal #${s.id_soal}?`, h("p", {}, s.pertanyaan), h("br"),
    h("div", { class: "baris-tombol" },
      tombol("Hapus soal", "trash-2", () => coba(async () => { beritahu((await api("dosen/soal/hapus", { id_soal: s.id_soal })).pesan); dsn(menu); }), "bahaya"),
      tombol("Batal", "x", tutupDialog, "halus")));
}

async function halamanToken(isi, menu) {
  const d = await api("dosen/token");
  if (menu === "token") {
    isi.append(h("section", { class: "panel kaca" }, d.punya_soal
      ? formulir([h("div", { class: "dua" },
          medan("Nama ujian", h("input", { name: "nama", maxlength: 120, placeholder: "UAS Dasar Pemrograman" })),
          medan("Token", h("input", { name: "token", maxlength: 10, autocapitalize: "characters", autocomplete: "off" }), "Huruf atau angka, 6-10 karakter."))],
          "Buat token", "key-round", async (f) => { beritahu((await api("dosen/token/buat", f)).pesan); dsn("status"); })
      : kosong("inbox", "Buat minimal satu soal terlebih dahulu.", tombol("Tambah soal", "plus", () => editorSoal()))));
    return;
  }
  if (!d.token.length) return isi.append(h("section", { class: "panel kaca" }, kosong("key-round", "Anda belum punya token ujian.", tombol("Buat token", "plus", () => dsn("token")))));
  isi.append(h("section", { class: "panel kaca" }, d.token.map((u) => h("article", { class: "butir" }, h("div", { class: "judul-baris" },
    h("div", {}, h("div", { class: "kode" }, u.token), h("span", { class: "redup" }, u.nama_ujian)),
    h("div", { class: "baris-tombol" }, lencana(u.status),
      tombol(u.status === "AKTIF" ? "Nonaktifkan" : "Aktifkan", "power", () => coba(async () => {
        beritahu((await api("dosen/token/status", { token: u.token })).pesan); dsn("status");
      }), "halus kecil")))))));
}

async function halamanKoreksi(isi) {
  const { antrean: daftar } = await api("dosen/koreksi");
  if (!daftar.length) return isi.append(h("section", { class: "panel kaca" }, kosong("badge-check", "Tidak ada jawaban esai yang menunggu koreksi.")));
  const j = daftar[0]; // dinilai satu per satu
  isi.append(h("p", { class: "redup" }, `${daftar.length} jawaban belum dinilai. Nama dan NIM disembunyikan.`),
    h("section", { class: "panel kaca" },
      h("div", { class: "judul-baris" }, h("h3", {}, "Peserta " + j.peserta), h("span", { class: "redup" }, `Token ${j.token}, soal #${j.id_soal}`)),
      h("p", { class: "soal-teks" }, j.pertanyaan), h("p", { class: "jawaban", style: "white-space:pre-wrap;overflow-wrap:anywhere" }, j.jawaban),
      formulir([medan(`Skor (0-${j.bobot})`, h("input", { name: "skor", type: "number", min: 0, max: j.bobot })),
        medan("Catatan singkat", h("input", { name: "catatan", maxlength: 300 }), "Boleh kosong.")], "Simpan skor", "save", async (f) => {
        beritahu((await api("dosen/koreksi/simpan", { ...f, peserta: j.peserta, token: j.token, id_soal: j.id_soal })).pesan);
        dsn("koreksi");
      })));
}

const kotakAngka = (label, nilai) => h("div", { class: "kaca" }, h("strong", {}, String(nilai)), h("span", { class: "redup" }, label));

async function halamanStatistik(isi) {
  const d = await api("dosen/statistik");
  isi.append(h("div", { class: "angka" }, kotakAngka("Peserta total", d.total), kotakAngka("Nilai FINAL", d.final),
    kotakAngka("Rata-rata", angka(d.rata)), kotakAngka("Tertinggi", angka(d.tertinggi)), kotakAngka("Terendah", angka(d.terendah))));
  if (!d.final) isi.append(h("section", { class: "panel kaca" }, kosong("chart-column", "Belum ada nilai FINAL.")));
  else isi.append(h("section", { class: "panel kaca" }, h("h3", {}, "Jumlah per predikat"),
    h("div", { class: "grafik" }, d.predikat.map(([p, n]) => [h("span", {}, p),
      h("span", { class: "batang" }, h("i", { style: `width:${(n / d.final) * 100}%` })), h("strong", {}, String(n))]))));
  if (d.peserta.length) isi.append(h("section", { class: "panel kaca" }, h("h3", {}, "Daftar peserta"),
    tabel(["NIM", "Nama", "Token", "Status", "Nilai"], d.peserta.map((r) => [r.nim, r.nama, r.token, lencana(r.status_nilai), angka(r.nilai_akhir)]))));
}

/* =========================================================
   ADMIN KEUANGAN
   ========================================================= */
const MENU_ADM = [["daftar", "Daftarkan peserta", "user-plus"], ["data", "Data pembayaran", "table"], ["verifikasi", "Verifikasi", "shield-check"]];

async function adm(menu) {
  const d = await coba(() => api("admin/pembayaran"));
  if (!d) return;
  const semua = d.pembayaran, tunggu = semua.filter((x) => x.status === "MENUNGGU");
  const isi = h("main", { class: "isi wadah" });
  tampil(h("header", { class: "bilah kaca" }, merek(saya.nama), tombol("Kembali", "log-out", keluar, "halus kecil")), isi);
  aturAksi([["Daftarkan peserta", "user-plus", () => adm("daftar")], ["Verifikasi pembayaran", "shield-check", () => adm("verifikasi")],
    ["Muat ulang data", "refresh-cw", () => adm(menu)], ["Kembali ke portal", "log-out", keluar]]);
  isi.append(
    h("div", { class: "angka" }, kotakAngka("Peserta terdaftar", semua.length), kotakAngka("Lunas", semua.filter((x) => x.status === "LUNAS").length),
      kotakAngka("Menunggu verifikasi", tunggu.length), kotakAngka("Belum atau ditolak", semua.filter((x) => x.status === "BELUM" || x.status === "DITOLAK").length)),
    h("nav", { class: "segmen kaca", "aria-label": "Menu admin keuangan" }, MENU_ADM.map(([id, label, ik]) =>
      h("button", { type: "button", "aria-current": id === menu ? "page" : false, onclick: () => adm(id) }, ikon(ik), label))));

  if (menu === "daftar") {
    isi.append(h("section", { class: "panel kaca ujian" }, h("h2", {}, "Daftarkan peserta"),
      formulir([medan("NIM", h("input", { name: "nim", inputmode: "numeric", maxlength: 10, autocomplete: "off" }), "10 digit angka."),
        medan("Nama", h("input", { name: "nama", maxlength: 100, autocomplete: "off" })),
        medan("Nominal (Rp)", h("input", { name: "nominal", inputmode: "numeric", value: "50000" }))], "Daftarkan peserta", "user-plus", async (f) => {
        beritahu((await api("admin/daftar", f)).pesan); adm("data");
      })));
  } else if (menu === "data") {
    const wadah = h("div");
    const isiTabel = (q) => wadah.replaceChildren(tabel(["NIM", "Nama", "Nominal", "Kode bukti", "Status", "Waktu konfirmasi"],
      semua.filter((x) => (x.nim + " " + x.nama).toLowerCase().includes(q.toLowerCase()))
        .map((x) => [x.nim, x.nama, rupiah(x.nominal), x.kode_bukti || "-", lencana(x.status), x.waktu_konfirmasi || "-"])));
    isiTabel("");
    isi.append(h("section", { class: "panel kaca" }, h("div", { class: "judul-baris" }, h("h2", {}, "Data pembayaran"),
      medan("Cari NIM atau nama", h("input", { type: "search", oninput: (e) => isiTabel(e.target.value) }))), wadah));
  } else {
    const putus = (nim, keputusan) => coba(async () => { beritahu((await api("admin/verifikasi", { nim, keputusan })).pesan); adm("verifikasi"); });
    isi.append(h("section", { class: "panel kaca" }, h("h2", {}, "Verifikasi pembayaran"),
      !tunggu.length ? kosong("badge-check", "Tidak ada pembayaran yang menunggu verifikasi.")
        : tunggu.map((x) => h("article", { class: "butir" }, h("div", { class: "judul-baris" },
            h("div", {}, h("h3", {}, x.nama), h("span", { class: "redup" }, `${x.nim}, ${x.kode_bukti}, ${x.waktu_konfirmasi}`)),
            h("div", { class: "baris-tombol" },
              tombol("Lunas", "check", () => putus(x.nim, "LUNAS"), "kecil"),
              tombol("Tolak", "x", () => putus(x.nim, "DITOLAK"), "bahaya kecil")))))));
  }
}

/* ---------- layar menunggu server ---------- */
// Muncul bila server.py belum berjalan atau index.html dibuka langsung; tersambung sendiri.
function tungguServer() {
  tampil(h("main", { class: "masuk-hal m-mahasiswa" }, h("div", { class: "masuk-kartu kaca" },
    h("span", { class: "lambang" }, ikon("refresh-cw")), h("h2", {}, "Server belum berjalan"),
    h("p", {}, "Buka folder cbt_ai_web, lalu klik dua kali ", h("strong", {}, "jalankan.bat"), ". Di macOS atau Linux: python3 server.py"),
    h("p", { class: "redup" }, "Biarkan halaman ini terbuka. Aplikasi akan tersambung sendiri."))));
  aturAksi(null);
  const cari = async () => {
    for (let port = 8000; port <= 8005; port++) {
      const asal = "http://127.0.0.1:" + port;
      try {
        const res = await fetch(asal + "/api/ping", { signal: AbortSignal.timeout(800) });
        if ((await res.json()).app === "cbt-ai") {
          return location.origin === asal ? location.reload() : location.replace(asal);
        }
      } catch (e) { /* belum ada server di port ini */ }
    }
    setTimeout(cari, 2000);
  };
  cari();
}

/* ---------- mulai ---------- */
(async function () {
  try {
    const s = await api("saya");
    saya = s;
    if (s.peran === "mahasiswa") await mhs("beranda");
    else if (s.peran === "dosen") await dsn("soal");
    else if (s.peran === "admin") await adm("data");
    else portal();
  } catch (e) {
    tungguServer();
  }
  setTimeout(() => $("#splash").classList.add("selesai"), 650);
})();
