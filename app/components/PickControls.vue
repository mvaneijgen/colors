<script setup>
import { Check, X } from '@lucide/vue'

const { picking, pick } = usePalette()
const input = ref('')

function submit() {
  pick('#' + input.value.replace(/^#/, '').toLowerCase())
}
</script>

<template>
  <div class="picker">
    <strong>Pick color {{ picking + 1 }}</strong>
    <NuxtLink to="/palette" replace aria-label="Cancel picking" title="Cancel">
      <X :size="19" />
    </NuxtLink>
    <p>Click a color to lock it or enter a three-digit hex code.</p>
    <form @submit.prevent="submit">
      <input
        v-model="input"
        aria-label="Three-digit hex color"
        placeholder="#0ba"
        pattern="#?[a-fA-F0-9]{3}"
        maxlength="4"
        autocomplete="off"
        spellcheck="false"
        required
      >
      <button aria-label="Use this color" title="Use this color">
        <Check :size="20" />
      </button>
    </form>
  </div>
</template>

<style scoped lang="scss">
.picker {
  padding: 1.75rem var(--gutter);
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 1rem;
  font-size: 1.05rem;
  p, form { grid-column: 1 / -1; }
  p {
    color: var(--muted);
    font-size: 0.94rem;
  }
}
form {
  display: flex;
  gap: 0.5rem;
  input, button {
    border: 1px solid #c8cdcd;
    border-radius: 6px;
  }
  input {
    min-width: 0;
    width: 100%;
    padding: 0 0.7rem;
    font-weight: 700;
  }
  button {
    flex: 0 0 44px;
    height: 44px;
    background: #141618;
    color: white;
  }
}

@media (max-width: 960px) {
  .picker {
    width: 100%;
    padding: 0 0 12px;
    grid-template-columns: auto 1fr auto;
    font-size: 0.95rem;
    gap: 0.75rem;
    p { display: none; }
    form {
      grid-column: 2;
      grid-row: 1;
    }
  }
}
</style>
