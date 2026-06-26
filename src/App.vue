<script setup lang="ts">
import ASCIIGlitchLink from './components/ASCIIGlitchLink.vue'

const books = [
  { ariaLabel: 'Roadside Picnic — Arkady & Boris Strugatsky', text: 'Roadside Picnic — Arkady & Boris Strugatsky' },
  { ariaLabel: 'The City & the City — China Miéville', text: 'The City & the City — China Miéville' },
  { ariaLabel: 'Parable of the Sower — Octavia E. Butler', text: 'Parable of the Sower — Octavia E. Butler' },
  { ariaLabel: 'The Fifth Head of Cerberus — Gene Wolfe', text: 'The Fifth Head of Cerberus — Gene Wolfe' },
  { ariaLabel: 'Riddley Walker — Russell Hoban', text: 'Riddley Walker — Russell Hoban' },
  { ariaLabel: "His Master's Voice — Stanisław Lem", text: "His Master's Voice — Stanisław Lem" },
  { ariaLabel: 'The Left Hand of Darkness — Ursula K. Le Guin', text: 'The Left Hand of Darkness — Ursula K. Le Guin' },
  { ariaLabel: 'The Three Stigmata of Palmer Eldritch — Philip K. Dick', text: 'The Three Stigmata of Palmer Eldritch — Philip K. Dick' },
  { ariaLabel: 'Stars in My Pocket Like Grains of Sand — Samuel R. Delany', text: 'Stars in My Pocket Like Grains of Sand — Samuel R. Delany' },
]

const folioHref = 'https://bastiencornier.com'
const folioLabel = 'Bastien Cornier - Creative developer based in Lyon, France'
</script>

<template>
  <main id="main">
    <header class="h">
      <h1 class="so">ASCII Glitch Ripple Hover Effect Experiment of Bastien Cornier - Creative developer based in Lyon, France</h1>
      <small aria-label="temporary folio">
        ASCII Glitch Ripple hover effect research for
        <ASCIIGlitchLink :href="folioHref" :aria-label="folioLabel" :dur="1000" :spread="1">
          my tiny folio
        </ASCIIGlitchLink>
      </small>
    </header>
    <article class="ct">
      <ul class="pt">
        <li v-for="(book, index) in books" :key="index">
          <ASCIIGlitchLink
            href="#"
            :aria-label="book.ariaLabel"
            :dur="1000"
            :spread="1"
          >
            {{ book.text }}
          </ASCIIGlitchLink>
        </li>
      </ul>
    </article>
    <footer>
      <small>✺</small>
    </footer>
  </main>
</template>

<style scoped>
main {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.ct {
  margin: 0 auto;
  padding: 0.6em 1.6em;
  max-width: 52ch;
  position: relative;
  z-index: 1;
}

.ct > * {
  margin: 1rem 0 0;
}

.h a::after {
  content: "";
  position: absolute;
  bottom: calc(-1.1 * var(--u-offset));
  left: 0;
  right: 0;
  height: var(--u-thickness);
  background: repeating-linear-gradient(
    to right,
    var(--color-muted) 0,
    var(--color-muted) 2px,
    transparent 2px,
    transparent var(--u-spacing)
  );
  transition: background 0.3s ease-out;
  opacity: 0.75;
}
.h a:hover::after {
  background: var(--color-muted);
  height: calc(var(--u-thickness) * 0.5);
}

.h a:focus,
.h a:hover {
  text-decoration: none;
}

header {
  margin-bottom: 1.5em;
}

footer {
  padding: 1em 0;
}

small {
  color: var(--color-muted);
  font-size: 0.8em;
  display: block;
  margin-top: 1.5em;
  text-align: center;
}

/* sr-only */
.so {
  position: absolute;
  display: block;
  width: 1px;
  height: 1px;
  margin: -1px;
  border: 0;
  padding: 0;
  white-space: nowrap;
  overflow: hidden;
}

ul {
  list-style: none;
  padding: 0;
  margin: 0 0 2em 0;
}

li {
  margin: 0.6rem 0;
  position: relative;
}

.pt li {
  padding: 0 0 0 0.6em;
}

.pt li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 68%;
  width: 0.6em;
  height: 1px;
  background: var(--color-text);
  transform: scaleX(1);
  transform-origin: right;
  transition: transform 1s ease;
}

.pt li:hover::before {
  transform: scaleX(2);
  transition-duration: 0.3s;
}

.pt li a {
  display: inline-block;
  margin-left: 0.6em;
  white-space: nowrap;
}
</style>
