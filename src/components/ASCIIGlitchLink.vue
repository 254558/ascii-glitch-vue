<script setup lang="ts">
import { useTemplateRef } from 'vue'
import { useASCIIShift, type ASCIIShiftOptions } from '../composables/useASCIIShift'

const props = defineProps<{
  href?: string
  ariaLabel?: string
  /** Duration of each wave in ms (default 600) */
  dur?: number
  /** Wave spread factor (default 0.3, higher = wider) */
  spread?: number
}>()

defineSlots<{
  default(): void
}>()

const linkRef = useTemplateRef<HTMLAnchorElement>('link')

const options: ASCIIShiftOptions = {}
if (props.dur !== undefined) options.dur = props.dur
if (props.spread !== undefined) options.spread = props.spread

useASCIIShift(linkRef, options)
</script>

<template>
  <a
    ref="link"
    :href="href ?? '#'"
    :aria-label="ariaLabel"
  >
    <slot />
  </a>
</template>
