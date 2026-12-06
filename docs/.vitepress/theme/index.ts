import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import { h } from 'vue'
import AuthorCard from './components/AuthorCard.vue'
import ContributorsWall from './components/ContributorsWall.vue'
import DocLicense from './components/DocLicense.vue'
import GuideGrid from './components/GuideGrid.vue'
import GuideMeta from './components/GuideMeta.vue'
import HomeScrollCue from './components/HomeScrollCue.vue'
import Mermaid from './components/Mermaid.vue'
import ReadingProgress from './components/ReadingProgress.vue'
import SiteStats from './components/SiteStats.vue'
import TaskCheck from './components/TaskCheck.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, {
    'layout-top': () => h(ReadingProgress),
    'home-hero-image': () => h(AuthorCard),
    'home-features-after': () => h(HomeScrollCue),
    'doc-before': () => h(GuideMeta, { position: 'top' }),
    'doc-footer-before': () => h(GuideMeta, { position: 'bottom' }),
    'doc-after': () => h(DocLicense),
    'layout-bottom': () => h(SiteStats),
  }),
  enhanceApp({ app }) {
    app.component('ContributorsWall', ContributorsWall)
    app.component('GuideGrid', GuideGrid)
    app.component('Mermaid', Mermaid)
    app.component('TaskCheck', TaskCheck)
  },
} satisfies Theme
