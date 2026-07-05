/**
 * Tests for localStorage hook utility functions.
 */
import { describe, it, expect, beforeEach } from 'vitest'

// Test the serialization logic directly
describe('localStorage serialization', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('stores and retrieves a string value', () => {
    localStorage.setItem('test_key', JSON.stringify('hello'))
    const value = JSON.parse(localStorage.getItem('test_key')!)
    expect(value).toBe('hello')
  })

  it('stores and retrieves a number', () => {
    localStorage.setItem('test_key', JSON.stringify(42))
    const value = JSON.parse(localStorage.getItem('test_key')!)
    expect(value).toBe(42)
  })

  it('stores and retrieves an array (for Set serialization)', () => {
    const set = new Set([1, 3, 5, 8])
    localStorage.setItem('test_set', JSON.stringify(Array.from(set)))
    const stored = JSON.parse(localStorage.getItem('test_set')!)
    const restored = new Set(stored)
    expect(restored.has(1)).toBe(true)
    expect(restored.has(3)).toBe(true)
    expect(restored.has(5)).toBe(true)
    expect(restored.has(8)).toBe(true)
    expect(restored.has(2)).toBe(false)
    expect(restored.size).toBe(4)
  })

  it('stores and retrieves a complex object (visa result)', () => {
    const visaResult = {
      primary: {
        visa_type: 'chancenkarte',
        visa_name: 'Chancenkarte (Opportunity Card)',
        score: 11,
        min_score_required: 6,
        is_eligible: true,
      },
      total_points: 11,
      country_target: 'DE',
    }
    localStorage.setItem('klar_visa_result', JSON.stringify(visaResult))
    const stored = JSON.parse(localStorage.getItem('klar_visa_result')!)
    expect(stored.primary.score).toBe(11)
    expect(stored.primary.is_eligible).toBe(true)
    expect(stored.total_points).toBe(11)
  })

  it('returns null for non-existent key', () => {
    const value = localStorage.getItem('nonexistent')
    expect(value).toBeNull()
  })

  it('handles empty Set correctly', () => {
    const emptySet = new Set<number>()
    localStorage.setItem('test_empty', JSON.stringify(Array.from(emptySet)))
    const stored = JSON.parse(localStorage.getItem('test_empty')!)
    expect(stored).toEqual([])
    expect(new Set(stored).size).toBe(0)
  })
})
