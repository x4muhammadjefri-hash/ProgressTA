import { Hono } from 'hono'
import { cors } from 'hono/cors'

type Bindings = {
  DB: D1Database
}

const app = new Hono<{ Bindings: Bindings }>()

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

// 2. Simpan laporan baru ke tabel 'items'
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

    const result = await c.env.DB
      .prepare(`
        INSERT INTO items
        (user_id, judul_barang, kategori, tipe, lokasi, tanggal, deskripsi)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `)
      .bind(user_id, judul_barang, kategori, tipe, lokasi, tanggal, deskripsi)
      .run()

    return c.json({
      message: 'Laporan berhasil disimpan',
      id: result.meta.last_row_id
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
