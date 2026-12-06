<script setup lang="ts">
// 首页右侧维护者卡片：单头像去重 + 实时目录体量 + 并排平台入口 + 紧凑贡献者头像叠放
import { onMounted, reactive, ref } from 'vue'
import { withBase } from 'vitepress'
import { lessons, stages } from '../../guide'
import {
  REPO_NAME,
  REPO_OWNER,
  contributors,
  getContributorAvatar,
  type Contributor,
} from '../../contributors'

const AUTHOR_NAME = 'Yana'
const GITHUB = REPO_OWNER
const REPO = REPO_NAME
const BILI_MID = '164624905'
const BILI_NAME = '铜专浩浩'
const MAX_STACK_AVATARS = 5

const avatarSrc = ref(withBase('/avatar-github.jpg'))
const avatarOk = ref(true)
const stackFailed = reactive<Record<string, boolean>>({})

const visibleContributors = contributors.slice(0, MAX_STACK_AVATARS)
const extraCount = Math.max(0, contributors.length - MAX_STACK_AVATARS)

function resolveAvatar(item: Contributor): string | undefined {
  if (item.github === GITHUB && avatarOk.value) return avatarSrc.value
  const src = getContributorAvatar(item)
  if (!src) return undefined
  return src.startsWith('/') ? withBase(src) : src
}

function initialOf(name: string): string {
  return name.trim().slice(0, 1).toUpperCase() || '?'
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

    <div class="author-contrib-row">
      <div class="contrib-stack-wrap">
        <span class="contrib-label">贡献者</span>
        <div class="contrib-stack">
          <a
            v-for="item in visibleContributors"
            :key="item.name"
            href="#contributors"
            class="contrib-dot"
            :data-tip="`${item.name} · ${item.role}`"
            :aria-label="`${item.name}（${item.role}）`"
          >
            <img
              v-if="resolveAvatar(item) && !stackFailed[item.name]"
              :src="resolveAvatar(item)"
              :alt="item.name"
              referrerpolicy="no-referrer"
              @error="stackFailed[item.name] = true"
            >
            <span v-else>{{ initialOf(item.name) }}</span>
          </a>
          <span v-if="extraCount > 0" class="contrib-dot contrib-dot--more" :data-tip="`另有 ${extraCount} 位贡献者`">
            +{{ extraCount }}
          </span>
          <a
            :href="`https://github.com/${GITHUB}/${REPO}/pulls`"
            target="_blank"
            rel="noopener"
            class="contrib-dot contrib-dot--join"
            data-tip="提交 PR 加入贡献者"
            aria-label="提交 PR 加入贡献者"
          >+</a>
        </div>
      </div>
      <a href="#contributors" class="contrib-more-link">
        {{ contributors.length }} 位共建者 →
      </a>
    </div>

    <a class="author-link" :href="`https://github.com/${GITHUB}/${REPO}/issues`" target="_blank" rel="noopener">
      <span>参与共建与勘误</span>
      <small>GitHub Issues →</small>
    </a>
  </div>
</template>
