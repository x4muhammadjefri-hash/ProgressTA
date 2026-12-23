<script setup>
import { ref, computed, onMounted } from 'vue'
import { ambilSemuaBarang } from '../api'

const pencarian = ref('')
const filterStatus = ref('Semua')
const daftarBarang = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    daftarBarang.value = await ambilSemuaBarang()
  } catch (err) {
    console.error('Error load beranda:', err)
  } finally {
    loading.value = false
  }
})

const barangDitampilkan = computed(() => {
  return daftarBarang.value.filter((barang) => {
    const namaBarang = barang.judul_barang || ''
    const cocokNama = namaBarang
      .toLowerCase()
      .includes(pencarian.value.toLowerCase())

    const tipeBarang = (barang.tipe || '').toLowerCase()
    const cocokStatus =
      filterStatus.value === 'Semua' ||
      tipeBarang === filterStatus.value.toLowerCase()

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
    <section class="bg-blue-700 text-white py-12 sm:py-16 px-4  sm:px-6">
      <div class="w-full max-4x1 mx-auto text center">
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
    <main class="w-full max-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div class="flex flex-wrap justify-between items-center gap-4 mb-6">
        <h2 class="text-2xl font-bold text-gray-800">
          Daftar Barang
        </h2>

        <div class="flex gap-2">
          <button
            v-for="status in ['Semua', 'Hilang', 'Ditemukan']"
            :key="status"
            @click="filterStatus = status"
            class="px-4 py-2 rounded-lg text-sm font-semibold transition"
            :class="filterStatus === status
              ? 'bg-blue-700 text-white'
              : 'bg-white text-gray-600 border hover:bg-gray-50'"
          >
            {{ status }}
          </button>
        </div>
      </div>

      <p v-if="loading" class="text-center text-gray-500 py-12">
        Memuat daftar barang...
      </p>

      <!-- Kartu Barang -->
      <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 py-4 sm:gap-6">
        <div
          v-for="barang in barangDitampilkan"
          :key="barang.id"
          class="bg-white rounded-2xl shadow-sm border overflow-hidden hover:shadow-md transition"
        >
          <!-- Foto Barang dari R2 -->
          <div class="h-48 bg-blue-50 flex items-center justify-center overflow-hidden">
            <img
              v-if="barang.foto_url"
              :src="barang.foto_url"
              :alt="barang.judul_barang"
              @error="$event.target.style.display = 'none'"
              class="w-full h-full object-cover"
            />
            <span v-else class="text-5xl">📦</span>
          </div>

          <div class="p-5">
            <span
              class="text-xs font-bold px-3 py-1 rounded-full capitalize"
              :class="barang.tipe?.toLowerCase() === 'hilang'
                ? 'bg-red-100 text-red-700'
                : 'bg-green-100 text-green-700'"
            >
              {{ barang.tipe }}
            </span>

            <h3 class="text-lg font-bold text-gray-800 mt-3">
              {{ barang.judul_barang }}
            </h3>

            <p class="text-sm text-gray-500 mt-2">
              Kategori: {{ barang.kategori || 'Lainnya' }}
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
        v-if="!loading && barangDitampilkan.length === 0"
        class="text-center text-gray-500 py-12"
      >
        Barang tidak ditemukan.
      </p>
    </main>
  </div>
</template>
