import { it, expect } from 'vitest';
import { foods, FoodSchema, contentSources, articles, myths } from '../src/lib/content';
import { articleGuides } from '../src/data/article-guides';
it('validates rich food records and distinguishes verified from unknown values', () => {
  for (const food of foods) {
    expect(FoodSchema.safeParse(food).success).toBe(true);
    expect(food.nutrients).toHaveLength(10);
    for (const value of food.nutrients) {
      if (value.amount !== null) {
        expect(value.status).toBe('verified');
        expect(value.basis).toBe('per 100 g edible portion, fresh weight');
        expect(
          value.evidence.some((e) => contentSources.some((source) => source.id === e.sourceId)),
        ).toBe(true);
      } else expect(['not-reported', 'not-verified']).toContain(value.status);
    }
    expect(food.reviewStatus).toBe('editorial-draft');
    expect(food.reviewedAt).toBeNull();
  }
  expect(new Set(foods.map((f) => f.slug)).size).toBe(foods.length);
  expect(foods.length).toBeGreaterThanOrEqual(30);
});
it('uses exact FCT identifiers for matched fruit entries', () => {
  for (const slug of ['guava', 'banana', 'amla', 'amra', 'jackfruit', 'papaya']) {
    const food = foods.find((f) => f.slug === slug)!;
    expect(food.compositionMatchEn).toBeTruthy();
    expect(food.servings[0]?.grams).toBe(100);
    expect(food.nutrients.some((n) => n.amount !== null)).toBe(true);
  }
  expect(foods.find((f) => f.slug === 'mango')?.nutrients.every((n) => n.amount === null)).toBe(
    true,
  );
});
it('ships distinct bilingual article guides with valid source and food relations', () => {
  expect(articleGuides).toHaveLength(articles.length);
  expect(new Set(articleGuides.map((a) => a.sections.map((s) => s.bodyBn).join(' '))).size).toBe(
    articles.length,
  );
  for (const guide of articleGuides) {
    expect(
      guide.sections.every((s) => s.bodyBn.length > 50 && s.bodyEn.length > 50),
      guide.slug + ' section length',
    ).toBe(true);
    expect(
      guide.sourceIds.every((id) => contentSources.some((source) => source.id === id)),
      guide.slug + ' source relation',
    ).toBe(true);
    expect(
      guide.relatedFoodSlugs.every((slug) => foods.some((food) => food.slug === slug)),
      guide.slug + ' food relation',
    ).toBe(true);
  }
});

it('keeps each myth-quiz answer key consistent with its explanation', () => {
  expect(myths.length).toBeGreaterThanOrEqual(12);
  for (const myth of myths) {
    expect(typeof myth.truth).toBe('boolean');
    if (myth.a.startsWith('হ্যাঁ')) expect(myth.truth).toBe(true);
    if (myth.a.startsWith('না')) expect(myth.truth).toBe(false);
  }
});
