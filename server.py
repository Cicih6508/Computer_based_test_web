"""Server web CBT-AI.

Menghubungkan tampilan web (folder web/) dengan logika di main.py dan data CSV.
Hanya memakai pustaka bawaan Python. Jalankan:  python server.py
"""
import json
import os
import secrets
import threading
import urllib.request
import webbrowser
from http.cookies import SimpleCookie
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

import main as cbt

HOST = "127.0.0.1"
PORT = 8000
WEB = Path(__file__).resolve().parent / "web"

# True  = jawaban esai wajib diisi (sesuai flowchart Mahasiswa).
# False = esai boleh dilewati (seperti versi konsol main.py).
ESAI_WAJIB = True

SESI = {}            # id_sesi -> data login
UJIAN_BERJALAN = {}  # nim -> sesi ujian yang belum selesai
KUNCI = threading.RLock()  # mencegah dua permintaan menulis CSV bersamaan


class Gagal(Exception):
    """Permintaan ditolak; pesannya ditampilkan ke pengguna."""

    def __init__(self, pesan, status=400, **ekstra):
        super().__init__(pesan)
        self.status = status
        self.ekstra = ekstra


def teks(data, nama, maks=2000):
    return str(data.get(nama, "")).strip()[:maks]


def wajib(data, nama, label, maks=2000):
    nilai = teks(data, nama, maks)
    if not nilai:
        raise Gagal(f"{label} tidak boleh kosong.")
    return nilai


def simpan(berhasil):
    if not berhasil:
        raise Gagal("Data gagal disimpan. Tutup berkas CSV bila sedang dibuka di Excel.", 500)


def harus(sesi, peran):
    if sesi.get("peran") != peran:
        raise Gagal("Sesi berakhir. Silakan masuk kembali.", 401)
    return sesi["id"]


# ------------------------------------------------------------------ umum
def api_saya(sesi, data):
    return {"peran": sesi.get("peran"), "id": sesi.get("id"), "nama": sesi.get("nama"),
            "esai_wajib": ESAI_WAJIB}


def api_keluar(sesi, data):
    sesi.clear()
    return {}


def api_login(sesi, data):
    peran = teks(data, "peran")
    if peran not in ("dosen", "admin"):
        raise Gagal("Peran tidak dikenal.")
    akun = cbt.muat_akun_dosen() if peran == "dosen" else cbt.muat_akun_admin()
    id_akun = teks(data, "id").upper()
    if id_akun in akun and akun[id_akun]["pin"] == teks(data, "pin"):
        sesi.clear()
        sesi.update(peran=peran, id=id_akun, nama=akun[id_akun]["nama"])
        return api_saya(sesi, data)
    kunci = "gagal_" + peran
    sesi[kunci] = sesi.get(kunci, 0) + 1
    sisa = cbt.MAKS_PERCOBAAN - sesi[kunci]
    if sisa <= 0:
        sesi[kunci] = 0
        raise Gagal("Akses ditolak.", 403, kembali=True)
    raise Gagal(f"ID atau PIN salah. Sisa percobaan: {sisa}", 403)


# ------------------------------------------------------------------ mahasiswa
def api_mhs_masuk(sesi, data):
    nim = teks(data, "nim")
    if not cbt.valid_nim(nim) or not nim.isascii():
        raise Gagal("NIM harus 10 digit angka.")
    bayar = cbt.muat_pembayaran()
    if nim not in bayar:
        raise Gagal("NIM belum terdaftar. Hubungi admin keuangan.", 404)
    sesi.clear()
    sesi.update(peran="mahasiswa", id=nim, nama=bayar[nim]["nama"])
    return api_saya(sesi, data)


def soal_sekarang(nim):
    """Soal yang sedang dikerjakan, tanpa kunci jawaban."""
    u = UJIAN_BERJALAN.get(nim)
    if not u:
        return None
    s = u["soal"][u["indeks"]]
    return {"nama_ujian": u["nama_ujian"], "nomor": u["indeks"] + 1, "jumlah": len(u["soal"]),
            "jenis": s["jenis"], "bobot": s["bobot"], "pertanyaan": s["pertanyaan"],
            "opsi": [s["opsi_" + h] for h in "abcd"] if s["jenis"] == "PG" else []}


def api_mhs_beranda(sesi, data):
    nim = harus(sesi, "mahasiswa")
    d = cbt.muat_pembayaran().get(nim)
    if d is None:
        raise Gagal("NIM tidak lagi terdaftar.", 401)
    return {"nim": nim, "nama": d["nama"], "nominal": d["nominal"], "status": d["status"].upper(),
            "kode_bukti": d["kode_bukti"], "waktu": d["waktu_konfirmasi"],
            "ujian": soal_sekarang(nim)}


def api_mhs_bayar(sesi, data):
    nim = harus(sesi, "mahasiswa")
    bayar = cbt.muat_pembayaran()
    d = bayar[nim]
    status = d["status"].upper()
    if status == "LUNAS":
        raise Gagal("Pembayaran Anda sudah LUNAS.")
    if status == "MENUNGGU":
        raise Gagal("Konfirmasi sedang diverifikasi admin.")
    kode = teks(data, "kode", 100).upper()
    if not kode:
        raise Gagal("Kode bukti tidak boleh kosong.")
    if len(kode) > 20 or not kode.replace("-", "").isalnum() or kode.isdigit():
        raise Gagal("Gunakan kode fiktif seperti TRX-0002, bukan nomor rekening atau kartu.")
    d.update(kode_bukti=kode, status="MENUNGGU", waktu_konfirmasi=cbt.sekarang())
    simpan(cbt.simpan_pembayaran(bayar))
    return {"pesan": "Konfirmasi terkirim. Menunggu verifikasi admin."}


def api_mhs_mulai(sesi, data):
    nim = harus(sesi, "mahasiswa")
    boleh, pesan = cbt.cek_izin_ujian(nim, cbt.muat_pembayaran())
    if not boleh:
        raise Gagal(pesan, 403)
    if nim in UJIAN_BERJALAN:
        return {"ujian": soal_sekarang(nim)}
    ujian = cbt.muat_token_valid(cbt.muat_ujian(), teks(data, "token", 20).upper())
    if ujian is None:
        sesi["gagal_token"] = sesi.get("gagal_token", 0) + 1
        sisa = cbt.MAKS_PERCOBAAN - sesi["gagal_token"]
        if sisa <= 0:
            sesi["gagal_token"] = 0
            raise Gagal("Akses ditolak. Sesi ujian tidak dimulai.", 403, kembali=True)
        raise Gagal(f"Token tidak valid atau ujian ditutup. Sisa percobaan: {sisa}", 403)
    sesi["gagal_token"] = 0
    if any(r["token"] == ujian["token"] and r["nim"] == nim for r in cbt.baca_csv("rekap_nilai")):
        raise Gagal("Anda sudah mengerjakan ujian dengan token ini.", 409)
    soal = cbt.soal_milik_dosen(cbt.muat_bank_soal(), ujian["id_dosen"])
    if not soal:
        raise Gagal("Ujian belum memiliki soal. Hubungi dosen.", 409)
    UJIAN_BERJALAN[nim] = {"token": ujian["token"], "nama_ujian": ujian["nama_ujian"],
                           "soal": soal, "indeks": 0, "pg": {}, "esai": {}}
    return {"ujian": soal_sekarang(nim)}


def api_mhs_jawab(sesi, data):
    nim = harus(sesi, "mahasiswa")
    u = UJIAN_BERJALAN.get(nim)
    if not u:
        raise Gagal("Tidak ada ujian yang sedang berjalan.", 409)
    if data.get("nomor") != u["indeks"] + 1:
        return {"ujian": soal_sekarang(nim)}  # klik ganda / halaman lama
    soal = u["soal"][u["indeks"]]
    jawaban = teks(data, "jawaban", 5000)
    if soal["jenis"] == "PG":
        jawaban = jawaban.upper()
        if jawaban not in ("", "A", "B", "C", "D"):
            raise Gagal("Pilih A, B, C, atau D.")
        u["pg"][soal["id_soal"]] = jawaban
    else:
        if ESAI_WAJIB and not jawaban:
            raise Gagal("Jawaban esai wajib diisi.")
        if jawaban:
            u["esai"][soal["id_soal"]] = jawaban
    if u["indeks"] + 1 < len(u["soal"]):
        u["indeks"] += 1
        return {"ujian": soal_sekarang(nim)}
    return {"hasil": selesaikan_ujian(nim, sesi["nama"])}


def selesaikan_ujian(nim, nama):
    u = UJIAN_BERJALAN[nim]
    rekap = cbt.baca_csv("rekap_nilai")
    if any(r["token"] == u["token"] and r["nim"] == nim for r in rekap):
        del UJIAN_BERJALAN[nim]
        raise Gagal("Anda sudah mengerjakan ujian dengan token ini.", 409)
    total = sum(int(s["bobot"]) for s in u["soal"])
    poin_pg = cbt.hitung_poin_pg(u["soal"], u["pg"])
    if u["esai"]:
        semua = cbt.baca_csv("jawaban_esai")
        semua += [{"token": u["token"], "nim": nim, "id_soal": i, "jawaban": j,
                   "skor": "", "catatan": ""} for i, j in u["esai"].items()]
        simpan(cbt.tulis_csv("jawaban_esai", semua))
    baris = {"token": u["token"], "nim": nim, "nama": nama, "poin_pg": str(poin_pg),
             "poin_esai": "", "total_bobot": str(total), "nilai_akhir": "", "predikat": "",
             "status_nilai": "MENUNGGU KOREKSI", "waktu_selesai": cbt.sekarang()}
    if not u["esai"]:
        nilai = cbt.hitung_nilai_akhir(poin_pg, 0, total)
        baris.update(poin_esai="0", nilai_akhir=f"{nilai:.2f}",
                     predikat=cbt.tentukan_predikat(nilai), status_nilai="FINAL")
    rekap.append(baris)
    simpan(cbt.tulis_csv("rekap_nilai", rekap))
    del UJIAN_BERJALAN[nim]
    return baris


def api_mhs_nilai(sesi, data):
    nim = harus(sesi, "mahasiswa")
    nama_ujian = {u["token"]: u["nama_ujian"] for u in cbt.muat_ujian()}
    esai = cbt.baca_csv("jawaban_esai")
    hasil = []
    for r in cbt.baca_csv("rekap_nilai"):
        if r["nim"] != nim:
            continue
        item = {"nama_ujian": nama_ujian.get(r["token"], r["token"]), "token": r["token"],
                "status": r["status_nilai"], "poin_pg": r["poin_pg"], "waktu": r["waktu_selesai"]}
        if r["status_nilai"] == "FINAL":
            item.update(nilai=r["nilai_akhir"], predikat=r["predikat"], poin_esai=r["poin_esai"],
                        total=r["total_bobot"],
                        catatan=[j["catatan"] for j in esai if j["token"] == r["token"]
                                 and j["nim"] == nim and j["catatan"]])
        hasil.append(item)
    return {"rekap": hasil}


# ------------------------------------------------------------------ dosen
def api_dsn_soal(sesi, data):
    idd = harus(sesi, "dosen")
    return {"soal": cbt.soal_milik_dosen(cbt.muat_bank_soal(), idd)}


def api_dsn_soal_simpan(sesi, data):
    idd = harus(sesi, "dosen")
    bank = cbt.muat_bank_soal()
    id_soal = teks(data, "id_soal")
    jenis = teks(data, "jenis").upper()
    if jenis not in ("PG", "ESAI"):
        raise Gagal("Jenis harus PG atau ESAI.")
    isi = {"jenis": jenis, "pertanyaan": wajib(data, "pertanyaan", "Pertanyaan"), "kunci": ""}
    for h in "abcd":
        isi["opsi_" + h] = wajib(data, "opsi_" + h, f"Opsi {h.upper()}", 500) if jenis == "PG" else ""
    if jenis == "PG":
        isi["kunci"] = teks(data, "kunci").upper()
        if isi["kunci"] not in ("A", "B", "C", "D"):
            raise Gagal("Kunci harus A, B, C, atau D.")
    bobot = teks(data, "bobot")
    if not (bobot.isascii() and cbt.valid_bobot(bobot)):
        raise Gagal("Bobot harus bilangan bulat 1-100.")
    isi["bobot"] = str(int(bobot))
    if id_soal:
        soal = cbt.cari_soal_milik(bank, idd, id_soal)
        if soal is None:
            raise Gagal("Soal tidak ditemukan.", 404)
        soal.update(isi)
        pesan = "Soal diperbarui."
    else:
        id_soal = str(cbt.buat_id_soal_baru(bank))
        bank.append({"id_soal": id_soal, "id_dosen": idd, **isi})
        pesan = f"Soal #{id_soal} tersimpan."
    simpan(cbt.simpan_bank_soal(bank))
    return {"pesan": pesan}


def api_dsn_soal_hapus(sesi, data):
    idd = harus(sesi, "dosen")
    bank = cbt.muat_bank_soal()
    soal = cbt.cari_soal_milik(bank, idd, teks(data, "id_soal"))
    if soal is None:
        raise Gagal("Soal tidak ditemukan.", 404)
    bank.remove(soal)
    simpan(cbt.simpan_bank_soal(bank))
    return {"pesan": "Soal dihapus."}


def api_dsn_token(sesi, data):
    idd = harus(sesi, "dosen")
    return {"token": [u for u in cbt.muat_ujian() if u["id_dosen"] == idd],
            "punya_soal": bool(cbt.soal_milik_dosen(cbt.muat_bank_soal(), idd))}


def api_dsn_token_buat(sesi, data):
    idd = harus(sesi, "dosen")
    if not cbt.soal_milik_dosen(cbt.muat_bank_soal(), idd):
        raise Gagal("Buat minimal satu soal terlebih dahulu.")
    nama = " ".join(wajib(data, "nama", "Nama ujian", 120).replace("|", "-").split())
    token = teks(data, "token", 50).upper()
    if not cbt.valid_token(token):
        raise Gagal("Token hanya huruf/angka, 6-10 karakter.")
    daftar = cbt.muat_ujian()
    if any(u["token"] == token for u in daftar):
        raise Gagal("Token sudah ada.")
    daftar.append({"token": token, "id_dosen": idd, "nama_ujian": nama, "status": "AKTIF"})
    simpan(cbt.simpan_ujian(daftar))
    return {"pesan": f"Token {token} dibuat dan berstatus AKTIF."}


def api_dsn_token_status(sesi, data):
    idd = harus(sesi, "dosen")
    token = teks(data, "token").upper()
    daftar = cbt.muat_ujian()
    for u in daftar:
        if u["token"] == token and u["id_dosen"] == idd:
            u["status"] = "NONAKTIF" if u["status"] == "AKTIF" else "AKTIF"
            simpan(cbt.simpan_ujian(daftar))
            return {"pesan": f"Status {token} sekarang {u['status']}."}
    raise Gagal("Token tidak ditemukan.", 404)


def nomor_peserta():
    """Nomor anonim per (token, nim), sama dengan cara main.py memberi nomor."""
    peserta = {}
    for j in cbt.baca_csv("jawaban_esai"):
        peserta.setdefault((j["token"], j["nim"]), len(peserta) + 1)
    return peserta


def api_dsn_koreksi(sesi, data):
    idd = harus(sesi, "dosen")
    bank = {s["id_soal"]: s for s in cbt.muat_bank_soal()}
    peserta = nomor_peserta()
    antrean = []
    for j in cbt.daftar_esai_belum_dinilai(idd):
        s = bank.get(j["id_soal"])
        antrean.append({"peserta": peserta[(j["token"], j["nim"])], "token": j["token"],
                        "id_soal": j["id_soal"], "jawaban": j["jawaban"],
                        "pertanyaan": s["pertanyaan"] if s else "(Soal ini sudah dihapus. Beri skor 0.)",
                        "bobot": int(s["bobot"]) if s else 0})
    return {"antrean": antrean}


def api_dsn_koreksi_simpan(sesi, data):
    antrean = api_dsn_koreksi(sesi, {})["antrean"]
    cocok = next((a for a in antrean if a["peserta"] == data.get("peserta")
                  and a["token"] == data.get("token") and a["id_soal"] == data.get("id_soal")), None)
    if cocok is None:
        raise Gagal("Jawaban ini sudah dinilai atau tidak ditemukan.", 404)
    skor = teks(data, "skor")
    if not (skor.isascii() and skor.isdigit() and int(skor) <= cocok["bobot"]):
        raise Gagal(f"Skor harus bilangan bulat dari 0 sampai {cocok['bobot']}.")
    nim = next(n for (t, n), no in nomor_peserta().items()
               if no == cocok["peserta"] and t == cocok["token"])
    semua = cbt.baca_csv("jawaban_esai")
    for b in semua:
        if (b["token"], b["nim"], b["id_soal"]) == (cocok["token"], nim, cocok["id_soal"]):
            b["skor"] = str(int(skor))
            b["catatan"] = " ".join(teks(data, "catatan", 300).split())
    simpan(cbt.tulis_csv("jawaban_esai", semua))
    final = cbt.perbarui_rekap(cocok["token"], nim)
    return {"pesan": "Semua esai peserta ini sudah dinilai. Nilai akhir FINAL." if final
            else "Skor tersimpan."}


def api_dsn_statistik(sesi, data):
    idd = harus(sesi, "dosen")
    milik = {u["token"] for u in cbt.muat_ujian() if u["id_dosen"] == idd}
    semua = [r for r in cbt.baca_csv("rekap_nilai") if r["token"] in milik]
    final = [r for r in semua if r["status_nilai"] == "FINAL"]
    nilai = [float(r["nilai_akhir"]) for r in final]
    return {"total": len(semua), "final": len(final),
            "rata": sum(nilai) / len(nilai) if nilai else None,
            "tertinggi": max(nilai, default=None), "terendah": min(nilai, default=None),
            "predikat": [[p, sum(r["predikat"] == p for r in final)]
                         for p in ("Sangat Baik", "Baik", "Cukup", "Perlu Perbaikan")],
            "peserta": semua}


# ------------------------------------------------------------------ admin
def api_adm_data(sesi, data):
    harus(sesi, "admin")
    return {"pembayaran": list(cbt.muat_pembayaran().values())}


def api_adm_daftar(sesi, data):
    harus(sesi, "admin")
    bayar = cbt.muat_pembayaran()
    nim = teks(data, "nim")
    if not (nim.isascii() and cbt.valid_nim(nim)):
        raise Gagal("NIM harus 10 digit angka.")
    if nim in bayar:
        raise Gagal("NIM sudah terdaftar.")
    nama = " ".join(wajib(data, "nama", "Nama", 100).split())
    nominal = teks(data, "nominal", 12)
    if not (nominal.isascii() and nominal.isdigit()) or int(nominal) <= 0:
        raise Gagal("Nominal harus angka positif.")
    bayar[nim] = {"nim": nim, "nama": nama, "nominal": nominal, "kode_bukti": "",
                  "status": "BELUM", "waktu_konfirmasi": ""}
    simpan(cbt.simpan_pembayaran(bayar))
    return {"pesan": "Peserta didaftarkan dengan status BELUM."}


def api_adm_verifikasi(sesi, data):
    harus(sesi, "admin")
    bayar = cbt.muat_pembayaran()
    nim = teks(data, "nim")
    if nim not in bayar or bayar[nim]["status"] != "MENUNGGU":
        raise Gagal("NIM tidak ada dalam daftar menunggu.")
    keputusan = teks(data, "keputusan")
    if keputusan not in ("LUNAS", "DITOLAK"):
        raise Gagal("Pilihan tidak valid.")
    bayar[nim]["status"] = keputusan
    simpan(cbt.simpan_pembayaran(bayar))
    return {"pesan": f"Status {bayar[nim]['nama']}: {keputusan}"}


RUTE_BACA = {
    "/api/saya": api_saya,
    "/api/mahasiswa/beranda": api_mhs_beranda,
    "/api/mahasiswa/nilai": api_mhs_nilai,
    "/api/dosen/soal": api_dsn_soal,
    "/api/dosen/token": api_dsn_token,
    "/api/dosen/koreksi": api_dsn_koreksi,
    "/api/dosen/statistik": api_dsn_statistik,
    "/api/admin/pembayaran": api_adm_data,
}
RUTE_TULIS = {
    "/api/login": api_login,
    "/api/keluar": api_keluar,
    "/api/mahasiswa/masuk": api_mhs_masuk,
    "/api/mahasiswa/bayar": api_mhs_bayar,
    "/api/mahasiswa/mulai": api_mhs_mulai,
    "/api/mahasiswa/jawab": api_mhs_jawab,
    "/api/dosen/soal/simpan": api_dsn_soal_simpan,
    "/api/dosen/soal/hapus": api_dsn_soal_hapus,
    "/api/dosen/token/buat": api_dsn_token_buat,
    "/api/dosen/token/status": api_dsn_token_status,
    "/api/dosen/koreksi/simpan": api_dsn_koreksi_simpan,
    "/api/admin/daftar": api_adm_daftar,
    "/api/admin/verifikasi": api_adm_verifikasi,
}


class Penangan(SimpleHTTPRequestHandler):
    """Berkas statis hanya dari folder web/, sehingga CSV tidak bisa diunduh lewat browser."""

    extensions_map = {**SimpleHTTPRequestHandler.extensions_map,
                      ".js": "text/javascript; charset=utf-8", ".woff2": "font/woff2"}

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(WEB), **kwargs)

    def log_message(self, *args):
        pass

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def do_GET(self):
        jalur = self.path.split("?")[0]
        if jalur == "/api/ping":
            self.balas_ping()
        elif jalur.startswith("/api/"):
            self.layani(RUTE_BACA.get(jalur), {})
        else:
            super().do_GET()

    def balas_ping(self):
        """Tanda bahwa server hidup; boleh dibaca halaman yang dibuka langsung dari berkas."""
        isi = b'{"app": "cbt-ai"}'
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(isi)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(isi)

    def do_POST(self):
        fungsi = RUTE_TULIS.get(self.path)
        try:
            if "application/json" not in self.headers.get("Content-Type", ""):
                raise ValueError
            panjang = int(self.headers.get("Content-Length", 0))
            if not 0 <= panjang <= 100_000:
                raise ValueError
            data = json.loads(self.rfile.read(panjang) or b"{}")
            if not isinstance(data, dict):
                raise ValueError
        except ValueError:
            self.send_error(400)
            return
        self.layani(fungsi, data)

    def layani(self, fungsi, data):
        if fungsi is None:
            self.send_error(404)
            return
        kue = SimpleCookie(self.headers.get("Cookie", ""))
        sid = kue["sid"].value if "sid" in kue else ""
        with KUNCI:
            if sid not in SESI:
                sid = secrets.token_urlsafe(24)
                SESI[sid] = {}
            try:
                status, hasil = 200, fungsi(SESI[sid], data)
            except Gagal as g:
                status, hasil = g.status, {"galat": str(g), **g.ekstra}
            except (KeyError, ValueError, OSError) as e:
                print("Galat data:", repr(e))
                status, hasil = 500, {"galat": "Data CSV bermasalah. Periksa isi berkasnya."}
        isi = json.dumps(hasil).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(isi)))
        self.send_header("Set-Cookie", f"sid={sid}; HttpOnly; SameSite=Strict; Path=/")
        self.end_headers()
        self.wfile.write(isi)


class Server(ThreadingHTTPServer):
    # Di Windows, opsi ini membuat dua server bisa memakai port yang sama, jadi dimatikan.
    allow_reuse_address = os.name != "nt"


def sudah_berjalan(alamat):
    try:
        with urllib.request.urlopen(alamat + "/api/ping", timeout=1) as res:
            return b"cbt-ai" in res.read()
    except OSError:
        return False


def jalankan():
    cbt.siapkan_data_awal()
    cbt.siapkan_token_awal()
    for port in range(PORT, PORT + 6):
        alamat = f"http://{HOST}:{port}"
        if sudah_berjalan(alamat):
            print(f"CBT-AI sudah berjalan di {alamat}. Membuka browser.")
            webbrowser.open(alamat)
            return
        try:
            server = Server((HOST, port), Penangan)
            break
        except OSError:
            continue  # port dipakai program lain, coba berikutnya
    else:
        print(f"Port {PORT}-{PORT + 5} dipakai program lain. Tutup program itu lalu jalankan lagi.")
        return
    print(f"CBT-AI berjalan di {alamat}")
    print("Biarkan jendela ini terbuka selama aplikasi dipakai. Tekan Ctrl+C untuk berhenti.")
    threading.Timer(0.8, webbrowser.open, [alamat]).start()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer dihentikan.")


if __name__ == "__main__":
    jalankan()
