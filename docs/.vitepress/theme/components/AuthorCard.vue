<script setup lang="ts">
// 首页右侧作者卡片：默认内置本地头像与昵称，首屏秒开、不依赖外网或跨域接口；
// 若外网接口可用，则在后台静默刷新最新头像与昵称。
import { onMounted, ref } from 'vue'
import { withBase } from 'vitepress'

const GITHUB = 'QTH1225'
const REPO = 'Research-guide'
const BILI_MID = '164624905'
const BILI_DEFAULT_NAME = '铜专浩浩'
// 如需在 GitHub Pages 上也实时拉取 B 站最新头像/昵称，可填写部署后的 Netlify 函数地址
const BILI_API = ''

interface Profile { name: string; avatar: string }
const github = ref<Profile>({ name: GITHUB, avatar: withBase('/avatar-github.jpg') })
const bili = ref<Profile>({ name: BILI_DEFAULT_NAME, avatar: withBase('/avatar-bili.jpg') })
const ghOk = ref(true)
const biliOk = ref(true)

async function cached<T>(key: string, load: () => Promise<T>): Promise<T> {
  try { const hit = sessionStorage.getItem(key); if (hit) return JSON.parse(hit) } catch {}
  const value = await load()
  try { sessionStorage.setItem(key, JSON.stringify(value)) } catch {}
  return value
}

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
  const api = location.hostname.endsWith('netlify.app') ? '/api/bilibili' : BILI_API
  const tasks: [Promise<Profile>, Promise<Profile> | null] = [
    cached('rg-author-github-v2', async () => {
      const r = await fetch(`https://api.github.com/users/${GITHUB}`)
      if (!r.ok) throw new Error(String(r.status))
      const u = await r.json()
      const avatar = u.avatar_url
        ? await preloadImage(u.avatar_url).catch(() => withBase('/avatar-github.jpg'))
        : withBase('/avatar-github.jpg')
      return { name: u.name || u.login, avatar }
    }),
    api
      ? cached('rg-author-bili-v2', async () => {
          const r = await fetch(`${api}?mid=${BILI_MID}`)
          if (!r.ok) throw new Error(String(r.status))
          const u = await r.json()
          const remote = u.face + '@200w_200h_1c.webp'
          const avatar = await preloadImage(remote).catch(() => withBase('/avatar-bili.jpg'))
          return { name: u.name || BILI_DEFAULT_NAME, avatar }
        })
      : null,
  ]

  const [gh, bl] = await Promise.allSettled([tasks[0], tasks[1] ?? Promise.reject(new Error('no-api'))])
  if (gh.status === 'fulfilled') github.value = gh.value
  if (bl.status === 'fulfilled') bili.value = bl.value
})
</script>

<template>
  <div class="author-card">
    <p class="author-title">维护者</p>
    <a class="author-row" :href="`https://github.com/${GITHUB}`" target="_blank" rel="noopener">
      <span class="author-avatar github">
        <img v-if="ghOk" :src="github.avatar" alt="GitHub 头像" @error="ghOk = false">
        <svg v-else viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3"/></svg>
      </span>
      <span class="author-text">
        <strong>{{ github.name }}</strong>
        <small>GitHub · @{{ GITHUB }}</small>
      </span>
    </a>
    <a class="author-row" :href="`https://space.bilibili.com/${BILI_MID}`" target="_blank" rel="noopener">
      <span class="author-avatar bili">
        <img v-if="biliOk" :src="bili.avatar" alt="哔哩哔哩头像" referrerpolicy="no-referrer" @error="biliOk = false">
        <svg v-else viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.8 4.2h-1.3l1.4-1.4a1 1 0 0 0-1.4-1.4L13.4 4.2h-2.8L7.5 1.4a1 1 0 1 0-1.4 1.4l1.4 1.4H6.2A4.2 4.2 0 0 0 2 8.4v8.4A4.2 4.2 0 0 0 6.2 21h11.6a4.2 4.2 0 0 0 4.2-4.2V8.4a4.2 4.2 0 0 0-4.2-4.2Zm2.1 12.6a2.1 2.1 0 0 1-2.1 2.1H6.2a2.1 2.1 0 0 1-2.1-2.1V8.4a2.1 2.1 0 0 1 2.1-2.1h11.6a2.1 2.1 0 0 1 2.1 2.1ZM8.3 10.5a1 1 0 0 0-1 1v1.4a1 1 0 0 0 2.1 0v-1.4a1 1 0 0 0-1-1Zm7.4 0a1 1 0 0 0-1 1v1.4a1 1 0 0 0 2 0v-1.4a1 1 0 0 0-1-1Z"/></svg>
      </span>
      <span class="author-text">
        <strong>{{ bili.name }}</strong>
        <small>哔哩哔哩 · UID {{ BILI_MID }}</small>
      </span>
    </a>
    <a class="author-link" :href="`https://github.com/${GITHUB}/${REPO}/issues`" target="_blank" rel="noopener">
      <span>参与共建与勘误</span>
      <small>GitHub Issues →</small>
    </a>
  </div>
</template>
