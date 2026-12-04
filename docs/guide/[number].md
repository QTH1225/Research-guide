---
title: 旧章节链接
search: false
editLink: false
lastUpdated: false
prev: false
next: false
---

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { legacyLessons } from '../.vitepress/legacy-lessons'

const { page } = useData()
const number = computed(() => page.value.params.number)
const candidates = computed(() => legacyLessons(number.value))
const suffix = ref('')

onMounted(() => {
  suffix.value = window.location.search + window.location.hash
  if (candidates.value.length === 1) {
    window.location.replace(withBase(candidates.value[0].link) + suffix.value)
  }
})
</script>

# 旧章节链接

<p v-if="candidates.length > 1">第 {{ number }} 节曾用于以下主题，请选择书签对应的章节。</p>
<p v-else>此章节已迁移到新地址。</p>

<ul>
  <li v-for="lesson in candidates" :key="lesson.key">
    <a :href="withBase(lesson.link) + suffix">{{ lesson.title }}</a>
  </li>
</ul>

[查看完整章节目录](/guide/)
