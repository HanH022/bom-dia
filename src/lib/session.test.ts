import { describe, expect, it } from 'vitest'
import { removeFront, requeueFront } from './session'

describe('removeFront', () => {
  it('drops the first card', () => {
    expect(removeFront(['a', 'b', 'c'])).toEqual(['b', 'c'])
  })

  it('returns an empty queue when the last card is removed', () => {
    expect(removeFront(['a'])).toEqual([])
  })

  it('does not mutate the original queue', () => {
    const queue = ['a', 'b']
    removeFront(queue)
    expect(queue).toEqual(['a', 'b'])
  })
})

describe('requeueFront', () => {
  it('puts the card back after 3 other cards by default', () => {
    expect(requeueFront(['a', 'b', 'c', 'd', 'e'])).toEqual(['b', 'c', 'd', 'a', 'e'])
  })

  it('goes to the end when fewer than 3 other cards remain', () => {
    expect(requeueFront(['a', 'b', 'c'])).toEqual(['b', 'c', 'a'])
  })

  it('stays in place when it is the only card', () => {
    expect(requeueFront(['a'])).toEqual(['a'])
  })

  it('handles an empty queue', () => {
    expect(requeueFront([])).toEqual([])
  })

  it('accepts a custom gap', () => {
    expect(requeueFront(['a', 'b', 'c', 'd'], 1)).toEqual(['b', 'a', 'c', 'd'])
  })

  it('does not mutate the original queue', () => {
    const queue = ['a', 'b', 'c']
    requeueFront(queue)
    expect(queue).toEqual(['a', 'b', 'c'])
  })
})
