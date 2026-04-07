export const villageData = {
  name: "Adalah Pokoknya",
  vision:
    "Menjadi desa yang mandiri, sejahtera, dan berwawasan teknologi melalui pemberdayaan masyarakat.",
  mission: [
    "Meningkatkan kualitas sumber daya manusia melalui penyuluhan dan pelatihan.",
    "Mewujudkan tata kelola pemerintahan desa yang bersih dan transparan.",
    "Mengembangkan potensi ekonomi lokal berbasis pertanian dan UMKM.",
    "Memperkuat infrastruktur desa yang ramah lingkungan.",
  ],
  stats: [
    { label: "Total Penduduk", value: "3,450", icon: "Users" },
    { label: "Pria", value: "1,680", icon: "User" },
    { label: "Wanita", value: "1,770", icon: "UserCircle" },
    { label: "Kartu Keluarga", value: "986", icon: "Home" },
  ],
  budget: {
    year: 2024,
    total: "Rp 2,450,000,000",
    persentaseTahunLalu: "+15%",
    TahunPembanding: 2023,
    absorptionRate: "80%",
    mainAllocation: {
      category: "Infrastruktur",
      description: "Fokus pada perbaikan akses jalan tani.",
    },
    lastUpdated: "1 April 2024",
    allocation: [
      {
        category: "Infrastruktur",
        amount: "Rp 1,100,000,000",
        percent: 45,
        status: "Sedang Berjalan",
      },
      {
        category: "Pemberdayaan Masyarakat",
        amount: "Rp 650,000,000",
        percent: 26,
        status: "Selesai",
      },
      {
        category: "Pemerintahan Desa",
        amount: "Rp 400,000,000",
        percent: 16,
        status: "Selesai",
      },
      {
        category: "Kesehatan & Pendidikan",
        amount: "Rp 300,000,000",
        percent: 13,
        status: "Selesai",
      },
      {
        category: "Pembangunan Jembatan",
        amount: "Rp 100,000,000",
        percent: 90,
        status: "Sedang Berjalan",
      },
    ],
  },
  news: [
    {
      id: 1,
      title: "Panen Raya Padi Organik Mencapai Rekor Baru",
      excerpt:
        "Hasil panen raya tahun ini meningkat 20% dibandingkan tahun lalu berkat sistem irigasi baru.",
      date: "2024-03-28",
      category: "Pertanian",
      image:
        "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 2,
      title: "Pembangunan Jembatan Penghubung Dusun II Dimulai",
      excerpt:
        "Pemerintah desa mengalokasikan dana desa untuk memperlancar akses ekonomi antar dusun.",
      date: "2024-04-02",
      category: "Infrastruktur",
      image:
        "https://images.unsplash.com/photo-1513813271701-726da11149e6?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 3,
      title: "Peluncuran Website Desa Digital",
      excerpt:
        "Portal resmi informasi warga resmi diluncurkan untuk mempermudah administrasi.",
      date: "2024-04-04",
      category: "Teknologi",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    },
  ],
  contacts: {
    address: "Jl. Raya Desa No. 12, Kec. Alam Indah, 40391",
    phone: "+62 22 87654321",
    email: "kontak@desa.id",
    mapUrl: "https://www.google.com/maps/embed?pb=...",
  },

  administrasi: [
    {
      id: "ktp",
      title: "Pembuatan KTP Baru",
      requirements: [
        "Fotokopi Kartu Keluarga (KK)",
        "Berusia minimal 17 tahun",
        "Surat Pengantar RT/RW",
      ],
      steps: [
        "Minta surat pengantar ke RT/RW",
        "Bawa dokumen ke Balai Desa",
        "Petugas melakukan verifikasi data",
        "Perekaman biometrik (foto/sidik jari)",
      ],
    },
    {
      id: "kk",
      title: "Pembaruan Kartu Keluarga",
      requirements: [
        "KK lama (asli)",
        "Fotokopi KTP Anggota Keluarga",
        "Surat Nikah/Akta Cerai (jika ada perubahan)",
      ],
      steps: [
        "Siapkan dokumen fisik yang dibutuhkan",
        "Laporkan ke bagian Administrasi Desa",
        "Data diproses di Kecamatan",
        "Pengambilan KK baru di Balai Desa",
      ],
    },
    {
      id: "skck",
      title: "Surat Pengantar SKCK",
      requirements: [
        "Fotokopi KTP & KK",
        "Pas foto 4x6 (2 lembar)",
        "Surat Pengantar RT/RW",
      ],
      steps: [
        "Datangi ketua RT/RW setempat",
        "Bawa berkas ke Kantor Desa bagian umum",
        "Tanda tangan Kepala Desa",
      ],
    },
  ],
};
