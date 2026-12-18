<script setup>
import { ChevronDown, CodeXml, Shuffle } from '@lucide/vue'

const { palette, scheme, lockedCount, generate } = usePalette()
const { copy } = useCopy()
const allLocked = computed(() => lockedCount.value === palette.value.length)

function onKeydown(event) {
  if (event.code !== 'Space' || event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey) return
  if (event.target.closest('button, a, input, select, textarea, [contenteditable], maker-credit')) return
  event.preventDefault()
  if (!event.repeat && !allLocked.value) generate()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <div class="controls">
    <label class="scheme">
      <span>Color scheme</span>
      <select v-model="scheme" :disabled="allLocked" aria-label="Color scheme" @change="generate">
        <option v-for="(_, name) in schemes" :key="name">{{ name }}</option>
      </select>
      <ChevronDown :size="17" aria-hidden="true" />
    </label>
    <button class="generate" :disabled="allLocked" aria-keyshortcuts="Space" @click="generate">
      <Shuffle :size="18" />
      Generate
      <kbd>Space</kbd>
    </button>
    <button class="export" title="Copy CSS" aria-label="Copy CSS" @click="copy(paletteCSS(palette), 'CSS copied')">
      <CodeXml :size="19" />
      <span>Copy CSS</span>
    </button>
    <div class="status" :class="{ complete: allLocked }" role="status">
      <strong>{{ lockedCount }} of {{ palette.length }} locked</strong>
      <p v-if="allLocked">Unlock a swatch to generate new colors.</p>
      <p v-else>Lock your favorites, then generate again to change the rest.</p>
    </div>
  </div>
</template>

<style scoped lang="scss">
.controls {
  display: grid;
  gap: 0.75rem;
  padding: 1.75rem var(--gutter);
  font-size: 0.94rem;
}

.scheme {
  position: relative;

  span {
    display: block;
    font-weight: 750;
    margin-bottom: 0.4rem;
  }
  select {
    appearance: none;
    padding: 0 2.2rem 0 0.8rem;
    width: 100%;
    background: white;
  }
  svg {
    position: absolute;
    bottom: 14px;
    right: 12px;
    pointer-events: none;
  }
}
button, select {
  border: 1px solid #c8cdcd;
  border-radius: 6px;
  height: 46px;
}
button {
  display: flex;
  gap: 0.6rem;
  align-items: center;
  justify-content: center;
  padding: 0 0.95rem;
  font-weight: 750;
  &:hover { background: #f0f5f4; }
}
.generate {
  color: white;
  background: #151718;
  border-color: transparent;
  &:enabled:hover { background: #303536; }
  kbd {
    margin-left: auto;
    border: 1px solid #ffffff66;
    border-radius: 4px;
    font-family: inherit;
    font-size: 0.72rem;
    font-weight: 500;
    padding: 3px 6px;
  }
}

.status {
  margin-top: 1rem;
  font-size: 0.9rem;
  p { margin-top: 0.35rem; color: var(--muted); }
}

@media (min-width: 961px) and (max-height: 800px) {
  .controls { padding-block: 1.25rem; gap: 0.6rem; }
  .status { margin-top: 0.5rem; }
}

@media (max-width: 960px) {
  .controls {
    width: 100%;
    grid-template-columns: minmax(0, 1fr) auto auto;
    padding: 0 0 12px;
    gap: 8px;
  }
  button, select { font-size: 0.9rem; }
  .generate kbd, .scheme span { display: none; }
  .status {
    grid-column: 1 / -1;
    margin: 0;
    font-size: 0.8rem;
    & > * { display: inline; }
    p { margin-left: 0.5rem; }
  }
}

@media (max-width: 600px) {
  button { padding: 0 10px; gap: 6px; }
  .export span, .status:not(.complete), .status strong { display: none; }
  .export { width: 46px; }
  .status p { margin: 0; }
}
@media (max-width: 389px) {
  .generate svg { display: none; }
  .scheme select { padding: 0 1.5rem 0 0.45rem; font-size: 0.81rem; }
  .scheme svg { right: 6px; }
}
@media (max-width: 350px) {
  .controls { gap: 5px; }
  .generate { padding: 0 5px; font-size: 0.85rem; }
}
</style>
