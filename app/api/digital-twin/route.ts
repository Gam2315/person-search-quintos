import { NextRequest, NextResponse } from 'next/server'
import { Redis } from '@upstash/redis'
import sanityClient from '@sanity/client'

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL || '',
  token: process.env.UPSTASH_REDIS_REST_TOKEN || ''
})

const sanity = sanityClient({
  projectId: process.env.SANITY_PROJECT_ID || '',
  dataset: process.env.SANITY_DATASET || 'production',
  apiVersion: '2025-01-01',
  useCdn: false,
  token: process.env.SANITY_API_TOKEN
})

async function getCanonicalById(id: string) {
  // Generic fetch for any document by id — adjust GROQ as needed for your schemas
  const query = `*[_id == $id][0]`
  return sanity.fetch(query, { id })
}

export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get('id')

  if (!id) {
    return NextResponse.json({ error: 'id query parameter is required' }, { status: 400 })
  }

  try {
    const canonical = await getCanonicalById(id)
    const key = `digital-twin:${id}`
    const raw = await redis.get(key)
    let live: unknown = null
    if (raw) {
      try {
        live = typeof raw === 'string' ? JSON.parse(raw) : raw
      } catch {
        live = raw
      }
    }

    return NextResponse.json({ id, canonical, live })
  } catch (err) {
    console.error('digital-twin GET error', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json()
    const idFromQuery = request.nextUrl.searchParams.get('id')
    const id = idFromQuery || payload?.id

    if (!id) {
      return NextResponse.json({ error: 'id is required (query or body)' }, { status: 400 })
    }

    const key = `digital-twin:${id}`

    const existing = await redis.get(key)
    let existingObj: Record<string, unknown> = {}
    if (existing) {
      try {
        existingObj = typeof existing === 'string' ? JSON.parse(existing) : (existing as Record<string, unknown>)
      } catch {
        existingObj = existing as Record<string, unknown>
      }
    }

    // merge existing live state with incoming partial update
    const updates = { ...existingObj, ...(payload || {}) }
    // don't store the id as part of the live payload
    delete updates.id

    await redis.set(key, JSON.stringify(updates))

    return NextResponse.json({ success: true, id, live: updates })
  } catch (err) {
    console.error('digital-twin POST error', err)
    return NextResponse.json({ error: 'Invalid payload or server error' }, { status: 500 })
  }
}
