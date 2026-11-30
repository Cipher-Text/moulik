'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { myths, foods, articles } from '@/lib/content';
import type { Food } from '@/lib/content';
import { categoryLabel } from '@/lib/labels';
export function BMI({ en = false }: { en?: boolean }) {
  const [h, H] = useState('');
  const [w, W] = useState('');
  const height = Number(h);
  const weight = Number(w);
  const bmi = height > 0 && weight > 0 ? weight / (height / 100) ** 2 : NaN;
  const valid =
    Number.isFinite(bmi) && height >= 100 && height <= 250 && weight >= 20 && weight <= 350;
  const bands: [string, string][] = [
    ['Underweight', 'ওজন কম'],
    ['Healthy range', 'স্বাভাবিক পরিসর'],
    ['Overweight', 'ওজন বেশি'],
    ['Obesity category', 'স্থূলতার শ্রেণি'],
  ];
  const bandIndex = bmi < 18.5 ? 0 : bmi < 25 ? 1 : bmi < 30 ? 2 : 3;
  const touched = h !== '' || w !== '';
  const hint = en
    ? 'Enter a height of 100–250 cm and weight of 20–350 kg.'
    : '১০০–২৫০ সেমি উচ্চতা ও ২০–৩৫০ কেজি ওজন লিখুন।';
  return (
    <div className="toolbox">
      <div className="fields">
        <label>
          {en ? 'Height (cm)' : 'উচ্চতা (সেমি)'}
          <input
            inputMode="decimal"
            type="number"
            min="100"
            max="250"
            value={h}
            aria-describedby="bmi-hint"
            onChange={(e) => H(e.target.value)}
          />
        </label>
        <label>
          {en ? 'Weight (kg)' : 'ওজন (কেজি)'}
          <input
            inputMode="decimal"
            type="number"
            min="20"
            max="350"
            value={w}
            aria-describedby="bmi-hint"
            onChange={(e) => W(e.target.value)}
          />
        </label>
      </div>
      <div role="status" aria-live="polite">
        {valid ? (
          <p className="result">
            <strong>{bmi.toFixed(1)}</strong> BMI · {bands[bandIndex][en ? 0 : 1]}
          </p>
        ) : (
          <p id="bmi-hint" className={touched ? 'field-hint is-active' : 'field-hint'}>
            {hint}
          </p>
        )}
      </div>
      <p className="small">
        {en
          ? 'Adult screening only; not a diagnosis. Not for children or pregnancy. South Asian public-health action points may differ from WHO adult categories. Values stay in this browser and are not saved.'
          : 'শুধু প্রাপ্তবয়স্কদের প্রাথমিক স্ক্রিনিং; রোগনির্ণয় নয়। শিশু বা গর্ভাবস্থার জন্য নয়। দক্ষিণ এশীয় জনস্বাস্থ্য পদক্ষেপের সীমা WHO শ্রেণি থেকে আলাদা হতে পারে। তথ্য এই ব্রাউজারেই থাকে, সংরক্ষণ বা পাঠানো হয় না।'}{' '}
        <a href="https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight">WHO</a>
      </p>
    </div>
  );
}
const englishQuiz = [
  [
    'Can pure honey be identified by dropping it in water?',
    'No. Water behaviour cannot reliably verify honey purity.',
  ],
  ['Does bright turmeric prove purity?', 'No. Colour cannot prove purity or safety.'],
  ['Is natural food always safe?', 'No. Natural foods may still contain hazards.'],
  [
    'Does an expiry date tell you everything about a packaged food?',
    'No. Check ingredients, allergens, batch and storage too.',
  ],
  [
    'Does boiling milk remove every food safety risk?',
    'No. Safe sourcing and storage still matter.',
  ],
  ['Can one food cure diabetes?', 'No. No single food cures a disease.'],
  ['Is cooked food safe if left out for a long time?', 'No. Cool and store cooked food safely.'],
  [
    'Is it safe to use one knife for raw fish and vegetables?',
    'No. Cross-contamination can spread germs.',
  ],
  [
    'Does a higher price prove a food is better?',
    'No. Price alone does not establish safety or quality.',
  ],
  [
    'Does the package date alone cover storage after opening?',
    'No. Follow after-opening storage instructions.',
  ],
  ['Can peanut allergy be serious?', 'Yes. Allergy can cause a serious reaction.'],
  ['Does washing hands help make food safer?', 'Yes. Handwashing is a key food safety practice.'],
];
export function Quiz({ en = false }: { en?: boolean }) {
  const [i, I] = useState(0);
  const [answer, A] = useState<boolean | null>(null);
  const [score, S] = useState(0);
  const [done, D] = useState(false);
  const nextRef = useRef<HTMLButtonElement>(null);
  const m = myths.slice(0, 12);
  const item = m[i];
  const total = m.length;

  useEffect(() => {
    if (answer !== null) nextRef.current?.focus();
  }, [answer]);

  if (done) {
    const ratio = score / total;
    const message = en
      ? ratio >= 0.75
        ? 'Great work. You spot most common food myths.'
        : 'A good start. Re-read the explanations and try again.'
      : ratio >= 0.75
        ? 'চমৎকার! বেশিরভাগ প্রচলিত ভুল ধারণা আপনি ধরতে পারেন।'
        : 'ভালো শুরু। ব্যাখ্যাগুলো আবার পড়ে চেষ্টা করুন।';
    return (
      <div className="toolbox quiz-done" role="status">
        <p className="eyebrow">{en ? 'RESULT' : 'ফলাফল'}</p>
        <p className="result">
          <strong>
            {score}/{total}
          </strong>{' '}
          {en ? 'correct' : 'সঠিক'}
        </p>
        <p>{message}</p>
        <button
          type="button"
          onClick={() => {
            I(0);
            A(null);
            S(0);
            D(false);
          }}
        >
          {en ? 'Try again' : 'আবার খেলুন'}
        </button>
      </div>
    );
  }

  const correct = answer !== null && answer === item.truth;
  const explanation = en ? englishQuiz[i][1] : item.a;
  return (
    <div className="toolbox">
      <p className="eyebrow">{en ? `QUESTION ${i + 1} OF ${total}` : `প্রশ্ন ${i + 1} / ${total}`}</p>
      <progress className="quiz-progress" max={total} value={i + (answer === null ? 0 : 1)}>
        {i + 1}/{total}
      </progress>
      <h3>{en ? englishQuiz[i][0] : item.q}</h3>
      {answer === null ? (
        <div className="actions">
          <button type="button" onClick={() => A(true)}>
            {en ? 'True' : 'সত্য'}
          </button>
          <button type="button" onClick={() => A(false)}>
            {en ? 'False' : 'মিথ্যা'}
          </button>
        </div>
      ) : (
        <>
          <div className={`answer ${correct ? 'is-correct' : 'is-wrong'}`} role="status">
            <strong>
              {correct ? '✓ ' : '✗ '}
              {correct ? (en ? 'Correct' : 'সঠিক') : en ? 'Not quite' : 'ঠিক হয়নি'}
            </strong>
            <p>{explanation}</p>
          </div>
          <button
            type="button"
            ref={nextRef}
            onClick={() => {
              if (correct) S(score + 1);
              if (i + 1 === total) D(true);
              else {
                I(i + 1);
                A(null);
              }
            }}
          >
            {i + 1 === total ? (en ? 'See result' : 'ফলাফল দেখুন') : en ? 'Next' : 'পরের প্রশ্ন'}
          </button>
        </>
      )}
    </div>
  );
}
const plateGroups = [
  {
    id: 'grain',
    label: ['Grain', 'ভাত ও শস্য'],
    options: [
      ['Rice', 'ভাত'],
      ['Flatbread', 'রুটি'],
    ],
  },
  {
    id: 'protein',
    label: ['Protein', 'প্রোটিন'],
    options: [
      ['Fish', 'মাছ'],
      ['Egg', 'ডিম'],
      ['Dal', 'ডাল'],
    ],
  },
  {
    id: 'veg',
    label: ['Vegetables', 'সবজি'],
    options: [
      ['Seasonal vegetables', 'মৌসুমি সবজি'],
      ['Leafy greens', 'শাক'],
    ],
  },
  {
    id: 'fruit',
    label: ['Fruit', 'ফল'],
    options: [
      ['Guava', 'পেয়ারা'],
      ['Banana', 'কলা'],
      ['Papaya', 'পেঁপে'],
    ],
  },
] as const;
export function Plate({ en = false }: { en?: boolean }) {
  const lang = en ? 0 : 1;
  const [picked, P] = useState<Record<string, number>>({ grain: 0, protein: 0, veg: 0, fruit: 0 });
  const [copied, C] = useState(false);
  const names = plateGroups.map((g) => g.options[picked[g.id]][lang]);
  const summary = `${names.join(', ')} — ${en ? 'Moulik' : 'মৌলিক'}`;
  return (
    <div className="plate-tool">
      <div
        className="plate"
        role="img"
        aria-label={`${en ? 'Selected plate' : 'নির্বাচিত খাবারের প্লেট'}: ${names.join(', ')}`}
      >
        {names.map((name, k) => (
          <span key={plateGroups[k].id} aria-hidden="true">
            {name}
          </span>
        ))}
      </div>
      <div>
        <div className="fields">
          {plateGroups.map((g) => (
            <label key={g.id}>
              {g.label[lang]}
              <select
                value={picked[g.id]}
                onChange={(e) => {
                  P({ ...picked, [g.id]: Number(e.target.value) });
                  C(false);
                }}
              >
                {g.options.map((o, k) => (
                  <option key={o[0]} value={k}>
                    {o[lang]}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <p className="small">
          {en
            ? 'This sample plate is for thinking about variety. Nutrient totals are not shown because no source-matched components are available.'
            : 'এই নমুনা প্লেটটি বৈচিত্র্য নিয়ে ভাবার জন্য। উৎস-মিলযুক্ত উপাদান না থাকায় পুষ্টির মোট হিসাব দেখানো হচ্ছে না।'}
        </p>
        <div className="actions">
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(summary).then(
                () => C(true),
                () => C(false),
              );
            }}
          >
            {en ? 'Copy plate description' : 'প্লেটের বিবরণ কপি করুন'}
          </button>
          <span className="small" role="status" aria-live="polite">
            {copied ? (en ? 'Copied ✓' : 'কপি হয়েছে ✓') : ''}
          </span>
        </div>
      </div>
    </div>
  );
}
export function Compare({ en = false }: { en?: boolean }) {
  const [selected, S] = useState([
    foods.find((f) => f.slug === 'guava')!.slug,
    foods.find((f) => f.slug === 'banana')!.slug,
    foods.find((f) => f.slug === 'papaya')!.slug,
  ]);
  const chosen = selected.map((slug) => foods.find((f) => f.slug === slug)!);
  const keys = [
    'energy',
    'protein',
    'fat',
    'carbohydrate',
    'fibre',
    'calcium',
    'iron',
    'vitamin-a',
    'folate',
    'vitamin-c',
  ];
  const labels: Record<string, [string, string]> = {
    energy: ['শক্তি', 'Energy'],
    protein: ['প্রোটিন', 'Protein'],
    fat: ['চর্বি', 'Fat'],
    carbohydrate: ['উপলভ্য শর্করা', 'Available carbohydrate'],
    fibre: ['খাদ্যআঁশ', 'Dietary fibre'],
    calcium: ['ক্যালসিয়াম', 'Calcium'],
    iron: ['আয়রন', 'Iron'],
    'vitamin-a': ['ভিটামিন এ', 'Vitamin A'],
    folate: ['ফোলেট', 'Folate'],
    'vitamin-c': ['ভিটামিন সি', 'Vitamin C'],
  };
  return (
    <div className="toolbox">
      <div className="fields">
        {selected.map((value, i) => (
          <label key={i}>
            {en ? `Food ${i + 1}` : `খাবার ${i + 1}`}
            <select
              value={value}
              onChange={(e) => S((old) => old.map((x, j) => (j === i ? e.target.value : x)))}
            >
              {foods.map((f) => (
                <option value={f.slug} key={f.id}>
                  {en ? f.en : f.bn}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <p className="small">
        {en
          ? 'Values are aligned only where a cited food-table entry and the same per-100-g edible, fresh-weight basis exist. Exact cultivar and preparation are shown in each column.'
          : 'শুধু উদ্ধৃত সারণির এন্ট্রি ও একই প্রতি ১০০ গ্রাম তাজা ভোজ্য-অংশের ভিত্তি থাকলেই মান পাশাপাশি দেখানো হয়। জাত ও প্রস্তুতি প্রতিটি কলামে উল্লেখিত।'}
      </p>
      <div className="compare-table-wrap">
        <table className="compare-table">
          <thead>
            <tr>
              <th>{en ? 'Component' : 'উপাদান'}</th>
              {chosen.map((f, i) => (
                <th key={i}>
                  {en ? f.en : f.bn}
                  {f.compositionMatchEn && (
                    <small>{en ? f.compositionMatchEn : f.compositionMatchBn}</small>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {keys.map((key) => (
              <tr key={key}>
                <th>{labels[key][en ? 1 : 0]}</th>
                {chosen.map((f, i) => {
                  const item = f.nutrients.find((n) => n.nutrientSlug === key);
                  return (
                    <td key={i}>
                      {item?.amount !== null && item?.amount !== undefined
                        ? `${item.amount} ${item.unit}`
                        : item?.status === 'not-reported'
                          ? en
                            ? 'Not reported'
                            : 'সারণিতে নেই'
                          : en
                            ? 'Not verified'
                            : 'যাচাই হয়নি'}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="small">
        {en
          ? 'Unknown values are not zero. Numeric values cite the Bangladesh Food Composition Table and apply only to the matched entry.'
          : 'অজানা মান শূন্য নয়। সংখ্যাগত মান বাংলাদেশ খাদ্য উপাদান সারণির উদ্ধৃত এন্ট্রির জন্যই প্রযোজ্য।'}
      </p>
    </div>
  );
}
const labelParts = [
  {
    id: 'ingredients',
    name: ['Ingredients & allergens', 'উপাদান ও অ্যালার্জেন'],
    note: [
      'Read the ingredient list and the allergen statement before buying.',
      'কেনার আগে উপাদানের তালিকা ও অ্যালার্জেন-সতর্কতা পড়ুন।',
    ],
  },
  {
    id: 'nutrition',
    name: ['Nutrition facts', 'পুষ্টি তথ্য'],
    note: [
      'Compare values per 100 g or per serving, and check the stated serving size.',
      'প্রতি ১০০ গ্রাম বা প্রতি পরিবেশনের মান মিলিয়ে দেখুন এবং পরিবেশনের মাপ দেখুন।',
    ],
  },
  {
    id: 'producer',
    name: ['Producer & batch', 'উৎপাদক ও ব্যাচ'],
    note: [
      'The producer and batch code help trace the product if there is a problem.',
      'সমস্যা হলে উৎপাদক ও ব্যাচ কোড দিয়ে পণ্য শনাক্ত করা যায়।',
    ],
  },
  {
    id: 'dates',
    name: ['Dates & storage', 'তারিখ ও সংরক্ষণ'],
    note: [
      'Check the date and the storage instructions, including those for after opening.',
      'তারিখ ও সংরক্ষণ নির্দেশ দেখুন, প্যাকেট খোলার পরের নির্দেশও।',
    ],
  },
] as const;
export function LabelExplorer({ en = false }: { en?: boolean }) {
  const lang = en ? 0 : 1;
  const [active, A] = useState<string>('ingredients');
  const part = labelParts.find((x) => x.id === active) ?? labelParts[0];
  const rows: [string, string, string][] = [
    ['ingredients', 'Ingredients: lentils', 'উপাদান: মসুর ডাল'],
    ['nutrition', 'Net weight: sample', 'নেট ওজন: নমুনা'],
    [
      'producer',
      'Producer: fictional example · Batch: SAMPLE-01',
      'উৎপাদক: কাল্পনিক উদাহরণ · ব্যাচ: SAMPLE-01',
    ],
    ['dates', 'Dates: see the pack', 'তারিখ: প্যাকেটের গায়ে দেখুন'],
  ];
  return (
    <div className="labeldemo">
      <div className="package">
        <b>{en ? 'Sample · Red lentils' : 'নমুনা · মসুর ডাল'}</b>
        <p className="small">{en ? 'An example pack label' : 'উদাহরণস্বরূপ প্যাকেটের লেবেল'}</p>
        <hr />
        {rows.map(([id, e, b]) => (
          <p key={id} className={id === active ? 'label-row is-active' : 'label-row'}>
            {lang === 0 ? e : b}
          </p>
        ))}
      </div>
      <div>
        <p>
          <b>{en ? 'Fictional label for learning only' : 'শুধু শিক্ষামূলক কাল্পনিক লেবেল'}</b>
        </p>
        <div className="actions" role="group" aria-label={en ? 'Label sections' : 'লেবেলের অংশ'}>
          {labelParts.map((x) => (
            <button
              type="button"
              key={x.id}
              aria-pressed={active === x.id}
              className="chip"
              onClick={() => A(x.id)}
            >
              {x.name[lang]}
            </button>
          ))}
        </div>
        <div className="answer" role="status" aria-live="polite">
          <strong>{part.name[lang]}</strong>
          <p>{part.note[lang]}</p>
          <p className="small">
            {en
              ? 'Always read the real pack. No real brand or product claim is made here.'
              : 'আসল প্যাকেটের তথ্য পড়ুন। এখানে কোনো বাস্তব ব্র্যান্ড বা পণ্যের দাবি নেই।'}
          </p>
        </div>
      </div>
    </div>
  );
}
export function FoodSearch({ locale = 'bn' }: { locale?: string }) {
  const [q, Q] = useState('');
  const rows = [
    ...foods.map((f) => ({
      title: locale === 'en' ? f.en : f.bn,
      terms: `${f.bn} ${f.en} ${f.slug} ${f.aliases.join(' ')}`,
      href: `/${locale}/foods/${f.slug}/`,
      type: locale === 'en' ? 'Food' : 'খাবার',
    })),
    ...articles.map((a) => ({
      title: locale === 'en' ? a.en : a.bn,
      terms: `${a.bn} ${a.en} ${a.slug}`,
      href: `/${locale}/articles/${a.slug}/`,
      type: locale === 'en' ? 'Article' : 'লেখা',
    })),
    {
      title: locale === 'en' ? 'Food safety' : 'খাদ্য নিরাপত্তা',
      terms: 'food safety নিরাপত্তা',
      href: `/${locale}/safety/`,
      type: locale === 'en' ? 'Guide' : 'গাইড',
    },
  ];
  const filtered = q.trim()
    ? rows
        .filter((r) => r.terms.toLocaleLowerCase().includes(q.trim().toLocaleLowerCase()))
        .slice(0, 8)
    : [];
  return (
    <div>
      <label className="eyebrow" htmlFor="moulik-search">
        {locale === 'en' ? 'SEARCH FOOD & GUIDES' : 'খাবার ও গাইড খুঁজুন'}
      </label>
      <input
        id="moulik-search"
        className="search"
        type="search"
        placeholder={locale === 'en' ? 'Try guava, fish, dal…' : 'যেমন: পেয়ারা, মাছ, ডাল…'}
        value={q}
        onChange={(e) => Q(e.target.value)}
      />
      <div className="search-results" aria-live="polite">
        {q && filtered.length === 0 && (
          <p>
            {locale === 'en' ? 'No matches. Try another word.' : 'মিল পাওয়া যায়নি। অন্য শব্দ লিখুন।'}
          </p>
        )}
        {filtered.map((r) => (
          <Link className="tile" key={r.href} href={r.href}>
            <span className="tag">{r.type}</span>
            <h3>{r.title} →</h3>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function FoodCatalog({ locale = 'bn' }: { locale?: string }) {
  const [category, C] = useState('all');
  const [query, Q] = useState('');
  const categories = Array.from(new Set(foods.map((f) => f.category)));
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('category');
    if (requested && foods.some((food) => food.category === requested)) C(requested);
  }, []);
  const visible = foods.filter(
    (f) =>
      (category === 'all' || f.category === category) &&
      (!query ||
        `${f.bn} ${f.en} ${f.slug} ${f.aliases.join(' ')}`
          .toLocaleLowerCase()
          .includes(query.toLocaleLowerCase())),
  );
  return (
    <>
      <div className="catalog-controls">
        <label>
          {locale === 'en' ? 'Search foods' : 'খাবার খুঁজুন'}
          <input
            className="search"
            type="search"
            value={query}
            onChange={(e) => Q(e.target.value)}
            placeholder={locale === 'en' ? 'Search by name' : 'নাম দিয়ে খুঁজুন'}
          />
        </label>
        <label>
          {locale === 'en' ? 'Category' : 'ধরন'}
          <select value={category} onChange={(e) => C(e.target.value)}>
            <option value="all">{locale === 'en' ? 'All categories' : 'সব ধরন'}</option>
            {categories.map((x) => (
              <option key={x} value={x}>
                {categoryLabel(x, locale === 'en')}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="small" aria-live="polite">
        {visible.length} {locale === 'en' ? 'foods' : 'টি খাবার'}
      </p>
      <div className="food-grid">
        {visible.map((f) => (
          <Link className="food-card" key={f.id} href={`/${locale}/foods/${f.slug}/`}>
            <img src={f.image} alt="" />
            <div>
              <span className="tag">{categoryLabel(f.category, locale === 'en')}</span>
              <h3>{locale === 'en' ? f.en : f.bn}</h3>
              <p className="small">{locale === 'en' ? f.descriptionEn : f.descriptionBn}</p>
            </div>
          </Link>
        ))}
      </div>
      {visible.length === 0 && (
        <p className="callout">
          {locale === 'en'
            ? 'No foods match. Clear the search or choose another category.'
            : 'মিল পাওয়া যায়নি। খোঁজার শব্দ মুছুন বা অন্য ধরন বাছুন।'}
        </p>
      )}
    </>
  );
}

export function NutrientConceptMap({
  locale = 'bn',
  values = [],
}: {
  locale?: string;
  values?: Food['nutrients'];
}) {
  const [active, A] = useState('');
  const concepts = [
    [
      'energy',
      'শক্তি',
      'Energy',
      'খাদ্য থেকে শক্তির সাধারণ ধারণা।',
      'A general guide to energy in foods.',
    ],
    [
      'protein',
      'প্রোটিন',
      'Protein',
      'প্রোটিনের ভূমিকা ও খাদ্যভিত্তিক তথ্য দেখুন।',
      'Explore protein roles and food-specific data.',
    ],
    [
      'fat',
      'চর্বি',
      'Fat',
      'খাদ্যে চর্বির সাধারণ ভূমিকা সম্পর্কে পড়ুন।',
      'Read about the general role of fat in food.',
    ],
    [
      'carbohydrate',
      'শর্করা',
      'Carbohydrate',
      'উপলভ্য শর্করা সম্পর্কে সাধারণ ধারণা দেখুন।',
      'Explore available carbohydrate concepts.',
    ],
    [
      'fibre',
      'খাদ্যআঁশ',
      'Dietary fibre',
      'আঁশ সম্পর্কে সাধারণ ধারণা ও যাচাই-সীমা জানুন।',
      'Explore dietary fibre concepts and evidence limits.',
    ],
    [
      'iron',
      'আয়রন',
      'Iron',
      'আয়রনের সাধারণ জৈবিক ভূমিকা পড়ুন।',
      'Read about iron’s general biological role.',
    ],
    [
      'calcium',
      'ক্যালসিয়াম',
      'Calcium',
      'ক্যালসিয়ামের সাধারণ ভূমিকা সম্পর্কে জানুন।',
      'Learn about calcium’s general role.',
    ],
    [
      'vitamin-a',
      'ভিটামিন এ',
      'Vitamin A',
      'ভিটামিন এ সম্পর্কে সাধারণ ধারণা দেখুন।',
      'Explore general information on vitamin A.',
    ],
    [
      'vitamin-c',
      'ভিটামিন সি',
      'Vitamin C',
      'ভিটামিন সি সম্পর্কে সাধারণ ধারণা দেখুন।',
      'Explore general information on vitamin C.',
    ],
    [
      'folate',
      'ফোলেট',
      'Folate',
      'ফোলেট সম্পর্কে সাধারণ ধারণা দেখুন।',
      'Explore general information on folate.',
    ],
  ];
  const n = concepts.find((x) => x[0] === active);
  const value = values.find((x) => x.nutrientSlug === active);
  return (
    <div className="nutrient-map">
      <p className="small">
        {locale === 'en'
          ? 'Open a nutrient concept. Only values matched to an exact table entry are shown as food-specific evidence.'
          : 'পুষ্টি-ধারণা খুলুন। নির্দিষ্ট সারণি-এন্ট্রির সঙ্গে মেলা মানই শুধু খাবারভিত্তিক তথ্য হিসেবে দেখানো হয়।'}
      </p>
      <div className="nutrient-points">
        {concepts.map(([id, bn, en]) => (
          <button
            type="button"
            className="chip"
            key={id}
            aria-pressed={active === id}
            onClick={() => A(active === id ? '' : id)}
          >
            {locale === 'en' ? en : bn}
          </button>
        ))}
      </div>
      {n && (
        <div className="answer">
          <h3>{locale === 'en' ? n[2] : n[1]}</h3>
          <p>{locale === 'en' ? n[4] : n[3]}</p>
          {value?.amount !== null && value?.amount !== undefined ? (
            <p>
              <b>
                {locale === 'en' ? 'Matched table value: ' : 'মিলযুক্ত সারণি-মান: '}
                {value.amount} {value.unit}
              </b>{' '}
              · {value.basis} ·{' '}
              <a href="https://www.fao.org/fileadmin/templates/food_composition/documents/FCT_10_2_14_final_version.pdf">
                FCT 2013 · {value.evidence[0]?.foodIdentifier}
              </a>
            </p>
          ) : (
            <p className="small">
              {value?.status === 'not-reported'
                ? locale === 'en'
                  ? 'No value reported for this component in the matched table entry.'
                  : 'মিলযুক্ত এন্ট্রিতে এই উপাদানের মান দেওয়া নেই।'
                : locale === 'en'
                  ? 'Food-specific value not yet verified.'
                  : 'খাবারভিত্তিক মান যাচাই চলছে।'}
            </p>
          )}
          <Link href={`/${locale}/nutrients/${n[0]}/`}>
            {locale === 'en' ? 'Open nutrient guide' : 'পুষ্টি গাইড দেখুন'} →
          </Link>
        </div>
      )}
    </div>
  );
}
