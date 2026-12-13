<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { withBase } from 'vitepress'

type ServerStatus =
  | { kind: 'loading' | 'offline' | 'unavailable' }
  | { kind: 'online'; players: number; capacity: number; latencyMs: number | null; motd: string }

const labels = {
  loading: '查询中',
  online: '在线',
  offline: '离线',
  unavailable: '暂时无法查询',
}

const status = ref<ServerStatus>({ kind: 'loading' })
const refreshing = ref(false)
const iconUrl = 'https://api.mcstatus.io/v2/icon/mcbreeze.space'
const iconFailed = ref(false)
const pingUrl = import.meta.env.VITE_BREEZE_PING_URL ||
  (import.meta.env.DEV ? withBase('/api/breeze-ping') : '')
let refreshTimer: number | undefined
let activeRequest: AbortController | undefined

async function queryLatency(signal: AbortSignal): Promise<number | null> {
  if (!pingUrl) return null

  try {
    const response = await fetch(pingUrl, { signal })
    if (!response.ok) return null
    const { latencyMs } = await response.json()
    return Number.isSafeInteger(latencyMs) && latencyMs >= 0 ? latencyMs : null
  } catch {
    return null
  }
}

async function refresh() {
  if (activeRequest) return
  const request = new AbortController()
  activeRequest = request
  refreshing.value = true
  const timeout = window.setTimeout(() => request.abort(), 8_000)

  try {
    const [response, latencyMs] = await Promise.all([
      fetch('https://api.mcstatus.io/v2/status/java/mcbreeze.space', {
        signal: request.signal,
        cache: 'no-store',
      }),
      queryLatency(request.signal),
    ])
    if (!response.ok) throw new Error('Server status request failed')

    const data = await response.json()
    if (activeRequest !== request) return
    if (data?.online === false) {
      status.value = { kind: 'offline' }
    } else if (
      data?.online === true &&
      Number.isSafeInteger(data.players?.online) &&
      Number.isSafeInteger(data.players?.max)
    ) {
      status.value = {
        kind: 'online',
        players: data.players.online,
        capacity: data.players.max,
        latencyMs,
        motd: typeof data.motd?.clean === 'string' ? data.motd.clean.trim() : '',
      }
    } else {
      status.value = { kind: 'unavailable' }
    }
  } catch {
    if (activeRequest === request) status.value = { kind: 'unavailable' }
  } finally {
    request.abort()
    window.clearTimeout(timeout)
    if (activeRequest === request) {
      activeRequest = undefined
      refreshing.value = false
    }
  }
}

onMounted(() => {
  void refresh()
  refreshTimer = window.setInterval(refresh, 60_000)
})

onUnmounted(() => {
  window.clearInterval(refreshTimer)
  const request = activeRequest
  activeRequest = undefined
  request?.abort()
})
</script>

<template>
  <section class="server-card" aria-label="Breeze 服务器状态">
    <img
      v-if="!iconFailed"
      :src="iconUrl"
      alt=""
      class="server-icon"
      width="48"
      height="48"
      @error="iconFailed = true"
    >
    <span v-else class="server-icon server-icon-fallback" aria-hidden="true">B</span>
    <div class="server-status">
      <div class="server-status-header">
        <strong>服务器状态</strong>
        <div class="server-status-actions">
          <span class="server-status-label" :data-status="status.kind" role="status">
            {{ labels[status.kind] }}
          </span>
          <button
            class="server-refresh"
            type="button"
            :disabled="refreshing"
            @click="refresh"
          >
            {{ refreshing ? '刷新中…' : '刷新' }}
          </button>
        </div>
      </div>
      <div v-if="status.kind === 'online'" class="server-players" role="status" aria-atomic="true">
        <span>当前玩家 <strong>{{ status.players }} / {{ status.capacity }}</strong></span>
        <span title="从探测节点到 Breeze 的 Minecraft Ping 往返时间">
          探测延迟
          <strong>{{ status.latencyMs === null ? '未测得' : `${status.latencyMs} ms` }}</strong>
        </span>
      </div>
    </div>
    <div v-if="status.kind === 'online' && status.motd" class="server-motd" aria-label="服务器公告">
      {{ status.motd }}
    </div>
  </section>
</template>

<style scoped>
.server-card {
  box-sizing: border-box;
  display: grid;
  grid-template-columns: 3rem minmax(0, 1fr);
  align-items: center;
  gap: 0.75rem;
  width: min(100%, 26rem);
  min-height: 6.5rem;
  padding: 1rem 1.25rem;
  border: 1px solid var(--vp-c-brand-soft);
  border-radius: 1rem;
  background: linear-gradient(110deg, var(--vp-c-brand-soft), transparent);
}

.server-icon {
  width: 3rem;
  height: 3rem;
  border-radius: 0.6rem;
}

.server-icon-fallback {
  display: grid;
  place-items: center;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 700;
}

.server-status-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.server-status-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}

.server-refresh {
  min-width: 4.5rem;
  min-height: 2rem;
  padding: 0 0.5rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 0.5rem;
  background: var(--vp-c-bg);
  color: var(--vp-c-brand-1);
  font-size: 0.825rem;
}

.server-refresh:hover:not(:disabled) {
  border-color: var(--vp-c-brand-1);
}

.server-refresh:disabled {
  cursor: wait;
  color: var(--vp-c-text-2);
}

.server-status-label {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.15rem 0.65rem;
  border-radius: 1rem;
  background: var(--vp-c-default-soft);
  color: var(--vp-c-text-2);
  font-size: 0.825rem;
}

.server-status-label::before {
  width: 0.45rem;
  height: 0.45rem;
  border-radius: 50%;
  background: currentColor;
  content: '';
}

.server-status-label[data-status='online'] {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.server-status-label[data-status='offline'] {
  background: var(--vp-c-danger-soft);
  color: var(--vp-c-danger-1);
}

.server-players {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.9rem;
  margin-top: 0.5rem;
  color: var(--vp-c-text-2);
  font-size: 0.875rem;
  font-variant-numeric: tabular-nums;
}

.server-motd {
  grid-column: 1 / -1;
  padding-top: 0.6rem;
  border-top: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
  font-size: 0.875rem;
  line-height: 1.5;
  overflow-wrap: anywhere;
  white-space: pre-line;
}
</style>
