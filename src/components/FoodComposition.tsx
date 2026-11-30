import type { Food } from '@/lib/content';
const names: Record<string, { bn: string; en: string }> = {
  energy: { bn: 'শক্তি', en: 'Energy' },
  protein: { bn: 'প্রোটিন', en: 'Protein' },
  fat: { bn: 'চর্বি', en: 'Fat' },
  fibre: { bn: 'খাদ্যআঁশ', en: 'Dietary fibre' },
  iron: { bn: 'আয়রন', en: 'Iron' },
  calcium: { bn: 'ক্যালসিয়াম', en: 'Calcium' },
  'vitamin-a': { bn: 'ভিটামিন এ', en: 'Vitamin A' },
  'vitamin-c': { bn: 'ভিটামিন সি', en: 'Vitamin C' },
  folate: { bn: 'ফোলেট', en: 'Folate' },
  carbohydrate: { bn: 'উপলভ্য শর্করা', en: 'Available carbohydrate' },
};
const source =
  'https://www.fao.org/fileadmin/templates/food_composition/documents/FCT_10_2_14_final_version.pdf';
export function FoodComposition({ food, locale = 'bn' }: { food: Food; locale?: string }) {
  const en = locale === 'en';
  const known = food.nutrients.filter((n) => n.amount !== null);
  return (
    <section className="composition">
      <h3>{en ? 'Measured composition' : 'সারণির পুষ্টিমান'}</h3>
      {food.compositionMatchEn ? (
        <>
          <p>
            {en ? 'Matched entry' : 'মিল পাওয়া সারণির এন্ট্রি'}:{' '}
            <b>{en ? food.compositionMatchEn : food.compositionMatchBn}</b> ·{' '}
            {food.nutrients[0]?.basis}
          </p>
          {food.ediblePortionCoefficient !== null && (
            <p className="small">
              {en ? 'Edible portion coefficient' : 'ভোজ্য অংশের অনুপাত'}:{' '}
              {food.ediblePortionCoefficient}
            </p>
          )}
          {known.length ? (
            <dl className="composition-list">
              {known.map((item) => (
                <div key={item.nutrientSlug}>
                  <dt>
                    {
                      (names[item.nutrientSlug] || {
                        bn: item.nutrientSlug,
                        en: item.nutrientSlug,
                      })[en ? 'en' : 'bn']
                    }
                  </dt>
                  <dd>
                    {item.amount} {item.unit}{' '}
                    <a
                      href={source}
                      aria-label={
                        en
                          ? 'Source: Bangladesh Food Composition Table, 2013'
                          : 'উৎস: বাংলাদেশ খাদ্য উপাদান সারণি, ২০১৩'
                      }
                    >
                      FCT 2013 · {item.evidence[0]?.foodIdentifier}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p>
              {en
                ? 'No component values were available for this matched entry.'
                : 'এই মিলযুক্ত এন্ট্রিতে কোনো উপাদানের মান পাওয়া যায়নি।'}
            </p>
          )}
          <p className="small">
            {en
              ? 'Averages for same or similar descriptions; values are per 100 g fresh edible portion. Cultivars and preparation may differ.'
              : 'একই/সদৃশ বর্ণনার গড় মান; প্রতি ১০০ গ্রাম তাজা ভোজ্য অংশের জন্য। জাত ও প্রস্তুতিতে পার্থক্য হতে পারে।'}
          </p>
        </>
      ) : (
        <p className="callout">
          {en
            ? 'No matching table entry has been established. Values remain unverified.'
            : 'খাদ্য উপাদান সারণির মিলযুক্ত এন্ট্রি নির্ধারিত হয়নি। মান যাচাই বাকি।'}
        </p>
      )}
    </section>
  );
}
