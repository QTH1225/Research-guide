import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import { h } from 'vue'
import Circuit from './components/Circuit.vue'
import AuthorCard from './components/AuthorCard.vue'
import DownloadSaves from './components/DownloadSaves.vue'
import FullAdderLab from './components/FullAdderLab.vue'
import LevelGrid from './components/LevelGrid.vue'
import LevelMeta from './components/LevelMeta.vue'
import SaveBoard from './components/SaveBoard.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, {
    'home-hero-image': () => h(AuthorCard),
    'doc-before': () => h(LevelMeta, { position: 'top' }),
    'doc-footer-before': () => h(LevelMeta, { position: 'bottom' }),
  }),
  enhanceApp({ app }) {
    app.component('Circuit', Circuit)
    app.component('DownloadSaves', DownloadSaves)
    app.component('FullAdderLab', FullAdderLab)
    app.component('LevelGrid', LevelGrid)
    app.component('SaveBoard', SaveBoard)
  },
} satisfies Theme
