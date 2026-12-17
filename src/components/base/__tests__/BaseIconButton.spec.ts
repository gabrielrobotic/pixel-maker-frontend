import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import BaseIconButton from '../BaseIconButton.vue'

describe('BaseIconButton', () => {
  it('exposes its label and active state to assistive technology', () => {
    const wrapper = mount(BaseIconButton, {
      props: { label: 'Lápis', active: true },
      slots: { default: '✎' },
    })

    expect(wrapper.attributes('aria-label')).toBe('Lápis')
    expect(wrapper.attributes('aria-pressed')).toBe('true')
    expect(wrapper.classes()).toContain('base-icon-button--active')
  })
})
