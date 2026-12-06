<script setup lang="ts">
// 首屏底部克制的向下引导，提示完整路线图位于下方，避免视口底边拦腰截断正文列表
import { lessons, stages } from '../../guide'
</script>

<template>
  <div class="home-scroll-cue">
    <a href="#roadmap" class="scroll-cue-link">
      <span>探索 {{ stages.length }} 阶段 · {{ lessons.length }} 节完整路线图</span>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v14m0 0-5-5m5 5 5-5" />
      </svg>
    </a>
  </div>
</template>
