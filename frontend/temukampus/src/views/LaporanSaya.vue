
<template>
  <div class="min-h-screen bg-slate-50 py-10 px-4">
    <div class="max-w-4xl mx-auto">

      <div class="mb-8">
        <h1 class="text-3xl font-bold text-slate-800">
          Laporan Saya
        </h1>
        <p class="text-slate-500 mt-2">
          Daftar barang yang telah kamu laporkan.
        </p>
      </div>

      <div v-if="laporan.length === 0"
        class="bg-white rounded-xl p-8 text-center shadow-sm">
        <p class="text-slate-500">Belum ada laporan.</p>
      </div>

      <div v-else class="space-y-4">
        <div
          v-for="item in laporan"
          :key="item.id"
          class="bg-white rounded-xl shadow-sm border border-slate-100 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >
          <div>
            <h2 class="font-bold text-lg text-slate-800">
              {{ item.judul_barang }}
            </h2>

            <p class="text-sm text-slate-500 mt-1">
              {{ item.tipe }} · {{ item.lokasi }}
            </p>

            <span
              class="inline-block mt-3 text-xs px-3 py-1 rounded-full"
              :class="item.status === 'open'
                ? 'bg-amber-100 text-amber-700'
                : 'bg-green-100 text-green-700'"
            >
              {{ item.status === 'open' ? 'Dalam proses' : 'Selesai' }}
            </span>
          </div>

          <button
            v-if="item.status === 'open'"
            @click="claim(item.id)"
            class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm"
          >
            Tandai sudah kembali
          </button>

          <span v-else class="text-green-600 font-medium text-sm">
            ✔ Selesai
          </span>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// Data contoh sementara, tanpa koneksi backend
const laporan = ref([
  {
    id: 1,
    judul_barang: 'Dompet Hitam',
    tipe: 'Hilang',
    lokasi: 'Gedung A',
    status: 'open'
  },
  {
    id: 2,
    judul_barang: 'Botol Minum',
    tipe: 'Ditemukan',
    lokasi: 'Perpustakaan',
    status: 'open'
  },
  {
    id: 3,
    judul_barang: 'Buku Catatan',
    tipe: 'Hilang',
    lokasi: 'Ruang Kelas B',
    status: 'done'
  }
])

function claim(id) {
  const setuju = confirm('Tandai barang sudah kembali?')

  if (!setuju) return

  const item = laporan.value.find(item => item.id === id)

  if (item) {
    item.status = 'done'
  }
}
</script>
