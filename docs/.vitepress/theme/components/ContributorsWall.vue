<script setup lang="ts">
// 完整贡献者墙：用于首页底部与「关于作者」页，数据统一来自 docs/.vitepress/contributors.ts
import { reactive } from 'vue'
import { withBase } from 'vitepress'
import {
  REPO_URL,
  contributors,
  getContributorAvatar,
  getContributorUrl,
  type Contributor,
} from '../../contributors'

const failed = reactive<Record<string, boolean>>({})

function resolveAvatar(item: Contributor): string | undefined {
  const src = getContributorAvatar(item)
  if (!src) return undefined
  return src.startsWith('/') ? withBase(src) : src
}

function initialOf(name: string): string {
  return name.trim().slice(0, 1).toUpperCase() || '?'
}
</script>

<template>
  <div class="contributors-wall">
    <component
      :is="getContributorUrl(item) ? 'a' : 'div'"
      v-for="item in contributors"
      :key="`${item.name}-${item.github ?? ''}`"
      class="contributor-card"
      :href="getContributorUrl(item)"
      :target="getContributorUrl(item) ? '_blank' : undefined"
      :rel="getContributorUrl(item) ? 'noopener' : undefined"
    >
      <span class="contributor-avatar">
        <img
          v-if="resolveAvatar(item) && !failed[item.name]"
          :src="resolveAvatar(item)"
          :alt="`${item.name} 头像`"
          loading="lazy"
          referrerpolicy="no-referrer"
          @error="failed[item.name] = true"
        >
        <span v-else class="contributor-initial" aria-hidden="true">{{ initialOf(item.name) }}</span>
      </span>
      <div class="contributor-body">
        <div class="contributor-head">
          <strong>{{ item.name }}</strong>
          <span class="contributor-role">{{ item.role }}</span>
        </div>
        <small v-if="item.github" class="contributor-handle">@{{ item.github }}</small>
        <p class="contributor-bio">{{ item.bio }}</p>
      </div>
    </component>

    <a
      class="contributor-card contributor-join"
      :href="`${REPO_URL}/pulls`"
      target="_blank"
      rel="noopener"
    >
      <span class="contributor-avatar contributor-avatar--join" aria-hidden="true">+</span>
      <div class="contributor-body">
        <div class="contributor-head">
          <strong>成为贡献者</strong>
          <span class="contributor-role contributor-role--soft">PR / Issue</span>
        </div>
        <p class="contributor-bio">欢迎补充章节、勘误或分享工具链经验，合并后在此展示头像与昵称。</p>
      </div>
    </a>
  </div>
</template>
