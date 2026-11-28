<script setup lang="ts">
// 关卡页顶部信息条（top）和页尾的存档提示 + 标记通关（bottom）
import { computed, onMounted, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { levels } from '../../levels'
import { useProgress } from '../progress'
import { useI18n } from '../i18n'

const props = defineProps<{ position: 'top' | 'bottom' }>()
const t = useI18n()
const { frontmatter } = useData()
const { isDone, toggle } = useProgress()
const mounted = ref(false)
onMounted(() => (mounted.value = true))

const level = computed(() => {
  const n = Number(frontmatter.value.level)
  return n ? levels[n - 1] : undefined
})
const saves = computed<string[]>(() => frontmatter.value.saves ?? [])
const files = computed<string[]>(() => frontmatter.value.files ?? [])
const done = computed(() => mounted.value && !!level.value && isDone(level.value.id))
const fileName = (f: string) => f.split('/').slice(-2).join('/')
</script>

<template>
  <div v-if="level && props.position === 'top'" class="level-meta">
    <span class="crumb">{{ t.level(level.id) }} · {{ level.chapter.title }}</span>
    <span v-if="done" class="done-badge">{{ t.done }}</span>
  </div>
  <div v-if="level && props.position === 'bottom'" class="level-finish">
    <div v-if="saves.length || files.length" class="finish-saves">
      <template v-if="saves.length">
        <strong>{{ t.wantAnswer }}</strong>
        {{ t.importHint[0] }}<a :href="withBase('/saves')">{{ t.importHint[1] }}</a>{{ t.importHint[2] }}
        <code v-for="s in saves" :key="s">{{ s }}</code>{{ t.importHint[3] }}
      </template>
      <details v-if="files.length">
        <summary>{{ t.downloadOnly }}</summary>
        <ul><li v-for="f in files" :key="f"><a :href="withBase(f)" download>{{ fileName(f) }}</a></li></ul>
      </details>
    </div>
    <button type="button" class="finish-button" :class="{ done }" @click="toggle(level.id)">
      {{ done ? t.markedDone : t.markDone }}
    </button>
  </div>
</template>
