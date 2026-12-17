<script setup lang="ts">
</script>

<template>
  <section class="hero" aria-labelledby="hero-heading">
    <div class="heroImage">
      <AtomsBaseImage
        src="images/hero-pangasinan.jpg"
        alt="Panoramic sunset view of the emerald islets of Hundred Islands in Pangasinan"
        :width="805"
        :height="375"
        priority
      />
      <div class="heroShade" aria-hidden="true" />
    </div>

    <div class="heroBadgeWrap">
      <AtomsBaseBadge variant="hero">
        Discover • Explore • Experience
      </AtomsBaseBadge>
    </div>

    <div class="heroContent">
      <p class="eyebrow">Culture • Place • People</p>

      <h1 id="hero-heading">
        Discover the heritage,<br>
        <em>love Pangasinan.</em>
      </h1>

      <p class="lead">
        Explore iconic coastal wonders, historic landmarks, and natural retreats
        through a fast, mobile-first digital showcase built for curious travelers
        and proud locals.
      </p>

      <div class="actions">
        <AtomsBaseButton to="/sites" variant="primary">
          <span>Explore Places</span>
          <AtomsBaseIcon symbol="→" />
        </AtomsBaseButton>

        <AtomsBaseButton to="/about" variant="secondary">
          About Pangasinan
        </AtomsBaseButton>
      </div>
    </div>
  </section>
</template>
