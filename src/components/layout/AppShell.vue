<script setup lang="ts">
import AppHeader from './AppHeader.vue'
</script>

<template>
  <div class="app-shell">
    <AppHeader>
      <template v-if="$slots['header-actions']" #actions>
        <slot name="header-actions" />
      </template>
    </AppHeader>
    <main class="app-shell__main">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.app-shell {
  display: flex;
  flex-direction: column;
  min-height: 100%;
}

.app-shell__main {
  flex: 1;
  display: flex;
  flex-direction: column;
}
</style>
