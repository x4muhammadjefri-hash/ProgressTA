<!-- Menampilkan form input data barang hilang/ditemukan -->
<template>
  <div class="w-full min-h-screen bg-slate-50 py-8 sm:py-10 px-4 sm:px-6 lg:px-8">
    <div class="w-full max-w-2xl mx-auto bg-white p-6 sm:p-8 rounded-lg shadow">
      <h1 class="text-2xl sm:text-3xl font-bold mb-6 text-center sm:text-left">Buat Laporan Barang</h1>

      <form @submit.prevent="kirim" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Judul Barang</label>
        
        <input 
          v-model="judul" 
          placeholder="Judul barang (misal: dompet hitam)" 
          class="w-full border p-3 rounded" 
          required 
        />
        </div>

        <div>
        
        <label class="block text-sm font-medium text-gray-700 mb-1">Tipe</label>
        <select v-model="tipe" class="w-full border p-2 rounded">
          <option value="hilang">Hilang</option>
          <option value="ditemukan">Ditemukan</option>
        </select>
       </div> 

       <div>

        <label class="block text-sm font-medium text-gray-700 mb-1">Lokasi</label>
        <input 
          v-model="lokasi" 
          placeholder="Lokasi (misal: Kantin)" 
          class="w-full border p-3 rounded" 
          required 
        />
       </div>
       
       <div>

        <label class="block text-sm font-medium text-gray-700 mb-1">Tanggal</label>
        <input 
          type="date" 
          v-model="tanggal" 
          class="w-full border p-3 rounded" 
          required 
        />
       </div> 

       <div>

        <label class="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
        <textarea 
          v-model="deskripsi" 
          placeholder="Deskripsi / ciri-ciri" 
          class="w-full border p-3 rounded" 
          rows="3"
        ></textarea>
       </div> 

        <!-- INPUT FOTO CUSTOM -->
        <div class="mt-2">
          <!-- Muncul kalau BELUM ada foto -->
          <div v-if="!preview">
            <input 
              type="file" 
              accept="image/*" 
              @change="pilihFoto" 
              id="file-upload" 
              class="hidden" 
              required 
            />
            <label 
              for="file-upload" 
              class="cursor-pointer inline-block bg-gray-100 text-gray-700 border border-gray-300 px-4 py-2 rounded text-sm font-medium hover:bg-gray-200 transition"
            >
              + Pilih Foto
            </label>
            <span class="text-sm text-gray-400 ml-2">Belum ada file dipilih</span>
          </div>

          <!-- Muncul kalau SUDAH ada foto -->
          <div v-else>
            <p class="text-sm font-medium text-gray-700 mb-2">Preview Foto:</p>
            <img :src="preview" class="w-48 rounded border shadow-sm" />
            <button 
              type="button" 
              @click="hapusFoto" 
              class="block mt-2 text-sm text-red-500 hover:text-red-700 font-medium"
            >
              Ganti Foto
            </button>
          </div>
        </div>

        <button 
          type="submit" 
          class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full font-bold" 
          :disabled="loading"
        >
          {{ loading ? 'Mengirim...' : 'Kirim Laporan' }}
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
  preview.value = URL.createObjectURL(f)
}

function hapusFoto() {
  file.value = null
  preview.value = ''
  document.getElementById('file-upload').value = ''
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