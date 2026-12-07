import { Hono } from 'hono'

type Bindings = {
  DB: D1Database
}

const app = new Hono<{ Bindings: Bindings }>()

// Home
app.get('/', (c) => {
  return c.json({
    message: 'Lost and Found API is running!'
  })
})

// Get all reports
app.get('/api/reports', async (c) => {
  const { results } = await c.env.DB
    .prepare('SELECT * FROM reports ORDER BY created_at DESC')
    .all()

  return c.json(results)
})

// Get report by ID
app.get('/api/reports/:id', async (c) => {
  const id = c.req.param('id')

  const report = await c.env.DB
    .prepare('SELECT * FROM reports WHERE id = ?')
    .bind(id)
    .first()

  if (!report) {
    return c.json({ message: 'Report not found' }, 404)
  }

  return c.json(report)
})

export default app

// Create new report
app.post('/api/reports', async (c) => {
  try {
    const body = await c.req.json()

    const {
      user_id,
      category_id,
      type,
      title,
      description,
      location,
      date,
      image_url
    } = body

    // Validate required fields
    if (!user_id || !type || !title || !location) {
      return c.json({
        message: 'user_id, type, title, and location are required'
      }, 400)
    }

    if (type !== 'lost' && type !== 'found') {
      return c.json({
        message: "Type must be 'lost' or 'found'"
      }, 400)
    }

    // Insert report into database
    const result = await c.env.DB
      .prepare(`
        INSERT INTO reports
        (user_id, category_id, type, title, description, location, date, image_url)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `)
      .bind(
        user_id,
        category_id || null,
        type,
        title,
        description || null,
        location,
        date || null,
        image_url || null
      )
      .run()

    return c.json({
      message: 'Report created successfully',
      report_id: result.meta.last_row_id
    }, 201)

  } catch (error) {
    return c.json({
      message: 'Failed to create report',
      error: String(error)
    }, 500)
  }
})