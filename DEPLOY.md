# Deploy GRATIS lewat Dashboard Cloudflare (tanpa terminal, tanpa kartu)

Yang dipakai, semuanya paket gratis: GitHub, Cloudflare Workers, **D1** (database gratis Cloudflare), Cloudflare Access.
Aplikasi tidak memakai R2 (R2 bisa meminta kartu pembayaran).

Nama yang harus persis sama:
- Worker/proyek : `spm-consolidator-pakis`
- Database D1   : `spm-pakis-db`

## Langkah 1. Unggah ke GitHub
1. Ekstrak zip. Tampilkan file tersembunyi (Windows: View > Hidden items; Mac: Cmd+Shift+titik).
2. GitHub > New repository > nama `spm-pakis` > **Private** > tanpa README > Create.
3. Klik **uploading an existing file**. Pilih semua ISI folder hasil ekstrak (Ctrl+A) dan seret ke kotak upload.
   Jika repo sudah ada dari versi sebelumnya, cukup unggah ulang: file bernama sama akan diganti.
4. **Commit changes**. Pastikan `wrangler.toml` ada di halaman utama repo.

## Langkah 2. Buat database D1
1. dash.cloudflare.com > **Storage & databases** > **D1 SQL database** > **Create database**.
2. Nama: `spm-pakis-db`. Lokasi: Asia-Pacific jika ada. Create.
3. Di halaman database, salin **Database ID** (deretan huruf-angka berstrip, seperti `1a2b3c4d-....`).
   Tabel tidak perlu dibuat; aplikasi membuatnya sendiri.

## Langkah 3. Tempel Database ID di GitHub
1. Repo GitHub > `wrangler.toml` > ikon pensil.
2. Ganti `ISI-DATABASE-ID` dengan ID tadi (tetap di dalam tanda kutip):
   `database_id = "1a2b3c4d-...."`
3. **Commit changes**.

## Langkah 4. Hubungkan GitHub ke Cloudflare
1. Workers & Pages > **Create application** > **Import a repository** (Get started).
2. Pilih GitHub, izinkan, pilih repo `spm-pakis`.
3. Isian: **Project name `spm-consolidator-pakis`**; Build command `npm run build`; Deploy command `npx wrangler deploy`; root kosong.
4. **Save and Deploy**. Catat alamat `https://spm-consolidator-pakis.<subdomain>.workers.dev`.
   Gagal menyebut database/D1: cek Langkah 2-3 (ID salah/belum ditempel), lalu Retry build.

## Langkah 5. Pasang Cloudflare Access (WAJIB)
1. Workers & Pages > `spm-consolidator-pakis` > Settings > Domains & Routes.
2. Baris `workers.dev`: **Enable Cloudflare Access**. Salin **AUD tag** dan alamat kunci (team domain = bagian `namatim.cloudflareaccess.com`).
3. **Manage Cloudflare Access**: tambahkan email Anda dan email semua staf. Simpan.
4. Baris **Preview URLs**: Enable Cloudflare Access juga.

## Langkah 6. Isi nama satpam di `wrangler.toml`
GitHub > `wrangler.toml` > pensil. Isi:

    ACCESS_TEAM_DOMAIN = "namatim.cloudflareaccess.com"
    ACCESS_AUD = "tag-aud-yang-disalin"

Commit. Cloudflare otomatis deploy ulang. Jangan pernah menulis `ALLOW_INSECURE_DEV`.

## Langkah 7. Uji
- [ ] Incognito: diminta login email + kode PIN.
- [ ] Muat data contoh > **Aktifkan penyimpanan awan** > kata sandi (min. 10 karakter) > "Tersimpan di awan".
- [ ] Perangkat lain: login > **Buka data awan** > kata sandi > data sama.
- [ ] Ekspor Excel terunduh (4 sheet).
- [ ] **Hapus data awan** untuk membersihkan data contoh.

## Cara pakai
- Perubahan tersimpan otomatis (±3 detik). Dua perangkat mengubah bersamaan: muncul pesan konflik, pilih data awan atau timpa.
- **KATA SANDI HILANG = DATA AWAN TIDAK BISA DIPULIHKAN.** Simpan di pengelola kata sandi instansi.
- Data di D1 selalu berupa teks terenkripsi; Cloudflare tidak bisa membacanya.

## Batas paket gratis (jauh di atas kebutuhan satu puskesmas)
D1 gratis: 5 GB, 100.000 baris tulis/hari, 5 juta baris baca/hari. Worker gratis: 100.000 permintaan/hari.
Jika suatu hari melewati batas, penyimpanan awan berhenti sampai besok (UTC) tanpa menghapus data; aplikasi tetap bisa dipakai lokal.

## Masalah umum
| Gejala | Solusi |
|---|---|
| Build gagal soal database / `ISI-DATABASE-ID` | Tempel Database ID asli di `wrangler.toml` (Langkah 3), Retry build |
| Build gagal soal nama | Nama proyek harus `spm-consolidator-pakis` |
| Bar awan "tidak tersedia" | Langkah 5-6 belum selesai atau AUD/team domain salah |
| "Kata sandi salah atau data awan rusak" | Pakai kata sandi yang sama seperti saat pertama menyimpan |
| `index.html` diklik dua kali | Fitur awan tidak jalan; buka lewat alamat Cloudflare |

## Catatan kepatuhan
Data kesehatan = data pribadi spesifik (UU PDP). Cloudflare tidak punya lokasi D1 di Indonesia (terdekat APAC).
Konsultasikan dengan Dinkes/unit TI. Jangan unggah Excel/CSV pasien ke GitHub.

## Lampiran: jalur terminal (opsional)
    npm ci && npm run build && npm run check && npm test   (uji butuh Node 22+)
    npx wrangler login
    npx wrangler d1 create spm-pakis-db      # tempel database_id ke wrangler.toml
    npx wrangler deploy
