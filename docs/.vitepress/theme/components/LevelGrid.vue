<script setup lang="ts">
// 关卡目录：按章节分组，显示本地通关进度，支持搜索
import { computed, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import { chapters, levels } from '../../levels'
import { useProgress } from '../progress'
import { useI18n } from '../i18n'

const t = useI18n()
const { state, isDone } = useProgress()
const query = ref('')
const mounted = ref(false)
onMounted(() => (mounted.value = true))

const groups = computed(() => {
  const q = query.value.trim().toLowerCase()
  return chapters
    .map(chapter => ({
      chapter,
      items: levels.filter(l => l.chapter === chapter && (!q || (l.id + l.title + chapter.title).toLowerCase().includes(q))),
    }))
    .filter(g => g.items.length)
})
const doneCount = computed(() => (mounted.value ? state.done.length : 0))
const next = computed(() => levels.find(l => !isDone(l.id)))
</script>

<template>
  <div class="level-grid">
    <div class="grid-toolbar">
      <div v-if="mounted" class="grid-progress">
        <div class="bar"><span :style="{ width: (doneCount / levels.length * 100) + '%' }" /></div>
        <span>{{ t.progress(doneCount, levels.length) }}</span>
        <a v-if="next && doneCount" :href="withBase(next.link)" class="continue">{{ t.continue }}{{ next.id }} {{ next.title }} →</a>
      </div>
      <input v-model="query" type="search" :placeholder="t.search" :aria-label="t.search">
    </div>
    <section v-for="g in groups" :key="g.chapter.start" class="grid-chapter">
      <h3>{{ g.chapter.title }}<small>{{ g.chapter.intro }}</small></h3>
      <div class="grid-items">
        <a v-for="l in g.items" :key="l.id" :href="withBase(l.link)" class="grid-item" :class="{ done: mounted && isDone(l.id) }">
          <span class="num">{{ l.id }}</span>
          <span class="name">{{ l.title }}</span>
          <span v-if="mounted && isDone(l.id)" class="check" :aria-label="t.done">✓</span>
        </a>
      </div>
    </section>
    <p v-if="!groups.length" class="grid-empty">{{ t.empty }}</p>
  </div>
</template>
