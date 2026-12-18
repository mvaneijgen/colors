<script setup>
const props = defineProps({ count: { type: Number, required: true } })
const { copy } = useCopy()
const { picking, pick } = usePalette()
const colors = gridColors(props.count)
const grid = ref(null)
const more = ref(null)
const current = ref(0)
const limit = ref(256)

function loadMore() {
  limit.value = Math.min(limit.value + 256, props.count)
}

let observer
onMounted(() => {
  observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) loadMore()
  }, { rootMargin: '400px' })
  observer.observe(more.value)
})
onBeforeUnmount(() => observer?.disconnect())

async function move(event) {
  const columns = getComputedStyle(grid.value).gridTemplateColumns.split(' ').length
  const offsets = { ArrowRight: 1, ArrowLeft: -1, ArrowUp: -columns, ArrowDown: columns }
  const offset = offsets[event.key]
  if (!offset) return
  event.preventDefault()
  const next = current.value + offset
  if (next < 0 || next >= props.count) return
  if (next >= limit.value) {
    loadMore()
    await nextTick()
  }
  grid.value.children[next].focus()
}

function choose(hex) {
  if (picking.value !== null) return pick(hex)
  return copy(hex)
}
</script>

<template>
  <section>
    <h1 class="sr-only">{{ count }} three-digit hex colors</h1>
    <div ref="grid" class="grid" @keydown="move">
      <button
        v-for="(hex, index) in colors.slice(0, limit)"
        :key="hex"
        :style="{ backgroundColor: hex, color: ink(hex) }"
        :aria-label="picking === null ? 'Copy ' + hex : 'Pick ' + hex"
        :tabindex="current === index ? 0 : -1"
        @focus="current = index"
        @click="choose(hex)"
      >
        <span>{{ hex }}</span>
      </button>
    </div>
    <button v-if="limit < count" ref="more" class="more" @click="loadMore">
      Load more colors
    </button>
  </section>
</template>

<style scoped lang="scss">
.grid {
  display: grid;
  grid-template-columns: repeat(16, 1fr);
  overflow: clip;

  button {
    aspect-ratio: 1;
    min-width: 0;
    display: grid;
    place-items: center;
    font-weight: 850;
    font-size: clamp(0.9rem, 1.35vw, 1.4rem);
    transition: transform 160ms ease, box-shadow 160ms ease;
    scroll-margin-top: 140px;

    span {
      opacity: 0;
      pointer-events: none;
      transition: opacity 120ms;
      &::first-letter { font-weight: 450; }
    }

    &:focus-visible, &:hover {
      z-index: 1;
      transform: scale(1.12);
      box-shadow: 0 3px 14px #0002;
      span { opacity: 1; }
    }
  }
}
.more {
  width: 100%;
  padding: 1.5rem;
  font-size: 1.1rem;
  font-weight: 750;
}

@media (max-width: 800px), (min-width: 961px) and (max-width: 1060px) {
  .grid { grid-template-columns: repeat(8, 1fr); }
}
@media (max-width: 460px) {
  .grid { grid-template-columns: repeat(4, 1fr); }
}
</style>
