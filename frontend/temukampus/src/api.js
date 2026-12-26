// Menghubungkan frontend dengan backend cloudflare workers anggota 2
const BASE_URL = import.meta.env.VITE_API_URL || 'https://backend-lost-found.x-4-muhammadjefri.workers.dev'

export async function ambilSemuaBarang() {
    const res = await fetch(`${BASE_URL}/api/items`)
    if (!res.ok) throw new Error('Gagal mengambil daftar barang')
    return res.json()
}

export async function kirimLaporan(formData) {
    const res = await fetch(`${BASE_URL}/api/items`, {
        method: 'POST',
        body: formData,
    })

    if (!res.ok) throw new Error('Gagal mengirim laporan')
    return res.json()
}

export async function ambilLaporanSaya() {
    const res = await fetch(`${BASE_URL}/api/items/me`)
    if (!res.ok) throw new Error('Gagal mengambil laporan saya')
    return res.json()
}

export async function tandaiClaimed(id) {
    const res = await fetch(`${BASE_URL}/api/items/${id}/claim`, {
        method: 'PATCH',
    })
    if (!res.ok) throw new Error('Gagal mengupdate status')
    return res.json()
}
