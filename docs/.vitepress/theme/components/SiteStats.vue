<script setup lang="ts">
import { computed, onMounted, watch } from 'vue'
import { useData, useRoute } from 'vitepress'
import { trackPageView, useSiteStats } from '../stats'

const route = useRoute()
const { frontmatter, page } = useData()
const stats = useSiteStats()

const isHome = computed(() => frontmatter.value.layout === 'home')
const isRedirectPage = computed(() => typeof page.value.params?.number === 'string')
const visible = computed(() => isHome.value && (stats.status === 'ready' || stats.status === 'local'))

const formatter = new Intl.NumberFormat('zh-CN')
const fmt = (value: number | null) => (value === null ? '—' : formatter.format(value))

function sync() {
  void trackPageView(route.path, isRedirectPage.value)
}

onMounted(sync)
watch(() => [route.path, isRedirectPage.value], sync)
</script>

<template>
  <div v-if="visible" class="site-stats site-stats--home" aria-label="全站访问统计">
    <span class="stat-item">
      <svg class="stat-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
        <circle cx="12" cy="12" r="2.8" fill="none" stroke="currentColor" stroke-width="1.8" />
      </svg>
      总访问量 <strong>{{ fmt(stats.sitePv) }}</strong>
    </span>

    <span class="stat-sep" aria-hidden="true">·</span>

    <span class="stat-item">
      <svg class="stat-icon" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="9.5" cy="8.5" r="3.2" fill="none" stroke="currentColor" stroke-width="1.8" />
        <path d="M3.5 19c.6-3.2 3-5 6-5s5.4 1.8 6 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
        <path d="M16 11.2a2.6 2.6 0 1 0 0-5.2M17.2 14.3c1.8.6 3 2 3.3 4.7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
      </svg>
      总访客数 <strong>{{ fmt(stats.siteUv) }}</strong>
    </span>

    <span v-if="stats.status === 'local'" class="stat-note">（本地预览不计入）</span>
  </div>
</template>
