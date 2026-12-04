<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { useRoute } from 'vitepress'

const props = defineProps<{
  idx: number
  defaultChecked?: boolean
}>()

// 所有页面的自查清单勾选状态统一保存在浏览器 localStorage
const STORAGE_KEY = 'research-guide-checks'
const store = reactive<Record<string, boolean>>({})
let initialized = false

function ensureLoaded() {
  if (initialized || typeof window === 'undefined') return
  initialized = true
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
    if (raw && typeof raw === 'object') Object.assign(store, raw)
  } catch {}
  watch(
    () => ({ ...store }),
    val => {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(val)) } catch {}
    },
    { deep: true },
  )
}

const route = useRoute()
const mounted = ref(false)
onMounted(() => {
  ensureLoaded()
  mounted.value = true
})

const itemKey = computed(() => `${route.path}#${props.idx}`)
const checked = computed(() => {
  if (!mounted.value) return !!props.defaultChecked
  return itemKey.value in store ? !!store[itemKey.value] : !!props.defaultChecked
})

function onToggle(e: Event) {
  ensureLoaded()
  const input = e.target as HTMLInputElement
  store[itemKey.value] = input.checked
}
</script>

<template>
  <input
    type="checkbox"
    class="task-checkbox"
    :checked="checked"
    :aria-label="`自查项 ${idx + 1}`"
    @change="onToggle"
  >
</template>
