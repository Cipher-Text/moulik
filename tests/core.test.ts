import { describe, it, expect } from 'vitest';
import { bmi, convertServing, scoreQuiz } from '../src/lib/nutrition';
import { FoodSchema, foods } from '../src/lib/content';
describe('nutrition helpers', () => {
  it('calculates BMI and rejects edge inputs', () => {
    expect(bmi(170, 53.465)).toBeCloseTo(18.5, 1);
    expect(bmi(170, 72.25)).toBeCloseTo(25, 10);
    expect(bmi(80, 20)).toBeNull();
  });
  it('converts only known values', () => {
    expect(convertServing({ amount: 10, unit: 'g', basis: '100 g' }, 100, 50).amount).toBe(5);
    expect(convertServing({ amount: null, unit: 'g', basis: '100 g' }, 100, 50).amount).toBeNull();
  });
  it('validates food and scores quiz', () => {
    expect(FoodSchema.safeParse(foods[0]).success).toBe(true);
    expect(scoreQuiz([true, false, true], [true, true, true])).toBe(2);
  });
});
