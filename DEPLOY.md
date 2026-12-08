# Deploy lewat Dashboard Cloudflare (tanpa terminal)

Anda hanya butuh: akun **Cloudflare**, akun **GitHub**, dan browser.
Total waktu sekitar 30 menit. Kerjakan berurutan.

Nama yang dipakai di seluruh panduan (jangan diubah, harus sama persis):
- Worker/proyek : `spm-consolidator-pakis`
- Bucket R2     : `spm-pakis-vault`

---
## Langkah 1. Buat bucket R2 (tempat data terenkripsi)
1. Dashboard Cloudflare > menu kiri **Storage & databases** > **R2 object storage**.
2. Jika diminta, aktifkan R2 (Cloudflare mungkin meminta metode pembayaran; pemakaian kecil tetap di kuota gratis).
3. **Create bucket**. Nama: `spm-pakis-vault`. Location: Asia-Pacific (APAC). Klik Create.

## Langkah 2. Unggah proyek ke GitHub
1. Ekstrak zip ini di komputer. Anda akan melihat folder `dist`, `worker`, `test`, `scripts`, dan beberapa file.
2. GitHub > **New repository**. Nama bebas (misal `spm-pakis`). Pilih **Private**. Create.
3. Di halaman repo kosong, klik **uploading an existing file**.
4. **Seret ISI folder hasil ekstrak** (semua folder dan file di dalamnya, bukan file zip-nya) ke halaman itu.
   Pastikan `.gitignore` dan `.node-version` ikut (di Mac tekan Cmd+Shift+titik untuk menampilkan file tersembunyi).
5. Tunggu semua terunggah, isi pesan commit bebas, klik **Commit changes**.
6. Cek: di repo harus terlihat `dist/`, `worker/`, `wrangler.toml`, `package.json`.

## Langkah 3. Hubungkan GitHub ke Cloudflare
1. Dashboard > **Compute** > **Workers & Pages** > **Create application** > **Import a repository** (Connect to Git).
2. Izinkan Cloudflare membaca GitHub, pilih repo tadi.
3. Isian build:
   - **Project/Worker name: `spm-consolidator-pakis`** (harus sama dengan `name` di `wrangler.toml`)
   - **Build command: `npm run build`**
   - **Deploy command: `npx wrangler deploy`**
   - Root directory: kosongkan
4. **Save and Deploy**. Tunggu hingga hijau (sukses). Catat alamat
   `https://spm-consolidator-pakis.<subdomain-anda>.workers.dev`.
   - Jika gagal dengan pesan bucket tidak ditemukan: Langkah 1 belum selesai atau namanya beda. Perbaiki, lalu **Retry build**.

Setelah ini, setiap perubahan file di GitHub otomatis ter-deploy ulang.

Buka alamat itu: halaman tampil, tetapi bar awan menulis "tidak tersedia". Itu normal sampai Langkah 4 dan 5 selesai
(API sengaja menolak semua permintaan sebelum Access dipasang).

## Langkah 4. Pasang Cloudflare Access (WAJIB, data NIK dan kesehatan)
1. Dashboard > **Compute** > **Workers & Pages** > `spm-consolidator-pakis` > **Settings** > **Domains & Routes**.
   Di baris `workers.dev`, aktifkan **Cloudflare Access**. (Jika Anda punya domain sendiri di Cloudflare, tambahkan sebagai Custom domain, lalu buat aplikasi Access untuk domain itu lewat Zero Trust.)
2. Dashboard > **Zero Trust**. Jika baru pertama, pilih nama tim (menjadi `namatim.cloudflareaccess.com`) dan paket gratis.
3. **Access > Applications**: buka aplikasi untuk `spm-consolidator-pakis`.
   - Policy **Allow**: Include > **Emails** > isi email semua staf yang boleh akses (atau **Emails ending in** `@domain-instansi`).
   - Login method: **One-time PIN**.
4. Di aplikasi itu salin **Application Audience (AUD) Tag**.
5. Catat **Team domain** (`namatim.cloudflareaccess.com`) dari pengaturan Zero Trust.
(Nama menu Cloudflare kadang berubah; jika berbeda, cari kata kunci yang sama.)

## Langkah 5. Beri tahu aplikasi tentang Access
1. Di GitHub, buka file **`wrangler.toml`** > ikon pensil (Edit).
2. Isi dua baris ini:
   ```
   ACCESS_TEAM_DOMAIN = "namatim.cloudflareaccess.com"
   ACCESS_AUD = "tag-aud-yang-disalin"
   ```
3. **Commit changes**. Cloudflare otomatis deploy ulang (lihat Workers & Pages > Deployments).
Jangan pernah menulis `ALLOW_INSECURE_DEV` di file mana pun.

## Langkah 6. Verifikasi
- [ ] Jendela incognito ke alamat aplikasi: diminta login email + kode PIN.
- [ ] Setelah login, bar awan muncul. Klik **Muat Data Contoh**.
- [ ] Klik **Aktifkan penyimpanan awan**, buat kata sandi (minimal 10 karakter), tunggu "Tersimpan di awan".
- [ ] Buka dari perangkat lain (HP atau laptop lain), login, **Buka data awan**, masukkan kata sandi: data sama.
- [ ] **Ekspor Excel** terunduh (4 sheet).
- [ ] Hapus data contoh dengan **Hapus data awan**, lalu mulai pakai data nyata.

## Cara pakai harian
- Perangkat baru: login > **Buka data awan** > kata sandi. Perubahan tersimpan otomatis (±3 detik).
- Dua perangkat mengubah bersamaan: muncul pesan konflik; pilih *Pakai data awan* atau *Timpa awan*.
- **KATA SANDI HILANG = DATA AWAN TIDAK BISA DIPULIHKAN.** Simpan di pengelola kata sandi instansi.
- Data tidak pernah disimpan di server dalam bentuk terbaca. Cloudflare hanya menyimpan data terenkripsi.

## Masalah umum
| Gejala | Solusi |
|---|---|
| Build gagal: bucket tidak ditemukan | Buat bucket `spm-pakis-vault` (Langkah 1), lalu Retry build |
| Build gagal: nama Worker tidak cocok | Nama proyek harus `spm-consolidator-pakis` persis |
| Bar awan "tidak tersedia" | Langkah 4/5 belum selesai, atau AUD/team domain salah ketik |
| Kata sandi salah / data rusak | Pakai kata sandi yang sama seperti saat pertama menyimpan |
| `index.html` diklik dua kali di komputer | Fitur awan tidak jalan di mode file; buka lewat alamat Cloudflare |

## Catatan kepatuhan
Data kesehatan termasuk data pribadi spesifik (UU PDP). R2 tidak punya region di Indonesia (terdekat: APAC).
Konsultasikan kebijakan lokasi penyimpanan dengan Dinkes/unit TI. Jangan unggah file Excel/CSV pasien ke GitHub.

---
## Lampiran: jalur terminal (opsional)
    npm ci && npm run build && npm run check && npm test
    npx wrangler login
    npx wrangler r2 bucket create spm-pakis-vault --location apac
    npx wrangler deploy
Deploy otomatis via GitHub Actions: lihat `extras/github-actions-deploy.yml.example` (pindahkan ke `.github/workflows/deploy.yml` bila ingin memakainya; jangan aktifkan bersamaan dengan Langkah 3).
