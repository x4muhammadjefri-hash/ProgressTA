<!-- Menampilkan daftar laporan yang dibuat oleh user -->
<template>
    <div class="min-h-screen bg-slate-50 py-10 px-4">
        <div class="max-w-2xl mx-auto">
            <h1 class="text-2xl font-bold mb-4">Laporan Saya</h1>

            <p v-if="loading">Memuat...</p>
            <p v-else-if="error" class="text-red-600">{{ error }}</p>
            <p v-else-if="laporan.length === 0">Belum ada laporan</p>

            <div v-else class="space-y-3">
                <div
                    v-for="item in laporan"
                    :key="item.id"
                    class="bg-white p-4 rounded shadow flex justify-between items-center gap-4"
                >
                    <!-- Bagian Kiri: Foto di depan + Detail Teks -->
                    <div class="flex items-center gap-4">
                        <img
                            v-if="item.foto_url"
                            :src="item.foto_url"
                            :alt="item.judul_barang"
                            class="w-16 h-16 object-cover rounded border shrink-0"
                        />
                        <div
                            v-else
                            class="w-16 h-16 bg-gray-100 rounded border flex items-center justify-center text-xs text-gray-400 text-center shrink-0"
                        >
                            No Foto
                        </div>

                        <div>
                            <p class="font-bold">{{ item.judul_barang }}</p>
                            <p class="text-sm text-gray-600">{{ item.tipe }} . {{ item.lokasi }} . {{ item.status }}</p>
                        </div>
                    </div>

                    <!-- Bagian Kanan: Tombol Aksi -->
                    <button
                        v-if="item.status === 'open'"
                        @click="claim(item.id)"
                        class="bg-green-600 text-white px-3 py-1 rounded text-sm shrink-0 hover:bg-green-700 transition"
                    >
                        Tandai sudah kembali
                    </button>

                    <span v-else class="text-green-600 text-sm shrink-0">✔️ Selesai</span>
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
