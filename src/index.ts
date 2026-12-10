import { Hono } from 'hono'
import { cors } from 'hono/cors'

type Bindings = {
  DB: D1Database
  BUCKET: R2Bucket // [TAMBAHAN 1] Binding untuk Cloudflare R2
}

const app = new Hono<{ Bindings: Bindings }>()

// [TAMBAHAN 2] Public Development URL R2 milikmu
const R2_PUBLIC_URL = 'https://pub-4da5bb893af24e25b5110cbf4d1a1c2c.r2.dev'

// Wajib di paling atas agar frontend diizinkan mengakses backend
app.use('/*', cors())

app.get('/', (c) => {
  return c.json({ message: 'Lost and Found API is running!' })
})

// 1. Ambil semua laporan dari tabel 'items'
app.get('/api/items', async (c) => {
  const { results } = await c.env.DB
    .prepare('SELECT * FROM items ORDER BY id DESC')
    .all()
  return c.json(results)
})

app.get('/api/items/me', async (c) => {
  const { results } = await c.env.DB
    .prepare('SELECT * FROM items ORDER BY id DESC')
    .all()
  return c.json(results)
})

// 2. Simpan laporan baru + Upload foto ke Cloudflare R2
app.post('/api/items', async (c) => {
  try {
    const formData = await c.req.formData()

    const judul_barang = String(formData.get('judul_barang') || formData.get('title') || formData.get('nama_barang') || 'Laporan Barang')
    const kategori = String(formData.get('kategori') || formData.get('category') || 'Lainnya')
    const tipe = String(formData.get('tipe') || formData.get('type') || formData.get('status') || 'hilang').toLowerCase()
    const lokasi = String(formData.get('lokasi') || formData.get('location') || '-')
    const tanggal = String(formData.get('tanggal') || formData.get('date') || new Date().toISOString().split('T')[0])
    const deskripsi = String(formData.get('deskripsi') || formData.get('description') || '')
    const user_id = Number(formData.get('user_id') || 1)

    // [TAMBAHAN 3] Ambil file foto dari FormData & upload ke bucket R2
    const file = formData.get('foto') || formData.get('image') || formData.get('file')
    let foto_url: string | null = null

    if (file && file instanceof File && file.size > 0) {
      const cleanName = file.name.replace(/[^a-zA-Z0-9.-]/g, '-')
      const fileName = `${Date.now()}-${cleanName}`

      await c.env.BUCKET.put(fileName, await file.arrayBuffer(), {
        httpMetadata: {
          contentType: file.type || 'image/jpeg'
        }
      })

      foto_url = `${R2_PUBLIC_URL}/${fileName}`
    }

    // [TAMBAHAN 4] Simpan link foto_url ke kolom database D1
    const result = await c.env.DB
      .prepare(`
        INSERT INTO items
        (user_id, judul_barang, kategori, tipe, lokasi, tanggal, deskripsi, foto_url)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `)
      .bind(user_id, judul_barang, kategori, tipe, lokasi, tanggal, deskripsi, foto_url)
      .run()

    return c.json({
      message: 'Laporan dan foto berhasil disimpan',
      id: result.meta.last_row_id,
      foto_url
    }, 201)

  } catch (error) {
    console.error('Error POST /api/items:', error)
    return c.json({
      message: 'Gagal menyimpan laporan',
      error: String(error)
    }, 500)
  }
})

// 3. Tandai barang sudah diklaim
app.patch('/api/items/:id/claim', async (c) => {
  const id = c.req.param('id')
  await c.env.DB
    .prepare("UPDATE items SET tipe = 'ditemukan' WHERE id = ?")
    .bind(id)
    .run()
  return c.json({ message: 'Status updated' })
})

export default app
