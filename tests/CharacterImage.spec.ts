import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import CharacterImage from '~/components/CharacterImage.vue'

describe('CharacterImage', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it('requests the image again after an error, up to three times', async () => {
    const wrapper = mount(CharacterImage, { props: { src: '/1.jpeg', alt: 'Rick' } })
    const elements = new Set([wrapper.element])

    for (let i = 0; i < 5; i++) {
      await wrapper.find('img').trigger('error')
      await vi.runAllTimersAsync()
      elements.add(wrapper.find('img').element)
    }

    expect(elements.size).toBe(4)
  })
})
