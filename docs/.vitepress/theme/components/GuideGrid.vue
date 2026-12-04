<script setup lang="ts">
// 阶段路线图与目录：按入门阶段分组，显示浏览器本地学习进度，支持关键词筛选
import { computed, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import { stages, lessons } from '../../guide'
import { legacyLessons } from '../../legacy-lessons'
import { useProgress } from '../progress'
import { useI18n } from '../i18n'

const t = useI18n()
const { state, isDone, resolve } = useProgress()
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
    <details v-if="mounted && state.pending.length" class="legacy-progress">
      <summary>确认旧版打卡（{{ state.pending.length }} 项）</summary>
      <p>这些编号曾用于不同主题。请为每条打卡选择你读过的章节。</p>
      <fieldset v-for="number in state.pending" :key="number">
        <legend>原第 {{ number }} 节</legend>
        <button
          v-for="lesson in legacyLessons(number)"
          :key="lesson.key"
          type="button"
          @click="resolve(number, lesson.key)"
        >{{ lesson.title }}</button>
      </fieldset>
    </details>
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

<style scoped>
.legacy-progress {
  margin-block: 12px 20px;
}
.legacy-progress summary {
  cursor: pointer;
}
.legacy-progress fieldset {
  margin-block: 8px;
}
.legacy-progress button {
  margin: 4px 8px 4px 0;
  padding: 4px 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
}
</style>
