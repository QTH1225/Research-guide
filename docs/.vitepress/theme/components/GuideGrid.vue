<script setup lang="ts">
// 阶段路线图与目录：按入门阶段分组，显示浏览器本地学习进度，支持关键词筛选
import { computed, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import { stages, lessons } from '../../guide'
import { useProgress } from '../progress'
import { useI18n } from '../i18n'

const t = useI18n()
const { state, isDone } = useProgress()
const query = ref('')
const mounted = ref(false)
onMounted(() => (mounted.value = true))

const groups = computed(() => {
  const q = query.value.trim().toLowerCase()
  return stages
    .map(stage => ({
      stage,
      items: lessons.filter(
        l =>
          l.stage === stage &&
          (!q || (l.id + l.title + l.summary + stage.badge + stage.title + stage.intro).toLowerCase().includes(q)),
      ),
    }))
    .filter(g => g.items.length)
})

const doneCount = computed(() => (mounted.value ? state.done.length : 0))
const next = computed(() => lessons.find(l => !isDone(l.key)))
</script>

<template>
  <div class="guide-grid">
    <div class="grid-toolbar">
      <div v-if="mounted" class="grid-progress">
        <div class="bar"><span :style="{ width: (doneCount / lessons.length * 100) + '%' }" /></div>
        <span>{{ t.progress(doneCount, lessons.length) }}</span>
        <a v-if="next && doneCount" :href="withBase(next.link)" class="continue">{{ t.continue }}{{ next.id }} {{ next.title }} →</a>
      </div>
      <input v-model="query" type="search" :placeholder="t.search" :aria-label="t.search">
    </div>
    <section v-for="g in groups" :key="g.stage.index" class="grid-stage">
      <h3>
        <span class="stage-badge">{{ g.stage.badge }}</span>
        <span>{{ g.stage.title }}</span>
        <small>{{ g.stage.intro }}</small>
      </h3>
      <div class="grid-items">
        <a
          v-for="l in g.items"
          :key="l.key"
          :href="withBase(l.link)"
          class="grid-item"
          :class="{ done: mounted && isDone(l.key) }"
          :title="`${l.id} ${l.title} — ${l.summary}`"
        >
          <div class="grid-item-head">
            <span class="num">{{ l.id }}</span>
            <span class="name">{{ l.title }}</span>
            <span v-if="mounted && isDone(l.key)" class="check" :aria-label="t.done">✓</span>
            <span v-else class="arrow" aria-hidden="true">→</span>
          </div>
          <p class="summary">{{ l.summary }}</p>
        </a>
      </div>
    </section>
    <p v-if="!groups.length" class="grid-empty">{{ t.empty }}</p>
  </div>
</template>
