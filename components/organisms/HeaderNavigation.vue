<script setup lang="ts">
const menuOpen = ref(false)
const route = useRoute()

watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false
  },
)

function closeMenu() {
  menuOpen.value = false
}
</script>

<template>
  <header class="header">
    <NuxtLink
      to="/"
      class="brand"
      aria-label="Pangasinan Heritage Digital Showcase — Home"
      @click="closeMenu"
    >
      <span class="brandIcon" aria-hidden="true">✿</span>
      <span class="brandWords">
        <strong>PANGASINAN</strong>
        <small>HERITAGE DIGITAL SHOWCASE</small>
      </span>
    </NuxtLink>

    <button
      type="button"
      class="menuBtn"
      :aria-expanded="menuOpen"
      aria-controls="main-navigation"
      :aria-label="menuOpen ? 'Close navigation menu' : 'Open navigation menu'"
      @click="menuOpen = !menuOpen"
    >
      <AtomsBaseIcon :symbol="menuOpen ? '✕' : '☰'" />
    </button>

    <nav
      id="main-navigation"
      :class="{ open: menuOpen }"
      aria-label="Main navigation"
    >
      <MoleculesNavItem to="/" label="Home" @navigate="closeMenu" />
      <MoleculesNavItem to="/sites" label="Heritage Sites" @navigate="closeMenu" />
      <MoleculesNavItem to="/about" label="About Pangasinan" @navigate="closeMenu" />

      <NuxtLink to="/sites" class="navCta" @click="closeMenu">
        <AtomsBaseIcon symbol="♡" />
        <span>Plan a Visit</span>
      </NuxtLink>
    </nav>
  </header>
</template>
