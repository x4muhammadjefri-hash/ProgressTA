
<template>
  <div class="w-full min-h-screen bg-slate-50 font-sans">

    <!-- Navbar Navigasi -->
     <nav class="bg-white shadow-md sticky top-0 z-50">
      <div class="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class ="flex flex-col sm:flex-row justify-between items-center py-3 sm:py-4 gap-3 sm:gap-0">
        <RouterLink to="/" class="text-xl sm:text-2xl font-extrabold text-blue-700 flex items-center gap-2">
          🔎 TemuKampus
        </RouterLink>

        <!-- Tombol menu -->
         <div class="flex flex-warp justify-center sm:justify-end gap-4 sm:gap-6 text-sm sm:text-base font-medium">
          <RouterLink to="/" class="text-gray-600 hover:text-blue-600 transition-colors font-medium">Beranda</RouterLink>
          <RouterLink to="/form" class="text-gray-600 hover:text-blue-600 transitons-colors font-medium">Laporan</RouterLink>
          <RouterLink to="/laporan-saya" class="text-gray-600 hover:text-blue-600 transition-colors font-medium">Laporan Saya</RouterLink>
         </div>
        </div>
      </div>
     </nav>

     <!-- Tempat halaman dimuat -->
      <main class="w-full">
        <RouterView />
      </main>
  </div>
</template>

<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>