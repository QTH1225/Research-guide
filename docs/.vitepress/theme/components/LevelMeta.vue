<script setup lang="ts">
// 关卡页顶部信息条（top）和页尾的参考方案表 + 标记通关（bottom）
import { computed, onMounted, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { levels } from '../../levels'
import { useProgress } from '../progress'
import { useI18n } from '../i18n'
import { levelSolutions } from '../solutions'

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
const solutions = computed(() => (level.value ? levelSolutions(level.value.num) : undefined))
// 同一关卡目录里、页面正文没讲的版本（旧版、刷分版等），导入存档后会一起出现
const others = computed(() => solutions.value?.others ?? [])
// levels.txt 里记录的通关方案。游戏只保存每一关最近一次通过的方案
const used = computed(() => solutions.value?.used ?? '')
const score = computed(() => solutions.value?.score ?? [])
// 方案列表：条文里讲到的方案在前。若 levels.txt 记录的通关方案也在其中（说明它是可用的），
// 把它排到第一并标出"推荐打开"，其余方案作为对照。页面没讲到的旧版本一律排在最后。
const rows = computed(() => {
  const main = saves.value.filter(s => s !== used.value)
  const first = usedInPage.value ? [used.value] : []
  return [
    ...first.map(s => ({ name: s, kind: 'used' })),
    ...main.map(s => ({ name: s, kind: 'main' })),
    ...others.value.map(s => ({ name: s, kind: 'old' })),
  ]
})
const usedInPage = computed(() => saves.value.includes(used.value))
// levels.txt 记录的是旧版本时，单独提示一句，避免读者去打开旧版本
const staleRecord = computed(() => others.value.includes(used.value))
const hasSave = computed(() => saves.value.length > 0)
const isProgramming = computed(() => saves.value.some(s => !s.startsWith('OJ-')))
const done = computed(() => mounted.value && !!level.value && isDone(level.value.id))
const fileName = (f: string) => f.split('/').slice(-2).join('/')
</script>

<template>
  <div v-if="level && props.position === 'top'" class="level-meta">
    <span class="crumb">{{ t.level(level.id) }} · {{ level.chapter.title }}</span>
    <span v-if="done" class="done-badge">{{ t.done }}</span>
  </div>
  <div v-if="level && props.position === 'bottom'" class="level-finish">
    <div v-if="hasSave" class="finish-saves">
      <template v-if="isProgramming">
        <strong>{{ t.wantAnswer }}</strong>
        本关程序在架构 <code v-for="s in saves" :key="s">{{ s }}</code> 里。导入<a :href="withBase('/saves')">攻略存档</a>后，进入关卡，在左上角的架构列表里选它，程序就已经在里面了。
      </template>
      <template v-else>
        <strong>{{ t.wantAnswer }}</strong>
        导入<a :href="withBase('/saves')">攻略存档</a>后，在游戏里本关的方案列表中打开：
        <ul class="solution-list">
          <li v-for="r in rows" :key="r.name" :class="r.kind">
            <code>{{ r.name }}</code>
            <span v-if="r.kind === 'used'">推荐打开，作者通关时用的就是它<template v-if="score.length > 1">，成绩 {{ score[0] }} 门、延迟 {{ score[1] }}</template></span>
            <span v-else-if="r.kind === 'main'">{{ saves.length > 1 ? '也能用，正文对应小节里讲它的用处' : '推荐打开，本关唯一的攻略方案' }}</span>
            <span v-else>存档里的旧版本，页面没有讲，不用打开</span>
          </li>
        </ul>
        <p v-if="staleRecord" class="solution-note">游戏里记录的通关方案是旧版本 <code>{{ used }}</code>，那一版会报错，已经换成列表中的新版本。请按上面的方案打开。</p>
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
