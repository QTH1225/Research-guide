<script setup lang="ts">
// 首页右侧的作者卡片：GitHub 和哔哩哔哩的头像、昵称都在打开页面时实时获取，
// 作者改了头像或昵称，这里会自动跟着变。取不到时显示平台图标，不影响页面。
import { onMounted, ref } from 'vue'

const GITHUB = 'zuoliangyu'
const BILI_MID = '27619688'
const QQ_GROUP = '1019721429'
// B 站接口不允许跨域，经 Netlify Function 转发；在其他域名（GitHub Pages、本地预览）下跨域调用同一个函数
const BILI_API = 'https://turing-complete-guide.netlify.app/api/bilibili'

interface Profile { name: string; avatar: string }
const github = ref<Profile>({ name: GITHUB, avatar: `https://github.com/${GITHUB}.png?size=200` })
const bili = ref<Profile | null>(null)
const ghOk = ref(true)
const biliOk = ref(true)
const copied = ref(false)

async function cached<T>(key: string, load: () => Promise<T>): Promise<T> {
  try { const hit = sessionStorage.getItem(key); if (hit) return JSON.parse(hit) } catch {}
  const value = await load()
  try { sessionStorage.setItem(key, JSON.stringify(value)) } catch {}
  return value
}

onMounted(async () => {
  const api = location.hostname.endsWith('netlify.app') ? '/api/bilibili' : BILI_API
  const [gh, bl] = await Promise.allSettled([
    cached('tc-author-github', async () => {
      const r = await fetch(`https://api.github.com/users/${GITHUB}`)
      if (!r.ok) throw new Error(String(r.status))
      const u = await r.json()
      return { name: u.name || u.login, avatar: u.avatar_url }
    }),
    cached('tc-author-bili', async () => {
      const r = await fetch(`${api}?mid=${BILI_MID}`)
      if (!r.ok) throw new Error(String(r.status))
      const u = await r.json()
      return { name: u.name, avatar: u.face + '@200w_200h_1c.webp' }
    }),
  ])
  if (gh.status === 'fulfilled') github.value = gh.value
  if (bl.status === 'fulfilled') bili.value = bl.value
  else biliOk.value = false
})

async function copyGroup() {
  try { await navigator.clipboard.writeText(QQ_GROUP) } catch { return }
  copied.value = true
  setTimeout(() => (copied.value = false), 1500)
}
</script>

<template>
  <div class="author-card">
    <p class="author-title">作者</p>
    <a class="author-row" :href="`https://github.com/${GITHUB}`" target="_blank" rel="noopener">
      <span class="author-avatar github">
        <img v-if="ghOk" :src="github.avatar" alt="GitHub 头像" loading="lazy" @error="ghOk = false">
        <svg v-else viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3"/></svg>
      </span>
      <span class="author-text">
        <strong>{{ github.name }}</strong>
        <small>GitHub · @{{ GITHUB }}</small>
      </span>
    </a>
    <a class="author-row" :href="`https://space.bilibili.com/${BILI_MID}`" target="_blank" rel="noopener">
      <span class="author-avatar bili">
        <img v-if="bili && biliOk" :src="bili.avatar" alt="哔哩哔哩头像" referrerpolicy="no-referrer" loading="lazy" @error="biliOk = false">
        <svg v-else viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.8 4.2h-1.3l1.4-1.4a1 1 0 0 0-1.4-1.4L13.4 4.2h-2.8L7.5 1.4a1 1 0 1 0-1.4 1.4l1.4 1.4H6.2A4.2 4.2 0 0 0 2 8.4v8.4A4.2 4.2 0 0 0 6.2 21h11.6a4.2 4.2 0 0 0 4.2-4.2V8.4a4.2 4.2 0 0 0-4.2-4.2Zm2.1 12.6a2.1 2.1 0 0 1-2.1 2.1H6.2a2.1 2.1 0 0 1-2.1-2.1V8.4a2.1 2.1 0 0 1 2.1-2.1h11.6a2.1 2.1 0 0 1 2.1 2.1ZM8.3 10.5a1 1 0 0 0-1 1v1.4a1 1 0 0 0 2.1 0v-1.4a1 1 0 0 0-1-1Zm7.4 0a1 1 0 0 0-1 1v1.4a1 1 0 0 0 2 0v-1.4a1 1 0 0 0-1-1Z"/></svg>
      </span>
      <span class="author-text">
        <strong>{{ bili?.name ?? '哔哩哔哩' }}</strong>
        <small>哔哩哔哩 · UID {{ BILI_MID }}</small>
      </span>
    </a>
    <button type="button" class="author-group" @click="copyGroup">
      <span>交流群（QQ）</span>
      <strong>{{ QQ_GROUP }}</strong>
      <small>{{ copied ? '已复制' : '点击复制' }}</small>
    </button>
  </div>
</template>
