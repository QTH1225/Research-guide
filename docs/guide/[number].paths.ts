import { lessons } from '../.vitepress/guide'

export default {
  paths: () => lessons.map(lesson => ({ params: { number: lesson.id } })),
}
