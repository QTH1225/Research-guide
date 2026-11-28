import { defineConfig } from 'vitepress'
import { chapters, chapterLevels } from './levels'

// 游戏存档和程序文件的扩展名：让 VitePress 把这些链接当作文件下载，而不是站内页面
process.env.VITE_EXTRA_EXTENSIONS = 'data,isa,asm'

// GitHub Actions 部署时由 configure-pages 传入仓库路径（如 /turing-complete-guide/）
const base = process.env.BASE_PATH ? process.env.BASE_PATH.replace(/\/?$/, '/') : '/'

export default defineConfig({
  lang: 'zh-CN',
  title: '图灵完备图解攻略',
  description: '《图灵完备》（Turing Complete）91 关图解攻略：思路、分级提示、方案讲解，以及按通关存档原样画出的游戏接线图。附一键导入的通关存档，适用游戏版本 2.1.334。',
  base,
  cleanUrls: true,
  lastUpdated: false,
  head: [
    ['link', { rel: 'icon', href: `${base}favicon.svg`, type: 'image/svg+xml' }],
    ['meta', { name: 'theme-color', content: '#0f766e' }],
  ],
  markdown: {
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
      { text: '← 返回主站', link: 'https://zuoliangyu.netlify.app/' },
      { text: '新手入门', link: '/start' },
      { text: '关卡目录', link: '/levels/' },
      { text: '存档下载', link: '/saves' },
      { text: '术语表', link: '/glossary' },
      { text: '更多', items: [
        { text: '解题思路索引', link: '/ideas' },
        { text: 'Steam 成就攻略', link: '/achievements' },
      ] },
      { text: '关于作者', link: '/about' },
    ],
    sidebar: [
      {
        text: '开始之前',
        items: [
          { text: '新手入门', link: '/start' },
          { text: '存档下载与导入', link: '/saves' },
          { text: '术语表', link: '/glossary' },
        ],
      },
      ...chapters.map((chapter, i) => ({
        text: chapter.title,
        collapsed: i > 1,
        items: chapterLevels(chapter).map(l => ({ text: `${l.id} ${l.title}`, link: l.link })),
      })),
      {
        text: '附录',
        items: [
          { text: '解题思路索引', link: '/ideas' },
          { text: 'Steam 成就攻略', link: '/achievements' },
          { text: '关于作者', link: '/about' },
        ],
      },
    ],
    outline: { level: [2, 3], label: '本页目录' },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/zuoliangyu/turing-complete-guide', ariaLabel: 'GitHub 仓库' },
      { icon: 'bilibili', link: 'https://space.bilibili.com/27619688', ariaLabel: '作者的哔哩哔哩主页' },
    ],
    editLink: {
      pattern: 'https://github.com/zuoliangyu/turing-complete-guide/edit/main/docs/:path',
      text: '在 GitHub 上改进这一页',
    },
    docFooter: { prev: '上一篇', next: '下一篇' },
    darkModeSwitchLabel: '深色模式',
    lightModeSwitchTitle: '切换到浅色',
    darkModeSwitchTitle: '切换到深色',
    sidebarMenuLabel: '目录',
    returnToTopLabel: '回到顶部',
    langMenuLabel: '语言',
    notFound: {
      title: '页面不存在',
      quote: '这一关可能还没写好，或者链接有误。',
      linkLabel: '回到首页',
      linkText: '回到首页',
    },
    footer: {
      message: '适用游戏版本 2.1.334 · 非官方攻略，与游戏开发者无关 · 备用地址 <a href="https://zuoliangyu.github.io/turing-complete-guide/">GitHub Pages</a>',
      copyright: '<a href="https://zuoliangyu.netlify.app/">← 返回主站（左岚的站点导航）</a> · 作者 <a href="https://space.bilibili.com/27619688" target="_blank" rel="noopener">哔哩哔哩主页</a> · 交流群（QQ）：1019721429',
    },
    search: {
      provider: 'local',
      options: {
        miniSearch: {
          options: {
            // 中文没有空格分词，用浏览器/Node 自带的分词器切词
            tokenize: (text: string) => {
              const seg = new Intl.Segmenter('zh-CN', { granularity: 'word' })
              return [...seg.segment(text)].filter(s => s.isWordLike).map(s => s.segment)
            },
          },
          searchOptions: { prefix: true, fuzzy: 0.1, combineWith: 'AND' },
        },
        translations: {
          button: { buttonText: '搜索关卡', buttonAriaLabel: '搜索' },
          modal: {
            displayDetails: '显示详细列表',
            resetButtonTitle: '清除',
            backButtonTitle: '关闭',
            noResultsText: '没有找到结果',
            footer: { selectText: '打开', navigateText: '切换', closeText: '关闭' },
          },
        },
      },
    },
  },
})
