<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useData } from 'vitepress'

const props = defineProps<{ code: string }>()
const { isDark } = useData()
const svg = ref('')
const error = ref('')
const zoomed = ref(false)

// 全局串行队列，避免同页多张图并行调用 mermaid.initialize / render 产生竞态
const globalKey = '__rg_mermaid_queue__'
let uid = 0

function enqueue(task: () => Promise<void>) {
  const w = window as unknown as Record<string, Promise<void>>
  w[globalKey] = (w[globalKey] ?? Promise.resolve()).then(task, task)
  return w[globalKey]
}

async function renderDiagram() {
  if (typeof window === 'undefined') return
  const source = decodeURIComponent(props.code).trim()
  if (!source) return

  await enqueue(async () => {
    try {
      const { default: mermaid } = await import('mermaid')
      const dark = isDark.value
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: 'loose',
        fontFamily: "'Inter', 'PingFang SC', 'Microsoft YaHei', system-ui, sans-serif",
        flowchart: {
          htmlLabels: true,
          padding: 14,
          nodeSpacing: 28,
          rankSpacing: 36,
          useMaxWidth: true,
        },
        theme: 'base',
        themeVariables: dark
          ? {
              darkMode: true,
              fontSize: '15px',
              background: '#0a0a0a',
              primaryColor: '#0f2321',
              primaryTextColor: '#f4f4f5',
              primaryBorderColor: '#2dd4bf',
              secondaryColor: '#141414',
              secondaryTextColor: '#e4e4e7',
              secondaryBorderColor: '#3f3f46',
              tertiaryColor: '#18181b',
              tertiaryTextColor: '#e4e4e7',
              tertiaryBorderColor: '#27272a',
              lineColor: '#5eead4',
              textColor: '#e4e4e7',
              edgeLabelBackground: '#0a0a0a',
              clusterBkg: '#050505',
              clusterBorder: '#27272a',
              titleColor: '#f4f4f5',
              noteBkgColor: '#141414',
              noteTextColor: '#e4e4e7',
              noteBorderColor: '#2dd4bf',
              git0: '#2dd4bf',
              git1: '#fbbf24',
              git2: '#60a5fa',
              gitBranchLabel0: '#000000',
              gitBranchLabel1: '#000000',
              gitBranchLabel2: '#000000',
              commitLabelColor: '#e4e4e7',
              commitLabelBackground: '#141414',
            }
          : {
              darkMode: false,
              fontSize: '15px',
              background: '#ffffff',
              primaryColor: '#ecfdf5',
              primaryTextColor: '#134e4a',
              primaryBorderColor: '#0f766e',
              secondaryColor: '#f3f1ea',
              secondaryTextColor: '#1f2937',
              secondaryBorderColor: '#cbd5e1',
              tertiaryColor: '#f8fafc',
              tertiaryTextColor: '#1f2937',
              tertiaryBorderColor: '#cbd5e1',
              lineColor: '#0f766e',
              textColor: '#1f2937',
              edgeLabelBackground: '#ffffff',
              clusterBkg: '#fbfaf6',
              clusterBorder: '#d6d3c9',
              titleColor: '#134e4a',
              noteBkgColor: '#fef3c7',
              noteTextColor: '#78350f',
              noteBorderColor: '#d97706',
              git0: '#0f766e',
              git1: '#d97706',
              git2: '#2563eb',
              gitBranchLabel0: '#ffffff',
              gitBranchLabel1: '#ffffff',
              gitBranchLabel2: '#ffffff',
              commitLabelColor: '#1f2937',
              commitLabelBackground: '#f3f1ea',
            },
      })
      const id = `rg-mermaid-${Date.now()}-${++uid}`
      const { svg: out } = await mermaid.render(id, source)
      svg.value = out
      error.value = ''
    } catch (e) {
      error.value = String((e as Error)?.message ?? e)
    }
  })
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') zoomed.value = false
}

onMounted(() => {
  renderDiagram()
  window.addEventListener('keydown', onKeydown)
})
onBeforeUnmount(() => {
  if (typeof window !== 'undefined') window.removeEventListener('keydown', onKeydown)
})
watch([isDark, () => props.code], renderDiagram)
</script>

<template>
  <figure class="mermaid-box" :class="{ zoomed }">
    <button
      v-if="svg"
      type="button"
      class="mermaid-zoom-btn"
      :aria-label="zoomed ? '退出放大' : '放大查看示意图'"
      @click="zoomed = !zoomed"
    >
      {{ zoomed ? '关闭 ✕' : '放大查看' }}
    </button>
    <div v-if="svg" class="mermaid-svg" v-html="svg" />
    <pre v-else-if="error" class="mermaid-err">示意图渲染失败：{{ error }}</pre>
    <div v-else class="mermaid-loading">示意图加载中…</div>
  </figure>
</template>
