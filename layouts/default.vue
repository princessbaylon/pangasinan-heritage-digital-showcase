<template>
  <div class="app">
    <a href="#main-content" class="skipLink">Skip to main content</a>

    <OrganismsHeaderNavigation />

    <main id="main-content" tabindex="-1">
      <slot />
    </main>

    <OrganismsSiteFooter />
    <OrganismsSiteStoryModal />
  </div>
</template>
