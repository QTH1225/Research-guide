import { legacyNumbers } from '../.vitepress/legacy-lessons'

export default {
  paths: () => legacyNumbers.map(number => ({ params: { number } })),
}
