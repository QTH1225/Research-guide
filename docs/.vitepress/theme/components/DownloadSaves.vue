<script setup lang="ts">
// 存档包下载按钮（自动加上 GitHub Pages 的路径前缀）
import { withBase } from 'vitepress'
</script>

<template>
  <a class="download-button" :href="withBase('/downloads/turing-complete-saves-2.1.334.zip')" download>
    下载存档包（zip，约 390 KB）
  </a>
</template>
