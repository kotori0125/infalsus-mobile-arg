import { API_BASE } from '../config'

// The server identifies the player from their authenticated session and reads
// game records from its database. No score or player ID is accepted here.
async function readStatus(path, signal) {
  const response = await fetch(`${API_BASE}${path}`, {
    method: 'GET', credentials: 'include', cache: 'no-store', signal,
    headers: { Accept: 'application/json' },
  })
  if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) {
    throw Object.assign(new Error('Status unavailable'), { status: response.status })
  }
  const data = await response.json()
  if (typeof data.record_received !== 'boolean') throw new Error('Invalid status response')
  const revealAt = Number(data.reveal_at)
  let downloadUrl = null
  if (data.ok && data.ready === true && typeof data.download_url === 'string') {
    try {
      const url = new URL(data.download_url)
      if (url.protocol === 'https:') downloadUrl = url.href
    } catch { /* Keep malformed links hidden. */ }
  }
  return {
    record_received: data.record_received,
    ok: data.ok,
    ready: data.ok && data.ready === true,
    reveal_at: data.record_received && Number.isFinite(revealAt) && revealAt > 0 ? revealAt : null,
    download_url: downloadUrl,
    outcome: data.outcome === 'lost' ? 'lost' : null,
    failed_attempts: Number.isSafeInteger(data.failed_attempts) && data.failed_attempts >= 0 ? data.failed_attempts : 0,
    clue: data.ok === true && data.ready === true && typeof data.clue === 'string' ? data.clue.slice(0, 4000) : null,
  }
}

export const checkP1 = signal => readStatus('/api/p1/status', signal)
export const checkP2 = signal => readStatus('/api/p2/status', signal)
export const checkP3 = signal => readStatus('/api/p3/status', signal)
export const checkP3Status = checkP3
export const checkStageStatus = (stage, signal) => {
  if (!['p1', 'p2', 'p3'].includes(stage)) throw new Error('Invalid stage')
  return readStatus(`/api/${stage}/status`, signal)
}

// Existing fragment-combination tool; unrelated to game-record verification.
const B32 = 'ABCDEFGHJKMNPQRSTVWXYZ23456789'
function bytesOf(str) { return Array.from(new TextEncoder().encode(String(str))) }
function b32Encode(bytes) {
  let bits = ''
  for (const b of bytes) bits += b.toString(2).padStart(8, '0')
  let out = ''
  for (let i = 0; i + 5 <= bits.length; i += 5) out += B32[parseInt(bits.slice(i, i + 5), 2)]
  return out
}
function interleave(bytes) {
  const out = []
  let i = 0, j = bytes.length - 1
  while (i <= j && out.length < bytes.length) {
    out.push(bytes[i])
    if (i !== j) out.push(bytes[j])
    i++; j--
  }
  return out
}
export function mergeAB(a, b) {
  const ab = bytesOf(a), bb = bytesOf(b)
  const xored = []
  for (let i = 0; i < Math.min(ab.length, bb.length); i++) xored.push(ab[i] ^ bb[i])
  return b32Encode(interleave(xored)).slice(0, 12)
}
export function validateC(c) {
  return typeof c === 'string' && c.length >= 10 && c.length <= 12
    && [...c].every(ch => B32.includes(ch.toUpperCase()))
}
