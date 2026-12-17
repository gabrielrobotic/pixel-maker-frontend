<script setup lang="ts">
import AppShell from '../components/layout/AppShell.vue'
import BaseButton from '../components/base/BaseButton.vue'
import BasePanel from '../components/base/BasePanel.vue'
</script>

<template>
  <AppShell>
    <template #header-actions>
      <BaseButton variant="ghost" size="sm" disabled>Desfazer</BaseButton>
      <BaseButton variant="primary" size="sm" disabled>Exportar PNG</BaseButton>
    </template>

    <div class="editor">
      <BasePanel title="Ferramentas" class="editor__tools">
        <p class="editor__placeholder">
          Lápis, borracha e paleta entram na etapa do editor mínimo.
        </p>
      </BasePanel>

      <section class="editor__canvas" aria-label="Área de desenho">
        <div class="editor__canvas-empty">
          <h1 class="editor__title">Pixel Maker</h1>
          <p class="editor__placeholder">A grade de pixels entra na próxima etapa.</p>
        </div>
      </section>

      <BasePanel title="Propriedades" class="editor__properties">
        <p class="editor__placeholder">
          Tamanho da grade, cor atual e zoom serão configurados aqui.
        </p>
      </BasePanel>
    </div>
  </AppShell>
</template>

<style scoped>
.editor {
  flex: 1;
  display: grid;
  grid-template-columns: var(--sidebar-width) 1fr var(--panel-width);
  gap: var(--space-4);
  padding: var(--space-4);
  min-height: 0;
}

.editor__canvas {
  display: grid;
  place-items: center;
  min-height: 20rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: repeating-conic-gradient(var(--color-checker-a) 0% 25%, var(--color-checker-b) 0% 50%)
    0 0 / 1.5rem 1.5rem;
}

.editor__canvas-empty {
  padding: var(--space-6);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-md);
  text-align: center;
}

.editor__title {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-tight);
}

.editor__placeholder {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}

@media (max-width: 64rem) {
  .editor {
    grid-template-columns: 1fr;
  }

  .editor__canvas {
    order: -1;
  }
}
</style>
