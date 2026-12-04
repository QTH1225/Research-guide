<script setup lang="ts">
// 章节页顶部阶段面包屑（top）和底部本地完成打卡按钮（bottom）
import { computed, onMounted, ref } from 'vue'
import { useData } from 'vitepress'
import { lessons } from '../../guide'
import { useProgress } from '../progress'
import { useI18n } from '../i18n'

const props = defineProps<{ position: 'top' | 'bottom' }>()
const t = useI18n()
const { frontmatter } = useData()
const { isDone, toggle } = useProgress()
const mounted = ref(false)
onMounted(() => (mounted.value = true))

const lesson = computed(() => {
  const n = Number(frontmatter.value.lesson)
  return n ? lessons[n - 1] : undefined
})
const isDraft = computed(() => frontmatter.value.status === 'outline')
const done = computed(() => mounted.value && !!lesson.value && isDone(lesson.value.id))
</script>

<template>
  <div v-if="lesson && props.position === 'top'" class="guide-meta">
    <span class="crumb">{{ lesson.stage.badge }} · {{ lesson.stage.title }} / {{ t.lesson(lesson.id) }}</span>
    <span v-if="isDraft" class="draft-badge">{{ t.draft }}</span>
    <span v-if="done" class="done-badge">{{ t.done }}</span>
  </div>
  <div v-if="lesson && props.position === 'bottom'" class="guide-finish">
    <button type="button" class="finish-button" :class="{ done }" @click="toggle(lesson.id)">
      {{ done ? t.markedDone : t.markDone }}
    </button>
  </div>
</template>
