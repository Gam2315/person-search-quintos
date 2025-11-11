"use client"

import React, { useEffect, useState } from 'react'

type TwinResponse = {
  id: string
  canonical: unknown
  live: unknown
}

export default function DigitalTwin({ id: initialId }: { id?: string }) {
  const [id, setId] = useState<string | undefined>(initialId)
  const [canonical, setCanonical] = useState<unknown>(null)
  const [live, setLive] = useState<unknown>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    setError(null)
    fetch(`/api/digital-twin?id=${encodeURIComponent(id)}`)
      .then(async (res) => {
        if (!res.ok) throw new Error(await res.text())
        return res.json()
      })
      .then((data: TwinResponse) => {
        setCanonical(data.canonical)
        setLive(data.live)
      })
      .catch((err) => setError(String(err)))
      .finally(() => setLoading(false))
  }, [id])

  async function patchLive(changes: Record<string, unknown>) {
    if (!id) return
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`/api/digital-twin?id=${encodeURIComponent(id)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(changes)
      })
      if (!res.ok) throw new Error(await res.text())
      const data = await res.json() as TwinResponse
      setLive(data.live)
    } catch (err) {
      setError(String(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input
          value={id ?? ''}
          onChange={(e) => setId(e.target.value)}
          placeholder="Enter document id"
          className="border p-2 rounded"
        />
        <button
          className="px-3 py-2 bg-slate-800 text-white rounded"
          onClick={() => id && patchLive({ lastPing: new Date().toISOString() })}
        >
          Ping Twin
        </button>
        <button
          className="px-3 py-2 bg-indigo-600 text-white rounded"
          onClick={() => {
            // toggle a simple status flag
            const currentStatus = (live as Record<string, unknown>)?.status
            const next = currentStatus === 'online' ? 'offline' : 'online'
            patchLive({ status: next, statusChangedAt: new Date().toISOString() })
          }}
        >
          Toggle Status
        </button>
      </div>

      {loading && <div>Loading...</div>}
      {error && <div className="text-red-600">{error}</div>}

      <div className="grid grid-cols-2 gap-4">
        <section className="border p-3 rounded">
          <h3 className="font-semibold">Canonical (Sanity)</h3>
          <pre className="text-xs max-h-72 overflow-auto">{JSON.stringify(canonical, null, 2)}</pre>
        </section>

        <section className="border p-3 rounded">
          <h3 className="font-semibold">Live (Upstash Redis)</h3>
          <pre className="text-xs max-h-72 overflow-auto">{JSON.stringify(live, null, 2)}</pre>
        </section>
      </div>
    </div>
  )
}
