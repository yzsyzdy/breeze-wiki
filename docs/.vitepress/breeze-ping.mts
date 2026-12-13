import { status } from 'minecraft-server-util'

const address = 'mcbreeze.space'
const defaultPort = 25565
const timeout = 2_000
let cachedProbe: Promise<number | null> | undefined
let expiresAt = 0

async function probe() {
  try {
    return (await status(address, defaultPort, { enableSRV: true, timeout })).roundTripLatency
  } catch {
    // The public status API can resolve SRV records when the local DNS resolver cannot.
  }

  try {
    const response = await fetch(`https://api.mcstatus.io/v2/status/java/${address}`, {
      signal: AbortSignal.timeout(3_000),
    })
    if (!response.ok) return null

    const { srv_record: target } = await response.json()
    if (typeof target?.host !== 'string' || !Number.isInteger(target?.port)) return null

    const result = await status(target.host, target.port, { enableSRV: false, timeout })
    return result.roundTripLatency
  } catch {
    return null
  }
}

export function getBreezePing() {
  if (!cachedProbe || Date.now() >= expiresAt) {
    expiresAt = Date.now() + 30_000
    cachedProbe = probe()
  }
  return cachedProbe
}
