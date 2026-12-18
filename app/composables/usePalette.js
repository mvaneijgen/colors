export function usePalette() {
  const palette = useState('palette', initialPalette)
  const scheme = useState('scheme', () => 'Random')
  const lockedCount = computed(() => palette.value.filter(swatch => swatch.locked).length)
  const route = useRoute()
  const picking = computed(() => {
    const slot = route.query.pick
    return route.name === 'all' && typeof slot === 'string' && /^[1-6]$/.test(slot)
      ? Number(slot) - 1
      : null
  })

  function generate() {
    palette.value = generatePalette(palette.value, scheme.value)
  }

  function pick(hex) {
    if (picking.value === null) return
    palette.value[picking.value] = { hex, locked: true }
    return navigateTo('/palette', { replace: true })
  }

  return { palette, scheme, lockedCount, picking, generate, pick }
}

export function useSavedPalette() {
  const { palette, scheme } = usePalette()
  const key = '4096-colors.palette.v1'

  onMounted(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key))
      if (isPalette(saved?.palette)) palette.value = saved.palette
      if (typeof saved?.scheme === 'string' && Object.hasOwn(schemes, saved.scheme)) {
        scheme.value = saved.scheme
      }
    }
    catch {
      // The palette also works when storage is disabled.
    }
  })

  watch([palette, scheme], () => {
    try {
      localStorage.setItem(key, JSON.stringify({ palette: palette.value, scheme: scheme.value }))
    }
    catch {
      // Keep changes in memory if this browser can't persist them.
    }
  }, { deep: true })
}
