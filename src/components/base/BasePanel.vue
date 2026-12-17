<script setup lang="ts">
defineProps<{
  title?: string
}>()
</script>

<template>
  <section class="base-panel">
    <header v-if="title || $slots.actions" class="base-panel__header">
      <h2 v-if="title" class="base-panel__title">{{ title }}</h2>
      <div v-if="$slots.actions" class="base-panel__actions">
        <slot name="actions" />
      </div>
    </header>
    <div class="base-panel__body">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.base-panel {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.base-panel__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  border-bottom: 1px solid var(--color-border);
}

.base-panel__title {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  letter-spacing: 0.02em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.base-panel__actions {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.base-panel__body {
  padding: var(--space-4);
}
</style>
