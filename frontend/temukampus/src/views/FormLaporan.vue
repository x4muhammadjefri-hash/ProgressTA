<!-- Menampilkan form input data barang hilang/ditemukan -->
<template>
    <div class="min-h-screen bg-slate-50 py-10 px-4">
        <div class="max-w-lg mx-auto bg-white p-6 rounded shadow">
        <h1 class="text-2xl font-bold mb-4">Buat Laporan Barang</h1>

        <form @submit.prevent="kirim" class="space-y-3">
            <input v-model="judul"
            placeholder="Judul barang(misal: dompet hitam)"
            class="w-full border p-2 rounded" 
            required/>

            <select v-model="tipe" class="w-full border p-2 rounded">
                <option value="hilang">Hilang</option>
                <option value="ditemukan">Ditemukan</option>
            </select>

            <input v-model="lokasi" placeholder="Lokasi (misal: Kantin)" class="w-full border p-2 rounded" required/>
            
            <input type="date" v-model="tanggal" class="w-full border p-2 rounded" required/>

            <textarea v-model="deskripsi" placeholder="Deskripsi / ciri-ciri" class="w-full border p-2 rounded" rows="3"></textarea>

            <!-- input foto -->
             <input type="file" accept="image/*" @change="pilihFoto" class="w-full" required/>

             <!-- preview foto -->
              <div v-if="preview">
                <p class="text-sm text-gray-600 mb-1">Preview Foto</p>
                <img :src="preview" class="w-48 rounded border" />
              </div>

                <button type="submit" class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                :disabled="loading">

                {{ loading ? 'mengirim...' : 'kirim laporan' }}
            </button>
        </form>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { kirimLaporan } from '../api'

const judul = ref('')
const tipe = ref('hilang')
const lokasi = ref('')
const tanggal = ref('')
const deskripsi = ref('')
const file = ref(null)
const preview = ref('')
const loading = ref(false)
const router = useRouter()

function pilihFoto(e) {
    const f = e.target.files[0]
    if (!f) return
    file.value = f
    // membuat url sementara dari file di memori 
    preview.value = URL.createObjectURL(f)
}

async function kirim() {
    loading.value = true
    try {
        const fd = new FormData()
        fd.append('judul_barang', judul.value)
        fd.append('tipe', tipe.value)
        fd.append('lokasi', lokasi.value)
        fd.append('tanggal', tanggal.value)
        fd.append('deskripsi', deskripsi.value)
        fd.append('foto', file.value)

        await kirimLaporan(fd)
        alert('Laporan berhasil dikirim')
        router.push('/laporan-saya')
    } catch (err) {
        alert(err.message)
    } finally {
        loading.value = false
    }
}
</script>