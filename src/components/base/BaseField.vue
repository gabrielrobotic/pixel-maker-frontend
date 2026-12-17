<script setup lang="ts">
defineProps<{
  label: string
  htmlFor?: string
  hint?: string
  error?: string
}>()
</script>

<template>
  <div class="base-field">
    <label class="base-field__label" :for="htmlFor">{{ label }}</label>
    <slot />
    <p v-if="error" class="base-field__error" role="alert">{{ error }}</p>
    <p v-else-if="hint" class="base-field__hint">{{ hint }}</p>
  </div>
</template>

<style scoped>
.base-field {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.base-field__label {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-text);
}

.base-field__hint {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
}

.base-field__error {
  font-size: var(--font-size-xs);
  color: var(--color-danger);
}
</style>
