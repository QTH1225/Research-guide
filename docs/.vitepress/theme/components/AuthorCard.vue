<script setup lang="ts">
// 首页右侧维护者卡片：内置本地头像首屏秒开，单头像去重 + 实时目录体量 + 并排平台入口
import { onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import { lessons, stages } from '../../guide'

const AUTHOR_NAME = 'Yana'
const GITHUB = 'QTH1225'
const REPO = 'Research-guide'
const BILI_MID = '164624905'
const BILI_NAME = '铜专浩浩'

const avatarSrc = ref(withBase('/avatar-github.jpg'))
const avatarOk = ref(true)

function preloadImage(src: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.referrerPolicy = 'no-referrer'
    img.onload = () => resolve(src)
    img.onerror = reject
    img.src = src
  })
}

onMounted(async () => {
  try {
    const cached = sessionStorage.getItem('rg-author-avatar-v3')
    if (cached) {
      avatarSrc.value = cached
      return
    }
    const r = await fetch(`https://api.github.com/users/${GITHUB}`)
    if (!r.ok) return
    const u = await r.json()
    if (u.avatar_url) {
      const okUrl = await preloadImage(u.avatar_url)
      avatarSrc.value = okUrl
      try { sessionStorage.setItem('rg-author-avatar-v3', okUrl) } catch {}
    }
  } catch {}
})
</script>

<template>
  <div class="author-card">
    <div class="author-head">
      <span class="author-avatar">
        <img v-if="avatarOk" :src="avatarSrc" alt="维护者头像" @error="avatarOk = false">
        <svg v-else viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3"/></svg>
      </span>
      <div class="author-id">
        <div class="author-name-row">
          <strong>{{ AUTHOR_NAME }}</strong>
          <span class="author-pill">维护者</span>
        </div>
        <small>{{ stages.length }} 阶段 · {{ lessons.length }} 节 · CC BY-SA 4.0</small>
      </div>
    </div>

    <div class="author-socials">
      <a class="author-social" :href="`https://github.com/${GITHUB}`" target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3"/></svg>
        <span class="social-meta">
          <strong>GitHub</strong>
          <small>@{{ GITHUB }}</small>
        </span>
      </a>
      <a class="author-social" :href="`https://space.bilibili.com/${BILI_MID}`" target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.8 4.2h-1.3l1.4-1.4a1 1 0 0 0-1.4-1.4L13.4 4.2h-2.8L7.5 1.4a1 1 0 1 0-1.4 1.4l1.4 1.4H6.2A4.2 4.2 0 0 0 2 8.4v8.4A4.2 4.2 0 0 0 6.2 21h11.6a4.2 4.2 0 0 0 4.2-4.2V8.4a4.2 4.2 0 0 0-4.2-4.2Zm2.1 12.6a2.1 2.1 0 0 1-2.1 2.1H6.2a2.1 2.1 0 0 1-2.1-2.1V8.4a2.1 2.1 0 0 1 2.1-2.1h11.6a2.1 2.1 0 0 1 2.1 2.1ZM8.3 10.5a1 1 0 0 0-1 1v1.4a1 1 0 0 0 2.1 0v-1.4a1 1 0 0 0-1-1Zm7.4 0a1 1 0 0 0-1 1v1.4a1 1 0 0 0 2.1 0v-1.4a1 1 0 0 0-1-1Z"/></svg>
        <span class="social-meta">
          <strong>{{ BILI_NAME }}</strong>
          <small>哔哩哔哩</small>
        </span>
      </a>
    </div>

    <a class="author-link" :href="`https://github.com/${GITHUB}/${REPO}/issues`" target="_blank" rel="noopener">
      <span>参与共建与勘误</span>
      <small>GitHub Issues →</small>
    </a>
  </div>
</template>
