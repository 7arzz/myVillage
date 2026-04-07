# 🏡 MyVillage — Portal Informasi Desa Digital

**MyVillage** adalah portal web resmi desa yang dibangun dengan teknologi modern untuk memberikan informasi yang transparan, mudah diakses, dan interaktif bagi seluruh warga. Platform ini menampilkan data penduduk, keuangan desa, berita terkini, layanan administrasi, hingga informasi kontak desa — semuanya dalam satu tempat.

---

## 📋 Daftar Isi

- [Fitur Utama](#-fitur-utama)
- [Teknologi yang Digunakan](#-teknologi-yang-digunakan)
- [Struktur Proyek](#-struktur-proyek)
- [Cara Menjalankan](#-cara-menjalankan)
- [Halaman & Navigasi](#-halaman--navigasi)
- [Konfigurasi Data Desa](#-konfigurasi-data-desa)
- [Kontribusi](#-kontribusi)

---

## ✨ Fitur Utama

| Fitur                    | Deskripsi                                                      |
| ------------------------ | -------------------------------------------------------------- |
| 🏠 **Beranda**           | Statistik desa, visi misi, dan ringkasan informasi utama       |
| 👤 **Profil Desa**       | Informasi lengkap tentang sejarah, perangkat, dan potensi desa |
| 👥 **Data Penduduk**     | Visualisasi data demografis warga desa                         |
| 💰 **Dana Desa**         | Transparansi anggaran dan realisasi penggunaan dana            |
| 📰 **Berita**            | Informasi dan pengumuman terkini dari desa                     |
| 📄 **Administrasi**      | Panduan dan persyaratan layanan administrasi (KTP, KK, SKCK)   |
| 📞 **Kontak**            | Informasi kontak dan lokasi kantor desa                        |
| 🌙 **Mode Gelap/Terang** | Tampilan yang nyaman di semua kondisi cahaya                   |

---

## 🛠 Teknologi yang Digunakan

- **[React 19](https://react.dev/)** — Library UI utama
- **[React Router DOM v7](https://reactrouter.com/)** — Navigasi antar halaman
- **[Framer Motion](https://www.framer.com/motion/)** — Animasi halus dan interaktif
- **[Lucide React](https://lucide.dev/)** — Ikon modern dan konsisten
- **[Vite 8](https://vite.dev/)** — Build tool yang cepat
- **Vanilla CSS** — Styling kustom tanpa framework eksternal

---

## 📁 Struktur Proyek

```
MyVillage/
├── public/                 # Aset statis (favicon, gambar publik)
├── src/
│   ├── assets/             # Gambar dan aset internal
│   ├── components/         # Komponen UI yang dapat digunakan ulang
│   │   ├── Card.jsx        # Komponen kartu generik
│   │   └── Navbar.jsx      # Navigasi utama aplikasi
│   ├── context/
│   │   └── ThemeContext.jsx # Context untuk mode gelap/terang
│   ├── data/
│   │   └── data.js         # ⚙️ Sumber data utama desa (edit di sini!)
│   ├── layouts/
│   │   └── MainLayout.jsx  # Tata letak utama (Navbar + konten)
│   ├── pages/              # Halaman-halaman aplikasi
│   │   ├── Home.jsx        # Halaman Beranda
│   │   ├── Profil.jsx      # Halaman Profil Desa
│   │   ├── Penduduk.jsx    # Halaman Data Penduduk
│   │   ├── Dana.jsx        # Halaman Dana Desa
│   │   ├── Berita.jsx      # Halaman Berita
│   │   ├── Administrasi.jsx# Halaman Layanan Administrasi
│   │   └── Kontak.jsx      # Halaman Kontak
│   ├── App.jsx             # Komponen root & definisi routing
│   ├── main.jsx            # Entry point aplikasi
│   └── index.css           # Gaya global & design tokens
├── index.html              # Template HTML utama
├── package.json            # Dependensi & skrip npm
└── vite.config.js          # Konfigurasi Vite
```

---

## 🚀 Cara Menjalankan

### Prasyarat

Pastikan Anda sudah menginstal:

- **[Node.js](https://nodejs.org/)** versi 18 atau lebih baru
- **npm** (sudah termasuk bersama Node.js)

### Langkah Instalasi

1. **Clone atau unduh proyek ini:**

   ```bash
   git clone <url-repositori>
   cd MyVillage
   ```

2. **Install semua dependensi:**

   ```bash
   npm install
   ```

3. **Jalankan server pengembangan:**

   ```bash
   npm run dev
   ```

4. **Buka di browser:**
   ```
   http://localhost:5173
   ```

### Skrip Lainnya

| Perintah          | Fungsi                                     |
| ----------------- | ------------------------------------------ |
| `npm run dev`     | Menjalankan mode pengembangan (hot-reload) |
| `npm run build`   | Membuat bundle produksi di folder `dist/`  |
| `npm run preview` | Melihat pratinjau hasil build produksi     |
| `npm run lint`    | Menjalankan ESLint untuk cek kualitas kode |

---

## 🗺 Halaman & Navigasi

| Path URL        | Halaman              | Deskripsi                                       |
| --------------- | -------------------- | ----------------------------------------------- |
| `/`             | Beranda              | Halaman utama dengan statistik & ringkasan desa |
| `/profil`       | Profil Desa          | Visi, misi, dan informasi perangkat desa        |
| `/penduduk`     | Data Penduduk        | Grafik dan data demografis warga                |
| `/dana`         | Dana Desa            | Anggaran, realisasi, dan alokasi dana           |
| `/berita`       | Berita & Pengumuman  | Artikel dan kabar terbaru dari desa             |
| `/administrasi` | Layanan Administrasi | Prosedur pengurusan KTP, KK, SKCK, dll.         |
| `/kontak`       | Kontak Desa          | Alamat, nomor telepon, email, dan peta          |

---

## ⚙️ Konfigurasi Data Desa

Semua data utama desa terpusat di satu file:

**`src/data/data.js`**

File ini mengekspor objek `villageData` yang berisi seluruh informasi desa. Anda dapat menyesuaikannya tanpa perlu mengubah kode halaman manapun.

### Bagian yang Dapat Dikonfigurasi

```js
export const villageData = {
  name: "Nama Desa Anda",        // ← Ganti nama desa
  vision: "Visi desa...",        // ← Ganti visi
  mission: [...],                // ← Ganti daftar misi

  stats: [...],                  // ← Data statistik penduduk

  budget: { ... },               // ← Data anggaran dan alokasi dana

  news: [...],                   // ← Artikel berita desa

  contacts: {
    address: "Alamat...",        // ← Alamat kantor desa
    phone: "...",                // ← Nomor telepon
    email: "...",                // ← Email resmi
  },

  administrasi: [
    {
      id: "ktp",                   // ← ID unik layanan (huruf kecil, tanpa spasi)
      title: "Pembuatan KTP Baru", // ← Nama layanan yang ditampilkan
      requirements: [              // ← Daftar dokumen yang diperlukan
        "Fotokopi Kartu Keluarga (KK)",
        "Berusia minimal 17 tahun",
        "Surat Pengantar RT/RW",
      ],
      steps: [                     // ← Langkah-langkah prosedur pengurusan
        "Minta surat pengantar ke RT/RW",
        "Bawa dokumen ke Balai Desa",
        "Petugas melakukan verifikasi data",
        "Perekaman biometrik (foto/sidik jari)",
      ],
    },
    // Tambahkan layanan lain dengan format yang sama di bawah ini...
  ],
};
```

> **Tips:** Cukup edit nilai di `data.js` — tidak perlu menyentuh file halaman sama sekali. Semua perubahan akan langsung tampil di seluruh aplikasi.

---

## 🤝 Kontribusi

Ingin berkontribusi pada pengembangan portal ini?

1. Fork repositori ini
2. Buat branch fitur baru: `git checkout -b fitur/nama-fitur`
3. Commit perubahan Anda: `git commit -m "Menambahkan fitur X"`
4. Push ke branch: `git push origin fitur/nama-fitur`
5. Buat Pull Request

---

## 📄 Lisensi

Proyek ini dikembangkan untuk keperluan informasi publik desa. Silakan gunakan dan sesuaikan sesuai kebutuhan dengan tetap mencantumkan atribusi.

---

<div align="center">
  <strong>Dikembangkan dengan ❤️ untuk kemajuan desa digital Indonesia 🇮🇩</strong>
</div>
