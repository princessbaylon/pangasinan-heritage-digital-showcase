<script setup lang="ts">
useHead({
  title: 'About Pangasinan — Pangasinan Heritage Digital Showcase',
  meta: [
    {
      name: 'description',
      content:
        'Learn about the Pangasinan Heritage Digital Showcase architecture: Nuxt.js Static Site Generation, Atomic Design components, WCAG 2.1 AA accessibility, and mobile-first speed.',
    },
  ],
})
</script>

<template>
  <section class="page about" aria-labelledby="about-heading">
    <p class="eyebrow">About the Project</p>

    <h1 id="about-heading">
      Designed to feel <em>local.</em>
    </h1>

    <div class="aboutGrid">
      <blockquote class="quote">
        “Good tourism information should be easy to find, pleasant to read, and
        respectful of the place and people it represents.”
      </blockquote>

      <div class="aboutBody">
        <p>
          Developed for the Pangasinan Provincial Tourism Office digital
          initiative, this showcase transforms the Activity 1.1 prototype into a
          statically generated, accessible, and fast-loading web application
          powered by Nuxt.js and deployed via GitHub Pages.
        </p>

        <p>
          The visual identity keeps a welcoming soft-pink and deep-plum palette,
          compressed local photography, and editorial serif headings while
          meeting WCAG 2.1 AA color contrast and keyboard accessibility
          standards for 3G/4G mobile visitors.
        </p>

        <div class="aboutStats">
          <div>
            <strong>03</strong>
            <small>Featured Sites</small>
          </div>

          <div>
            <strong>SSG</strong>
            <small>Nuxt.js Static</small>
          </div>

          <div>
            <strong>AA</strong>
            <small>WCAG 2.1 Goal</small>
          </div>
        </div>

        <AtomsBaseButton to="/sites" variant="primary">
          <span>Browse Heritage Sites</span>
          <AtomsBaseIcon symbol="→" />
        </AtomsBaseButton>
      </div>
    </div>

    <div class="archCard">
      <h2>Atomic Design &amp; JAMstack Architecture</h2>
      <ul class="archList">
        <li>
          <strong>Atoms</strong>
          Reusable button, badge, icon, and responsive image primitives with
          accessible contrast and touch sizing.
        </li>
        <li>
          <strong>Molecules</strong>
          Heritage cards, accessible navigation items, and live search form
          decoupled from page layout logic.
        </li>
        <li>
          <strong>Organisms &amp; SSG</strong>
          Sticky navigation header, photographic hero, responsive 3-2-1 grid,
          and accessible story modal pre-rendered into static HTML for GitHub Pages.
        </li>
      </ul>
    </div>
  </section>
</template>
