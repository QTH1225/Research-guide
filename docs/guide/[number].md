---
title: 章节跳转
search: false
editLink: false
lastUpdated: false
prev: false
next: false
---

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { lessons } from '../.vitepress/guide'

const { page } = useData()
const lesson = computed(() => lessons.find(item => item.id === page.value.params?.number))
const suffix = ref('')

onMounted(() => {
  suffix.value = window.location.search + window.location.hash
  if (lesson.value) {
    window.location.replace(withBase(lesson.value.link) + suffix.value)
  }
})
</script>

<p v-if="lesson">
  正在前往第 {{ lesson.id }} 节：<a :href="withBase(lesson.link) + suffix">{{ lesson.title }}</a>…
</p>
<p v-else>
  未找到对应章节，请<a :href="withBase('/guide/')">查看完整章节目录</a>。
</p>
