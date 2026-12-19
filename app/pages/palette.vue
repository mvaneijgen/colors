<script setup>
import { Copy, Lock, LockOpen, Pipette } from '@lucide/vue'

definePageMeta({
  title: 'Six-color CSS palette generator · 4096 Colors',
  description: 'Pick and lock your favorite colors, choose a color scheme and generate a six-color palette. Copy the colors as CSS custom properties.',
})
const { palette } = usePalette()
const { copy } = useCopy()

function toggleLock(swatch, event) {
  swatch.locked = !swatch.locked
  // Pointer users can press Space to generate. Keyboard users keep focus.
  if (event.detail > 0) event.currentTarget.blur()
}
</script>

<template>
  <section class="palette" aria-label="Palette builder">
    <h1 class="sr-only">Palette builder</h1>
    <div
      v-for="(swatch, index) in palette"
      :key="index"
      class="swatch"
      :style="{ backgroundColor: swatch.hex, color: ink(swatch.hex) }"
    >
      <button
        class="lock"
        :aria-label="`${swatch.locked ? 'Unlock' : 'Lock'} swatch ${index + 1}, ${swatch.hex}`"
        :title="swatch.locked ? 'Unlock' : 'Lock'"
        :aria-pressed="swatch.locked"
        @click="toggleLock(swatch, $event)"
      >
        <Lock v-if="swatch.locked" :size="21" />
        <LockOpen v-else :size="21" />
      </button>
      <button
        class="hex"
        :aria-label="'Copy ' + swatch.hex"
        :title="'Copy ' + swatch.hex"
        @click="copy(swatch.hex)"
      >
        <span>{{ swatch.hex }}</span>
        <Copy :size="16" />
      </button>
      <NuxtLink
        class="pick"
        :to="{ path: '/all', query: { pick: index + 1 } }"
        :aria-label="`Pick a color for swatch ${index + 1}`"
      >
        <Pipette :size="16" />
        Pick
      </NuxtLink>
    </div>
  </section>
</template>

<style scoped lang="scss">
.palette {
  display: flex;
  min-height: 100dvh;
}

.swatch {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  padding: clamp(24px, 6vh, 68px) 0;
  transition: background-color 200ms;

  button, a {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.45rem;
    color: inherit;
    min-height: 44px;
    transition: background-color 130ms, transform 130ms;
  }
}
.lock {
  width: 44px;
  border-radius: 50%;
  margin-bottom: auto;
  &:hover { background: color-mix(in srgb, currentColor 12%, transparent); }
  &[aria-pressed="true"] {
    background: currentColor;
    svg { filter: invert(1); }
  }
}
.hex {
  padding: 0 0.35rem;
  font-size: clamp(1.45rem, 2.4vw, 2.75rem);
  line-height: 1;
  letter-spacing: -0.035em;
  font-weight: 850;
  span::first-letter { font-weight: 450; }
  &:hover { transform: scale(1.06); }
}
.pick {
  margin-top: 0.6rem;
  padding: 0 0.8rem;
  text-decoration: none;
  font-size: 0.95rem;
  font-weight: 650;
  border-radius: 5px;
  &:hover { background: color-mix(in srgb, currentColor 12%, transparent); }
}

@media (max-width: 960px) {
  .palette {
    flex-direction: column;
    flex: 1;
    min-height: auto;
  }
  .swatch {
    flex-direction: row;
    justify-content: space-between;
    padding: 6px clamp(14px, 5vw, 42px);
    min-height: 66px;

    .lock { margin: 0; }
    .hex { font-size: 1.65rem; }
    .pick { margin: 0; padding: 0 0.35rem; }
  }
}
</style>
