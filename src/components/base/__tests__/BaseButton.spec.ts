import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import BaseButton from '../BaseButton.vue'

describe('BaseButton', () => {
  it('renders its label with the primary variant', () => {
    const wrapper = mount(BaseButton, {
      props: { variant: 'primary' },
      slots: { default: 'Exportar PNG' },
    })

    expect(wrapper.text()).toBe('Exportar PNG')
    expect(wrapper.classes()).toContain('base-button--primary')
    expect(wrapper.attributes('type')).toBe('button')
  })

  it('respects the disabled state', () => {
    const wrapper = mount(BaseButton, {
      props: { disabled: true },
      slots: { default: 'Salvar' },
    })

    expect(wrapper.attributes('disabled')).toBeDefined()
  })
})
