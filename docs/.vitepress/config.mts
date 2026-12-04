import { createHash } from 'node:crypto'
import { defineConfig } from 'vitepress'
import { lessons, stages, stageLessons } from './guide'

// GitHub Actions 部署时由 configure-pages 传入仓库路径（如 /Research-guide/）
const base = process.env.BASE_PATH ? process.env.BASE_PATH.replace(/\/?$/, '/') : '/'

export default defineConfig({
  lang: 'zh-CN',
  title: '科研入门手册',
  description: '面向本科生与研究生新生的分阶段科研入门手册：涵盖系统基础、工程协作、文献调研、学术写作与计算效率常识。',
  base,
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['link', { rel: 'icon', href: `${base}favicon.svg`, type: 'image/svg+xml' }],
    ['meta', { name: 'theme-color', content: '#0f766e' }],
  ],
  transformHead({ pageData }) {
    const number = pageData.params?.number
    if (typeof number !== 'string') return
    const lesson = lessons.find(item => item.id === number)
    if (!lesson) return
    const target = `${base}${lesson.link.replace(/^\//, '')}`
    return [
      ['meta', { 'http-equiv': 'refresh', content: `0; url=${target}` }],
      ['link', { rel: 'canonical', href: target }],
    ]
  },
  markdown: {
    math: true,
    config(md) {
      // 1. 将 ```mermaid 代码块转为自适应浅/深色矢量示意图组件
      const defaultFence = md.renderer.rules.fence!
      md.renderer.rules.fence = (tokens, idx, options, env, self) => {
        const token = tokens[idx]
        if (token.info.trim().toLowerCase() === 'mermaid') {
          return `<Mermaid code="${encodeURIComponent(token.content)}" />`
        }
        return defaultFence(tokens, idx, options, env, self)
      }

      // 2. 将 - [ ] / - [x] 任务列表转为可点击且本地持久化保存的交互式复选框
      md.core.ruler.after('inline', 'interactive_task_list', (state) => {
        const tokens = state.tokens
        const taskKeys = new Map<string, number>()
        let taskIdx = 0
        for (let i = 2; i < tokens.length; i++) {
          const token = tokens[i]
          if (
            token.type === 'inline' &&
            tokens[i - 1]?.type === 'paragraph_open' &&
            tokens[i - 2]?.type === 'list_item_open' &&
            token.children?.length
          ) {
            const first = token.children[0]
            if (first.type === 'text') {
              const match = first.content.match(/^\[([ xX])\]\s+/)
              if (match) {
                const defaultChecked = match[1].toLowerCase() === 'x'
                // 站内链接的地址变化不会改变自查项的含义。
                const text = token.content.slice(match[0].length).replace(/\]\(\/[^)\s]+\)/g, ']()').trim()
                const hash = createHash('sha256').update(text).digest('hex').slice(0, 20)
                const count = taskKeys.get(hash) ?? 0
                taskKeys.set(hash, count + 1)
                const key = count ? `${hash}-${count}` : hash
                first.content = first.content.slice(match[0].length)
                tokens[i - 2].attrJoin('class', 'task-list-item')
                for (let j = i - 3; j >= 0; j--) {
                  if (tokens[j].type === 'bullet_list_open' && tokens[j].level === tokens[i - 2].level - 1) {
                    tokens[j].attrJoin('class', 'task-list')
                    break
                  }
                }
                const checkToken = new state.Token('html_inline', '', 0)
                checkToken.content = `<TaskCheck task-key="${key}" :idx="${taskIdx++}" :default-checked="${defaultChecked}" />`
                token.children.unshift(checkToken)
              }
            }
          }
        }
      })
    },
    container: {
      tipLabel: '提示',
      warningLabel: '注意',
      dangerLabel: '警告',
      infoLabel: '说明',
      detailsLabel: '展开',
    },
  },
  themeConfig: {
    logo: '/favicon.svg',
    nav: [
      { text: '使用指南', link: '/start' },
      { text: '阶段目录', link: '/guide/' },
      { text: '命令速查', link: '/cheatsheet' },
      { text: '术语表', link: '/glossary' },
      { text: '资源导航', link: '/resources' },
      { text: '关于作者', link: '/about' },
    ],
    sidebar: [
      {
        text: '开始之前',
        items: [
          { text: '手册使用指南', link: '/start' },
          { text: '完整阶段目录', link: '/guide/' },
          { text: '高频命令速查', link: '/cheatsheet' },
          { text: '常用术语表', link: '/glossary' },
          { text: '工具与资源导航', link: '/resources' },
        ],
      },
      ...stages.map((stage, i) => ({
        text: `${stage.badge} · ${stage.title}`,
        collapsed: i > 1,
        items: stageLessons(stage).map(l => ({ text: `${l.id} ${l.title}`, link: l.link })),
      })),
      {
        text: '附录',
        items: [
          { text: '关于作者与反馈', link: '/about' },
        ],
      },
    ],
    outline: { level: [2, 3], label: '本页目录' },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/QTH1225/Research-guide', ariaLabel: 'GitHub 仓库' },
      { icon: 'bilibili', link: 'https://space.bilibili.com/164624905', ariaLabel: '作者的哔哩哔哩主页' },
    ],
    editLink: {
      pattern: 'https://github.com/QTH1225/Research-guide/edit/main/docs/:path',
      text: '在 GitHub 上改进这一页',
    },
    lastUpdated: {
      text: '最后更新于',
    },
    docFooter: { prev: '上一节', next: '下一节' },
    darkModeSwitchLabel: '深色模式',
    lightModeSwitchTitle: '切换到浅色',
    darkModeSwitchTitle: '切换到深色',
    sidebarMenuLabel: '目录',
    returnToTopLabel: '回到顶部',
    langMenuLabel: '语言',
    notFound: {
      title: '页面不存在',
      quote: '这一节可能还在编写中，或者链接有误。',
      linkLabel: '回到首页',
      linkText: '回到首页',
    },
    footer: {
      message: '本站文章内容采用 <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.zh-hans" target="_blank" rel="noopener">CC BY-SA 4.0</a> 许可协议（署名—相同方式共享） · 基于 VitePress 构建',
      copyright: '作者 <a href="https://github.com/QTH1225" target="_blank" rel="noopener">QTH1225</a> · <a href="https://space.bilibili.com/164624905" target="_blank" rel="noopener">哔哩哔哩主页</a>',
    },
    search: {
      provider: 'local',
      options: {
        miniSearch: {
          options: {
            // 中文没有空格分词，使用浏览器与 Node 原生分词器切词
            tokenize: (text: string) => {
              const seg = new Intl.Segmenter('zh-CN', { granularity: 'word' })
              return [...seg.segment(text)].filter(s => s.isWordLike).map(s => s.segment)
            },
          },
          searchOptions: { prefix: true, fuzzy: 0.1, combineWith: 'AND' },
        },
        translations: {
          button: { buttonText: '搜索手册', buttonAriaLabel: '搜索' },
          modal: {
            displayDetails: '显示详细列表',
            resetButtonTitle: '清除',
            backButtonTitle: '关闭',
            noResultsText: '没有找到相关内容',
            footer: { selectText: '打开', navigateText: '切换', closeText: '关闭' },
          },
        },
      },
    },
  },
})
