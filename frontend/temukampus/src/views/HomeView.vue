<script setup>
import { ref, computed } from 'vue'

const pencarian = ref('')
const filterStatus = ref('Semua')

const daftarBarang = ref([
  {
    id: 1,
    nama: 'Dompet Hitam',
    kategori: 'Aksesoris',
    lokasi: 'Gedung A',
    tanggal: '2 Desember 2026',
    status: 'Hilang',
    emoji: '👛',
  },
  {
    id: 2,
    nama: 'Botol Minum',
    kategori: 'Perlengkapan',
    lokasi: 'Perpustakaan',
    tanggal: '1 Desember 2026',
    status: 'Ditemukan',
    emoji: '🧴',
  },
  {
    id: 3,
    nama: 'Buku Catatan',
    kategori: 'Buku',
    lokasi: 'Ruang Kelas B',
    tanggal: '30 November 2026',
    status: 'Hilang',
    emoji: '📒',
  },
])

const barangDitampilkan = computed(() => {
  return daftarBarang.value.filter((barang) => {
    const cocokNama = barang.nama
      .toLowerCase()
      .includes(pencarian.value.toLowerCase())

    const cocokStatus =
      filterStatus.value === 'Semua' ||
      barang.status === filterStatus.value

    return cocokNama && cocokStatus
  })
})
</script>

<!-- Halaman utama (Beranda) -->
<template>
  <div class="min-h-screen bg-slate-50">
    <!-- Navbar -->
    <nav class="bg-white border-b px-6 py-4">
      <div class="max-w-6xl mx-auto flex justify-between items-center">
        <h1 class="text-xl font-bold text-blue-700">
          🔎 TemuKampus
        </h1>

        <span class="text-sm text-gray-500">
          Pelaporan Barang Kampus
        </span>
      </div>
    </nav>

    <!-- Hero -->
    <section class="bg-blue-700 text-white py-16 px-6">
      <div class="max-w-4xl mx-auto text-center">
        <h2 class="text-3xl md:text-4xl font-bold mb-4">
          Kehilangan atau Menemukan Barang?
        </h2>

        <p class="text-blue-100 mb-8">
          Temukan kembali barangmu melalui sistem pelaporan barang kampus.
        </p>

        <div class="max-w-xl mx-auto">
          <input
            v-model="pencarian"
            type="text"
            placeholder="Cari nama barang..."
            class="w-full rounded-xl px-5 py-4 text-gray-800 bg-white outline-none focus:ring-4 focus:ring-blue-300"
          />
        </div>
      </div>
    </section>

    <!-- Daftar Barang -->
    <main class="max-w-6xl mx-auto px-6 py-10">
      <div class="flex flex-wrap justify-between items-center gap-4 mb-6">
        <h2 class="text-2xl font-bold text-gray-800">
          Daftar Barang
        </h2>

        <div class="flex gap-2">
          <button
            v-for="status in ['Semua', 'Hilang', 'Ditemukan']"
            :key="status"
            @click="filterStatus = status"
            class="px-4 py-2 rounded-lg text-sm font-semibold"
            :class="filterStatus === status
              ? 'bg-blue-700 text-white'
              : 'bg-white text-gray-600 border'"
          >
            {{ status }}
          </button>
        </div>
      </div>

      <!-- Kartu Barang -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="barang in barangDitampilkan"
          :key="barang.id"
          class="bg-white rounded-2xl shadow-sm border overflow-hidden hover:shadow-md transition"
        >
          <div class="h-40 bg-blue-50 flex items-center justify-center">
            <span class="text-7xl">{{ barang.emoji }}</span>
          </div>

          <div class="p-5">
            <span
              class="text-xs font-bold px-3 py-1 rounded-full"
              :class="barang.status === 'Hilang'
                ? 'bg-red-100 text-red-700'
                : 'bg-green-100 text-green-700'"
            >
              {{ barang.status }}
            </span>

            <h3 class="text-lg font-bold text-gray-800 mt-3">
              {{ barang.nama }}
            </h3>

            <p class="text-sm text-gray-500 mt-2">
              Kategori: {{ barang.kategori }}
            </p>

            <p class="text-sm text-gray-500">
              Lokasi: {{ barang.lokasi }}
            </p>

            <p class="text-sm text-gray-400 mt-3">
              {{ barang.tanggal }}
            </p>
          </div>
        </div>
      </div>

      <p
        v-if="barangDitampilkan.length === 0"
        class="text-center text-gray-500 py-12"
      >
        Barang tidak ditemukan.
      </p>
    </main>
  </div>
</template>

