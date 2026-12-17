<script setup lang="ts"></script>

<template>
  <header class="app-header">
    <div class="app-header__brand">
      <span class="app-header__mark" aria-hidden="true">
        <span class="app-header__pixel app-header__pixel--amber" />
        <span class="app-header__pixel app-header__pixel--sky" />
        <span class="app-header__pixel app-header__pixel--violet" />
        <span class="app-header__pixel app-header__pixel--green" />
      </span>
      <span class="app-header__name">Pixel Maker</span>
    </div>
    <div v-if="$slots.actions" class="app-header__actions">
      <slot name="actions" />
    </div>
  </header>
</template>

<style scoped>
.app-header {
  position: sticky;
  top: 0;
  z-index: var(--z-header);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  height: var(--header-height);
  padding: 0 var(--space-4);
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
}

.app-header__brand {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.app-header__mark {
  display: grid;
  grid-template-columns: repeat(2, 0.625rem);
  grid-template-rows: repeat(2, 0.625rem);
  gap: 2px;
}

/* Cores da marca: as mesmas do favicon, fora da regra de tokens de interface. */
.app-header__pixel--amber {
  background: #f59e0b;
}

.app-header__pixel--sky {
  background: #38bdf8;
}

.app-header__pixel--violet {
  background: #a78bfa;
}

.app-header__pixel--green {
  background: #34d399;
}

.app-header__name {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-bold);
  letter-spacing: -0.01em;
}

.app-header__actions {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}
</style>
