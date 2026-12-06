<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useData, useRoute } from 'vitepress'

const { frontmatter } = useData()
const route = useRoute()
const progress = ref(0)
let rafId = 0

const enabled = computed(() => frontmatter.value.layout !== 'home')

function update() {
  rafId = 0
  if (!enabled.value) {
    progress.value = 0
    return
  }
  const el = document.documentElement
  const scrollable = el.scrollHeight - window.innerHeight
  progress.value = scrollable > 80 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0
}

function onScroll() {
  if (!rafId) rafId = window.requestAnimationFrame(update)
}

onMounted(() => {
  update()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  if (rafId) window.cancelAnimationFrame(rafId)
})

watch(() => route.path, () => window.requestAnimationFrame(update))
</script>

<template>
  <div v-if="enabled && progress > 0.01" class="reading-progress" aria-hidden="true">
    <span :style="{ transform: `scaleX(${progress})` }" />
  </div>
</template>
