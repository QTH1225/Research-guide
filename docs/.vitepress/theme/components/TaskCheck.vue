<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useData } from 'vitepress'
import { isChecked, loadChecks, setChecked } from '../task-progress'

const props = defineProps<{
  taskKey: string
  idx: number
  defaultChecked?: boolean
}>()

const { page, site } = useData()
const mounted = ref(false)
onMounted(() => {
  loadChecks(site.value.base)
  mounted.value = true
})

const itemKey = computed(() => `${page.value.relativePath}#${props.taskKey}`)
const checked = computed(() => mounted.value
  ? isChecked(itemKey.value, !!props.defaultChecked)
  : !!props.defaultChecked)

function onToggle(e: Event) {
  const input = e.target as HTMLInputElement
  setChecked(site.value.base, itemKey.value, input.checked)
}
</script>

<template>
  <input
    type="checkbox"
    class="task-checkbox"
    :checked="checked"
    :aria-label="`自查项 ${idx + 1}`"
    @change="onToggle"
  >
</template>
