<!-- Menampilkan daftar laporan yang dibuat oleh user -->
<template>
    <div class="w-full min-h-screen bg-slate-50 py-8 sm:py-10 px-4 sm:px-6 lg:px-8">
        <div class="w-full max-w-2xl mx-auto">
            <h1 class="text-2xl sm:text-3xl font-bold mb-6 text center sm:text-left">Laporan Saya</h1>

            <p v-if="loading" class="text-center text-gray-500 py-12">Memuat...</p>
            <p v-else-if="error" class="text-red-600">{{ error }}</p>
            <p v-else-if="laporan.length === 0">Belum ada laporan</p>

            <div v-else class="space-y-4">
                <div
                    v-for="item in laporan"
                    :key="item.id"
                    class="bg-white p-4 sm:p-6 rounded-lg shadow flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                >
                    <!-- Bagian Kiri: Foto di depan + Detail Teks -->
                    <div class="flex items-center gap-4 w-full sm:w-auto">
                        <img
                            v-if="item.foto_url"
                            :src="item.foto_url"
                            :alt="item.judul_barang"
                            class="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded border shrink-0"
                        />
                        <div
                            v-else
                            class="w-16 h-16 sm:w-20 sm:h-20 bg-gray-100 rounded border flex items-center justify-center text-xs text-gray-400 text-center shrink-0"
                        >
                            No Foto
                        </div>

                        <div class="min-w-0">
                            <p class="font-bold text-gray-900">{{ item.judul_barang }}</p>
                            <p class="text-sm text-gray-600 capitalize">{{ item.tipe }} . {{ item.lokasi }} . {{ item.status }}</p>
                        </div>
                    </div>

                    <!-- Bagian Kanan: Tombol Aksi -->
                    <button
                        v-if="item.status === 'open'"
                        @click="claim(item.id)"
                        class="w-full bg-green-600 text-white px-4 py-2 rounded text-sm font-semibold shrink-0 hover:bg-green-700 transition"
                    >
                        Tandai sudah kembali
                    </button>

                    <span v-else class="text-green-600 font-bold text-sm bg-green-50 px-3 py-1 rounded-full shrink-0">✔️ Selesai</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
// Mengambil fungsi API dari anggota 2 untuk integrasi data
import { ambilLaporanSaya, tandaiClaimed } from '../api'

const laporan = ref([])
const loading = ref(true)
const error = ref('')

async function load() {
    try {
        laporan.value = await ambilLaporanSaya()
    } catch (e) {
        error.value = e.message
    } finally {
        loading.value = false
    }
}

async function claim(id) {
    if (!confirm('Tandai barang sudah kembali?')) return
    try {
        await tandaiClaimed(id)
        alert('Barang ditandai sudah kembali')
        load()
    } catch (e) {
        alert(e.message)
    }
}
onMounted(load)
</script>
