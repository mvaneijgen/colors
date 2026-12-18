<script setup>
import { ArrowRight, ArrowUpRight, Lock } from '@lucide/vue'
import { gsap } from 'gsap'

const route = useRoute()
const { palette, picking } = usePalette()
const total = computed(() => route.meta.count ?? 4096)
const counter = ref(total.value)
const formatted = computed(() => Math.round(counter.value).toLocaleString('nl-NL'))
const links = [
  { to: '/', label: '1024 colors', compact: '1024' },
  { to: '/all', label: 'All 4096 colors', compact: '4096' },
  { to: '/palette', label: 'Palette' },
  { to: '/about', label: 'About' },
]

watch(total, (value, previous, onCleanup) => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    counter.value = value
    return
  }
  const tween = gsap.to(counter, { value, duration: 0.45, ease: 'power2.out' })
  onCleanup(() => tween.kill())
})
</script>

<template>
  <header class="sidebar">
    <NuxtLink class="logo" to="/" aria-label="Colors home">
      <strong>{{ formatted }}</strong>
      <span>Colors</span>
    </NuxtLink>

    <nav aria-label="Main">
      <NuxtLink v-for="link in links" :key="link.to" :to="link.to">
        <span :class="{ wide: link.compact }">{{ link.label }}</span>
        <span v-if="link.compact" class="compact">{{ link.compact }}</span>
        <ArrowRight :size="21" aria-hidden="true" />
      </NuxtLink>
    </nav>

    <PaletteControls v-if="route.name === 'palette'" />
    <PickControls v-else-if="picking !== null" />
    <div v-else class="intro">
      <p v-if="route.meta.count">Click a color to copy its hex code.</p>
      <div class="preview">
        <NuxtLink to="/palette">Your palette <ArrowUpRight :size="18" /></NuxtLink>
        <div class="strip">
          <NuxtLink
            v-for="({ hex, locked }, index) in palette"
            :key="index"
            :to="{ path: '/all', query: { pick: index + 1 } }"
            :style="{ backgroundColor: hex, color: ink(hex) }"
            :aria-label="`Pick a color for swatch ${index + 1}, currently ${hex}`"
            :title="`Replace ${hex}`"
          >
            <Lock v-if="locked" :size="14" />
          </NuxtLink>
        </div>
        <p>Choose a swatch, then pick a color from the grid to lock it.</p>
      </div>
    </div>

    <div class="profile">
      <ProjectCredit />
      <div class="social">
        <a href="https://mvaneijgen.nl/">mvaneijgen.nl</a>
        <a href="https://github.com/mvaneijgen/colors">GitHub</a>
        <a href="https://codepen.io/mvaneijgen">CodePen</a>
      </div>
    </div>
  </header>
</template>

<style scoped lang="scss">
.sidebar {
  position: fixed;
  inset: 0 auto 0 0;
  display: flex;
  flex-direction: column;
  width: var(--sidebar);
  overflow-y: auto;
  z-index: 2;
  background: white;
}

.logo {
  padding: clamp(24px, 4.5vh, 60px) 0;
  text-align: center;
  font-variant-numeric: normal;
  text-decoration: none;
  color: #090a0a;
  line-height: 1;
  strong {
    display: block;
    font-size: 4rem;
    font-weight: 900;
    letter-spacing: -0.035em;
    font-variant-numeric: tabular-nums;
  }
  span {
    display: block;
    font-size: 1.05rem;
    text-transform: uppercase;
    margin-top: 0.65rem;
    letter-spacing: 0.16em;
    padding-left: 0.16em;
  }
}

nav {
  border-top: 1px solid var(--line);
  a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid var(--line);
    padding: 0.69rem var(--gutter);
    color: var(--link);
    font-size: 1.4rem;
    font-weight: 750;
    letter-spacing: -0.03em;
    text-decoration: none;
    transition: background-color 150ms;

    &:hover { background: #e4faf7; }
    &.router-link-exact-active {
      color: #082321;
      background: var(--teal);
    }
    &:not(.router-link-exact-active) svg { opacity: 0; }
  }
  .compact { display: none; }
}

.intro {
  padding: 1.75rem var(--gutter);
  font-size: 0.95rem;
  color: var(--muted);
}

.preview {
  margin-top: 2rem;
  > a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: #141618;
    font-size: 1.1rem;
    font-weight: 800;
    text-decoration: none;
    &:hover { color: var(--link); }
  }
  p { font-size: 0.86rem; }
}

.strip {
  display: flex;
  margin: 0.6rem 0 0.7rem;
  a {
    display: grid;
    place-items: center;
    flex: 1;
    height: 48px;
    transition: transform 160ms;
    &:hover { transform: scaleY(1.13); }
  }
}

.profile {
  margin-top: auto;
  padding: 1.5rem var(--gutter);
  font-size: 0.85rem;


  .social {
    display: flex;
    justify-content: space-between;
    margin-top: 0.9rem;
    font-size: 0.78rem;
    font-weight: 700;
  }
}

@media (min-width: 961px) and (max-height: 800px) {
  .logo { padding-block: 1.5rem; }
  nav a { padding-block: 0.5rem; }
  .profile { padding-block: 1rem; }
}

@media (max-width: 960px) {
  .sidebar {
    position: sticky;
    top: 0;
    width: 100%;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    padding: 0 16px;
    box-shadow: 0 1px 0 #0001;
    overflow: visible;
  }
  .logo {
    padding: 12px 0;
    strong { font-size: 2rem; }
    span { font-size: 0.62rem; margin-top: 0.3rem; }
  }
  nav {
    display: flex;
    border: 0;
    gap: 1rem;
    a {
      font-size: 1rem;
      padding: 12px 4px;
      border: 0;
      &.router-link-exact-active {
        background: none;
        color: #141618;
        box-shadow: inset 0 -3px var(--teal);
      }
    }
    svg { display: none; }
  }
  .intro, .profile { display: none; }
}

@media (max-width: 600px) {
  .sidebar { padding: 0 12px; }
  nav {
    gap: clamp(2px, 2vw, 12px);
    a { font-size: clamp(0.82rem, 3.8vw, 1rem); }
    .wide { display: none; }
    .compact { display: block; }
  }
}
</style>
