<script setup>
definePageMeta({
  title: 'How three-digit hex colors work · 4096 Colors',
  description: 'Learn why CSS has 4,096 shorthand hex colors, how to read the color grid and how to build a palette with your favorite shades.',
})
</script>

<template>
  <article>
    <h1>Why 4096 colors?</h1>
    <p>
      Six-digit hex codes give you over 16 million colors. A lot of them look
      almost identical. I kept finding myself trying to choose between two shades
      I could barely tell apart.
    </p>
    <p>
      So I kept only the colors I could write in three hex digits. In CSS,
      <code>#0ab</code> gives you exactly the same color as <code>#00aabb</code>.
      Each digit has 16 possible values, from 0 to f. That gives me
      16 × 16 × 16, or <NuxtLink to="/all">4,096 colors</NuxtLink>.
    </p>
    <p>
      Shorter codes are easier to remember. The part I like most, though, is
      that I get more creative when I have fewer choices. Watching
      <em>The Five Obstructions</em> by Lars von Trier and Jørgen Leth made me
      curious to try that idea in my own work.
    </p>
    <h2>Reading the grid</h2>
    <p>
      On a wide screen, each 16 × 16 block has a fixed amount of red. Green increases
      from top to bottom and blue from left to right. The
      <NuxtLink to="/">1024-color view</NuxtLink> shows every fourth block.
      Click a square to copy its code, or use the arrow keys and press Enter.
    </p>
    <h2>Building a palette</h2>
    <p>
      Open the <NuxtLink to="/palette">palette builder</NuxtLink> and lock any colors you want to keep.
      Choose <strong>Pick</strong> to select a color from the full grid or enter a code.
      Press <strong>Generate</strong> for new combinations, then <strong>Copy CSS</strong>
      for six custom properties. Your browser saves your palette on this device.
    </p>
    <footer>
      Version 2.6 · Made by <a href="https://mvaneijgen.nl/">Mitchel van Eijgen</a>.
      <a href="https://github.com/mvaneijgen/colors">View the source on GitHub</a>.
    </footer>
  </article>
</template>

<style scoped lang="scss">
article {
  margin: auto;
  padding: clamp(2rem, 7vw, 7rem) 6vw;
  max-width: 56rem;
  font-size: clamp(1rem, 1.5vw, 1.2rem);
  line-height: 1.65;
}
h1 {
  font-size: clamp(2.4rem, 5vw, 4.5rem);
  font-weight: 900;
  line-height: 1.04;
  letter-spacing: -0.05em;
}
h2 { margin-top: 2rem; letter-spacing: -0.035em; }
p { margin-top: 1rem; }
code { white-space: nowrap; }
code::before {
  content: '';
  display: inline-block;
  width: 0.85em;
  height: 0.85em;
  margin-right: 0.25em;
  border-radius: 0.15em;
  background: #0ab;
}
a { font-weight: 700; }
footer {
  padding-top: 1.5rem;
  margin-top: 2rem;
  border-top: 1px solid var(--line);
  font-size: 0.95rem;
}
</style>
