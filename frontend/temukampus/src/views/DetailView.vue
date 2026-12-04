
<script setup>
import { useRoute, RouterLink } from 'vue-router'
import { computed } from 'vue'

const route = useRoute()

const daftarBarang = [
  {
    id: 1,
    nama: 'Dompet Hitam',
    kategori: 'Aksesoris',
    lokasi: 'Gedung A',
    tanggal: '2 Desember 2026',
    status: 'Hilang',
    emoji: '👛',
    deskripsi: 'Dompet berwarna hitam yang dilaporkan hilang di area kampus.',
  },
  {
    id: 2,
    nama: 'Botol Minum',
    kategori: 'Perlengkapan',
    lokasi: 'Perpustakaan',
    tanggal: '1 Desember 2026',
    status: 'Ditemukan',
    emoji: '🧴',
    deskripsi: 'Botol minum yang ditemukan di area perpustakaan.',
  },
  {
    id: 3,
    nama: 'Buku Catatan',
    kategori: 'Buku',
    lokasi: 'Ruang Kelas B',
    tanggal: '30 November 2026',
    status: 'Hilang',
    emoji: '📒',
    deskripsi: 'Buku catatan yang dilaporkan hilang di ruang kelas.',
  },
]

const barang = computed(() =>
  daftarBarang.find((item) => item.id === Number(route.params.id))
)
</script>

<template>
  <main class="min-h-screen bg-slate-50 p-6">
    <div class="max-w-3xl mx-auto">
      <RouterLink
        to="/"
        class="text-blue-700 font-semibold hover:underline"
      >
        ← Kembali ke Daftar Barang
      </RouterLink>

      <div v-if="barang" class="bg-white rounded-2xl shadow-sm border mt-6 overflow-hidden">
        <div class="h-64 bg-blue-50 flex items-center justify-center">
          <span class="text-9xl">{{ barang.emoji }}</span>
        </div>

        <div class="p-8">
          <span
            class="text-sm font-bold px-3 py-1 rounded-full"
            :class="barang.status === 'Hilang'
              ? 'bg-red-100 text-red-700'
              : 'bg-green-100 text-green-700'"
          >
            {{ barang.status }}
          </span>

          <h1 class="text-3xl font-bold text-gray-800 mt-4">
            {{ barang.nama }}
          </h1>

          <p class="text-gray-600 mt-4">
            {{ barang.deskripsi }}
          </p>

          <div class="border-t mt-6 pt-6 space-y-3 text-gray-600">
            <p>Kategori: {{ barang.kategori }}</p>
            <p>Lokasi: {{ barang.lokasi }}</p>
            <p>Tanggal: {{ barang.tanggal }}</p>
          </div>
        </div>
      </div>

      <div v-else class="bg-white rounded-xl p-8 mt-6 text-center">
        Barang tidak ditemukan.
      </div>
    </div>
  </main>
</template>
