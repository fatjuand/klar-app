/**
 * Tests for timeline phase logic.
 * Validates that the correct phase and urgency is shown based on days remaining.
 */
import { describe, it, expect } from 'vitest'

function getPhase(daysRemaining: number) {
  if (daysRemaining > 60) return 'preparation'
  if (daysRemaining > 30) return 'active'
  if (daysRemaining > 7) return 'final'
  if (daysRemaining > 0) return 'countdown'
  return 'past'
}

function getUrgency(daysRemaining: number) {
  if (daysRemaining <= 0) return 'low'
  if (daysRemaining <= 3) return 'critical'
  if (daysRemaining <= 7) return 'high'
  if (daysRemaining <= 14) return 'high'
  if (daysRemaining <= 30) return 'medium'
  return 'low'
}

describe('Timeline Phases', () => {
  it('90 days = preparation phase', () => {
    expect(getPhase(90)).toBe('preparation')
  })

  it('61 days = preparation phase', () => {
    expect(getPhase(61)).toBe('preparation')
  })

  it('60 days = active phase', () => {
    expect(getPhase(60)).toBe('active')
  })

  it('31 days = active phase', () => {
    expect(getPhase(31)).toBe('active')
  })

  it('30 days = final phase', () => {
    expect(getPhase(30)).toBe('final')
  })

  it('8 days = final phase', () => {
    expect(getPhase(8)).toBe('final')
  })

  it('7 days = countdown phase', () => {
    expect(getPhase(7)).toBe('countdown')
  })

  it('1 day = countdown phase', () => {
    expect(getPhase(1)).toBe('countdown')
  })

  it('0 days = past', () => {
    expect(getPhase(0)).toBe('past')
  })

  it('-5 days = past', () => {
    expect(getPhase(-5)).toBe('past')
  })
})

describe('Timeline Urgency', () => {
  it('60+ days = low urgency', () => {
    expect(getUrgency(90)).toBe('low')
  })

  it('30 days = medium urgency', () => {
    expect(getUrgency(30)).toBe('medium')
  })

  it('14 days = high urgency', () => {
    expect(getUrgency(14)).toBe('high')
  })

  it('7 days = high urgency', () => {
    expect(getUrgency(7)).toBe('high')
  })

  it('3 days = critical urgency', () => {
    expect(getUrgency(3)).toBe('critical')
  })

  it('1 day = critical urgency', () => {
    expect(getUrgency(1)).toBe('critical')
  })

  it('0 days (past) = low urgency', () => {
    expect(getUrgency(0)).toBe('low')
  })
})
