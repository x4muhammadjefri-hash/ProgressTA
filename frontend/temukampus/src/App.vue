
<template>
  <div class="min-h-screen bg-slate-50 font-sans">

    <!-- Navbar Navigasi -->
     <nav class="bg-white shadow-md sticky top-0 z-50">
      <div class="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <RouterLink to="/" class="text-xl font-bold text-blue-700 flex items-center gap-2">
          🔎 TemuKampus
        </RouterLink>

        <!-- Tombol menu -->
         <div class="flex gap-4">
          <RouterLink to="/" class="text-gray-600 hover:text-blue-600 font-medium">Beranda</RouterLink>
          <RouterLink to="/form" class="text-gray-600 hover:text-blue-600 font-medium">Laporan</RouterLink>
          <RouterLink to="/laporan-saya" class="text-gray-600 hover:text-blue-600 font-medium">Laporan Saya</RouterLink>
         </div>
      </div>
     </nav>

     <!-- Tempat halaman dimuat -->
      <main>
        <RouterView />
      </main>
  </div>
</template>

<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>