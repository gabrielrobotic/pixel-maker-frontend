<script setup lang="ts">
withDefaults(
  defineProps<{
    /** Rótulo acessível obrigatório: botão só de ícone não tem texto visível. */
    label: string
    active?: boolean
    disabled?: boolean
    type?: 'button' | 'submit' | 'reset'
  }>(),
  {
    active: false,
    disabled: false,
    type: 'button',
  },
)
</script>

<template>
  <button
    class="base-icon-button"
    :class="{ 'base-icon-button--active': active }"
    :type="type"
    :disabled="disabled"
    :aria-label="label"
    :aria-pressed="active"
    :title="label"
  >
    <slot />
  </button>
</template>

<style scoped>
.base-icon-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--control-height-md);
  height: var(--control-height-md);
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  background: transparent;
  color: var(--color-text-muted);
  font-size: var(--font-size-lg);
  line-height: 1;
  transition:
    background-color var(--transition-fast),
    border-color var(--transition-fast),
    color var(--transition-fast);
}

.base-icon-button:hover:not(:disabled) {
  background: var(--color-surface-hover);
  color: var(--color-text);
}

.base-icon-button--active {
  background: var(--color-accent-soft);
  border-color: var(--color-accent);
  color: var(--color-text);
}

.base-icon-button:disabled {
  opacity: 0.55;
}
</style>
