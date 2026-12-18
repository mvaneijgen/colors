<script setup>
import { Check, X } from '@lucide/vue'

const { notice } = useCopy()
const field = ref(null)
const route = useRoute()

watch(() => route.fullPath, () => { notice.value = null })

watch(notice, (value, previous, onCleanup) => {
  if (!value) return
  if (value.text) {
    nextTick(() => field.value?.select())
    return
  }
  const timer = setTimeout(() => { notice.value = null }, 2000)
  onCleanup(() => clearTimeout(timer))
})
</script>

<template>
  <div role="status" aria-live="polite">
    <Transition>
      <div v-if="notice" class="notice">
        <Check v-if="!notice.text" :size="18" />
        {{ notice.message }}
        <template v-if="notice.text">
          <button aria-label="Close" @click="notice = null">
            <X :size="18" />
          </button>
          <textarea
            ref="field"
            aria-label="Text to copy"
            :value="notice.text"
            :rows="notice.text.split('\n').length"
            readonly
            @click="field.select()"
            @keydown.esc="notice = null"
          />
        </template>
      </div>
    </Transition>
  </div>
</template>

<style scoped lang="scss">
.notice {
  position: fixed;
  z-index: 4;
  bottom: 1.5rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.6rem;
  width: max-content;
  max-width: calc(100vw - 2rem);
  padding: 0.9rem 1.25rem;
  background: #17191b;
  color: white;
  font-weight: 700;
  border-radius: 0.5rem;
  box-shadow: 0 3px 20px #0002;
  transition: opacity 160ms;

  &:not(:has(textarea)) { pointer-events: none; }
  &.v-enter-from, &.v-leave-to { opacity: 0; }
  button { margin-left: auto; }
  textarea {
    flex-basis: 100%;
    padding: 0.4rem;
    font: 1rem/1.5 monospace;
  }
}
</style>
