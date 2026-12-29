# Menambah artikel Sorotan Media

Satu file `.json` di folder ini adalah satu artikel. Nama file menjadi alamat halamannya:
`pameran-padang.json` tampil di `/sorotan-media/pameran-padang`.

## Cara cepat

1. Kumpulkan foto di satu folder, atau siapkan link YouTube.
2. Dari folder `katuju-indonesia`, jalankan:

   ```bash
   npm run sorotan:baru
   ```

3. Jawab lima pertanyaannya. Foto dikompres otomatis, dan urutannya mengikuti nama file.
4. Buka file `.json` yang baru dibuat, lalu ganti semua teks `[ISI ...]`.
5. Jalankan `npm run dev` dan periksa halamannya.
6. Ubah `"draft": true` menjadi `"draft": false`, lalu commit dan push.

Artikel draft hanya terlihat saat `npm run dev`, tidak di website yang tayang.

## Isi file

| Kolom | Keterangan |
| --- | --- |
| `draft` | `true` untuk menyembunyikan artikel dari website |
| `tagId` | Kategori singkat, contoh `Pameran Nasional` |
| `titleId` | Judul |
| `source` | Nama sumber atau media |
| `date` | Tanggal peristiwa, format `TTTT-BB-HH`. Hapus baris ini bila belum pasti |
| `sortDate` | Opsional. Hanya untuk urutan, tidak ditampilkan. Pakai bila `date` kosong |
| `excerptId` | Ringkasan satu kalimat untuk kartu |
| `bodyId` | Isi artikel, satu teks per paragraf |
| `media` | Galeri foto, YouTube, atau file video |
| `cover` | Opsional untuk foto dan YouTube, wajib untuk file video |
| `sources` | Daftar link sumber. Hapus baris ini bila sumbernya dokumentasi KATUJU sendiri |

Kolom berakhiran `En` adalah versi Inggris. Bila kosong, teks Indonesia yang dipakai.

## Pilihan `media`

Foto (foto pertama menjadi gambar kartu):

```json
{
  "type": "gallery",
  "photos": [{ "src": "/images/media/nama-artikel/1.webp", "altId": "Keterangan foto" }],
  "creditId": "Foto: nama pemilik foto"
}
```

Bila foto sangat lebar dan orang di tepinya terpotong, tambahkan `"fit": "contain"` pada foto itu.

YouTube (untuk `https://youtu.be/7Pe0AwDgNws`, ID-nya `7Pe0AwDgNws`):

```json
{ "type": "youtube", "youtubeId": "7Pe0AwDgNws", "captionId": "Video: nama kanal" }
```

File video. Unggah ke YouTube bila ukurannya lebih dari 20 MB:

```json
{ "type": "video", "src": "/images/video/nama.mp4", "captionId": "Keterangan video" }
```

## Yang perlu diingat

- Home menampilkan 8 artikel terbaru dalam deretan yang bisa digeser. Halaman Sorotan Media menampilkan semuanya.
- Minta izin pemilik foto dan cantumkan namanya di `creditId`.
- Bila ada isian yang salah, build berhenti dan menyebut nama file serta kolomnya. Website yang sedang tayang tidak berubah.
