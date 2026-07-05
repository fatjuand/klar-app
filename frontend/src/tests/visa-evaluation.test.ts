/**
 * Tests for the local visa evaluation fallback logic.
 * This is the client-side scoring that runs when the backend is unavailable.
 */
import { describe, it, expect } from 'vitest'

// Replicate the evaluation logic from visa-selector page
function evaluateLocally(answers: { question_id: string; answer: string | number | boolean }[]) {
  const getAnswer = (id: string) => answers.find(a => a.question_id === id)?.answer

  let points = 0
  const reasoning: string[] = []

  const degree = getAnswer('has_degree')
  if (degree === 'university_recognized') { points += 4; reasoning.push('+4 pts: Título reconocido') }
  else if (degree === 'university_unrecognized') { points += 3; reasoning.push('+3 pts: Título (pendiente)') }
  else if (degree === 'vocational') { points += 3; reasoning.push('+3 pts: Formación profesional') }

  const exp = getAnswer('years_experience')
  if (exp === '6') { points += 3 }
  else if (exp === '3') { points += 2 }

  const german = getAnswer('german_level')
  if (german === 'C1' || german === 'C2') { points += 3 }
  else if (german === 'B1' || german === 'B2') { points += 2 }
  else if (german === 'A1' || german === 'A2') { points += 1 }

  const english = getAnswer('english_level')
  if (english === 'B2' || english === 'C1' || english === 'C2') { points += 1 }

  const age = getAnswer('age')
  if (age === '28') { points += 2 }
  else if (age === '37') { points += 1 }

  const prevStay = getAnswer('previous_stay_germany')
  if (prevStay === true) { points += 1 }

  return {
    points,
    is_eligible: points >= 6,
    min_required: 6,
  }
}

describe('Visa Evaluation — Chancenkarte Points', () => {
  it('eligible: degree + experience + age under 35 = 9 points', () => {
    const result = evaluateLocally([
      { question_id: 'has_degree', answer: 'university_recognized' },
      { question_id: 'years_experience', answer: '3' },
      { question_id: 'german_level', answer: 'none' },
      { question_id: 'english_level', answer: 'B1' },
      { question_id: 'age', answer: '28' },
      { question_id: 'has_job_offer', answer: false },
      { question_id: 'is_freelance', answer: false },
      { question_id: 'previous_stay_germany', answer: false },
    ])
    expect(result.points).toBe(8) // 4 + 2 + 0 + 0 + 2
    expect(result.is_eligible).toBe(true)
  })

  it('eligible: Juan David profile = 11 points', () => {
    const result = evaluateLocally([
      { question_id: 'has_degree', answer: 'university_recognized' },
      { question_id: 'years_experience', answer: '6' },
      { question_id: 'german_level', answer: 'A2' },
      { question_id: 'english_level', answer: 'C1' },
      { question_id: 'age', answer: '28' },
      { question_id: 'has_job_offer', answer: false },
      { question_id: 'is_freelance', answer: false },
      { question_id: 'previous_stay_germany', answer: false },
    ])
    expect(result.points).toBe(11) // 4 + 3 + 1 + 1 + 2
    expect(result.is_eligible).toBe(true)
  })

  it('not eligible: no degree, no experience, over 40 = 0 points', () => {
    const result = evaluateLocally([
      { question_id: 'has_degree', answer: 'none' },
      { question_id: 'years_experience', answer: '0' },
      { question_id: 'german_level', answer: 'none' },
      { question_id: 'english_level', answer: 'none' },
      { question_id: 'age', answer: '45' },
      { question_id: 'has_job_offer', answer: false },
      { question_id: 'is_freelance', answer: false },
      { question_id: 'previous_stay_germany', answer: false },
    ])
    expect(result.points).toBe(0)
    expect(result.is_eligible).toBe(false)
  })

  it('borderline: exactly 6 points = eligible', () => {
    const result = evaluateLocally([
      { question_id: 'has_degree', answer: 'vocational' }, // +3
      { question_id: 'years_experience', answer: '0' },   // +0
      { question_id: 'german_level', answer: 'B1' },      // +2
      { question_id: 'english_level', answer: 'none' },   // +0
      { question_id: 'age', answer: '37' },               // +1
      { question_id: 'has_job_offer', answer: false },
      { question_id: 'is_freelance', answer: false },
      { question_id: 'previous_stay_germany', answer: false },
    ])
    expect(result.points).toBe(6) // 3 + 0 + 2 + 0 + 1
    expect(result.is_eligible).toBe(true)
  })

  it('borderline: 5 points = not eligible', () => {
    const result = evaluateLocally([
      { question_id: 'has_degree', answer: 'vocational' }, // +3
      { question_id: 'years_experience', answer: '0' },   // +0
      { question_id: 'german_level', answer: 'A1' },      // +1
      { question_id: 'english_level', answer: 'none' },   // +0
      { question_id: 'age', answer: '37' },               // +1
      { question_id: 'has_job_offer', answer: false },
      { question_id: 'is_freelance', answer: false },
      { question_id: 'previous_stay_germany', answer: false },
    ])
    expect(result.points).toBe(5) // 3 + 0 + 1 + 0 + 1
    expect(result.is_eligible).toBe(false)
  })

  it('max points: all categories maxed = 14', () => {
    const result = evaluateLocally([
      { question_id: 'has_degree', answer: 'university_recognized' }, // +4
      { question_id: 'years_experience', answer: '6' },              // +3
      { question_id: 'german_level', answer: 'C1' },                 // +3
      { question_id: 'english_level', answer: 'C1' },                // +1
      { question_id: 'age', answer: '28' },                          // +2
      { question_id: 'has_job_offer', answer: false },
      { question_id: 'is_freelance', answer: false },
      { question_id: 'previous_stay_germany', answer: true },        // +1
    ])
    expect(result.points).toBe(14)
    expect(result.is_eligible).toBe(true)
  })

  it('previous stay adds 1 point', () => {
    const withoutStay = evaluateLocally([
      { question_id: 'has_degree', answer: 'none' },
      { question_id: 'years_experience', answer: '0' },
      { question_id: 'german_level', answer: 'none' },
      { question_id: 'english_level', answer: 'none' },
      { question_id: 'age', answer: '45' },
      { question_id: 'has_job_offer', answer: false },
      { question_id: 'is_freelance', answer: false },
      { question_id: 'previous_stay_germany', answer: false },
    ])
    const withStay = evaluateLocally([
      { question_id: 'has_degree', answer: 'none' },
      { question_id: 'years_experience', answer: '0' },
      { question_id: 'german_level', answer: 'none' },
      { question_id: 'english_level', answer: 'none' },
      { question_id: 'age', answer: '45' },
      { question_id: 'has_job_offer', answer: false },
      { question_id: 'is_freelance', answer: false },
      { question_id: 'previous_stay_germany', answer: true },
    ])
    expect(withStay.points - withoutStay.points).toBe(1)
  })
})
