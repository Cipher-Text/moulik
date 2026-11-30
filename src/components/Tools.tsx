'use client';
import { useEffect, useState } from 'react';
import { myths, foods, articles } from '@/lib/content';
import type { Food } from '@/lib/content';
export function BMI({ en = false }: { en?: boolean }) {
  const [h, H] = useState(''),
    [w, W] = useState('');
  const height = Number(h),
    weight = Number(w),
    bmi = height > 0 && weight > 0 ? weight / (height / 100) ** 2 : NaN;
  const valid =
    Number.isFinite(bmi) && height >= 100 && height <= 250 && weight >= 20 && weight <= 350;
  const band = valid
    ? bmi < 18.5
      ? 'Underweight'
      : bmi < 25
        ? 'Healthy range'
        : bmi < 30
          ? 'Overweight'
          : 'Obesity category'
    : '';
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
            onChange={(e) => W(e.target.value)}
          />
        </label>
      </div>
      {valid ? (
        <p className="result">
          <strong>{bmi.toFixed(1)}</strong> BMI · {band}
        </p>
      ) : (
        <p>
          {en
            ? 'Enter a height of 100–250 cm and weight of 20–350 kg.'
            : '১০০–২৫০ সেমি উচ্চতা ও ২০–৩৫০ কেজি ওজন লিখুন।'}
        </p>
      )}
      <p className="small">
        {en
          ? 'Adult screening only; not a diagnosis. Not for children or pregnancy. South Asian public-health action points may differ from WHO adult categories. Values stay in this browser and are not saved.'
          : 'শুধু প্রাপ্তবয়স্কদের প্রাথমিক স্ক্রিনিং; রোগনির্ণয় নয়। শিশু বা গর্ভাবস্থার জন্য নয়। দক্ষিণ এশীয় জনস্বাস্থ্য পদক্ষেপের সীমা WHO শ্রেণি থেকে আলাদা হতে পারে। তথ্য এই ব্রাউজারেই থাকে, সংরক্ষণ বা পাঠানো হয় না।'}{' '}
        <a href="https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight">WHO</a>
      </p>
    </div>
  );
}
export function Quiz({ en = false }: { en?: boolean }) {
  const [i, I] = useState(0),
    [answer, A] = useState<boolean | null>(null),
    [score, S] = useState(0),
    [done, D] = useState(false);
  const m = myths.slice(0, 12),
    item = m[i];
  const englishQuestions = [
    'Can pure honey be identified by dropping it in water?',
    'Does bright turmeric prove purity?',
    'Is natural food always safe?',
    'Does an expiry date tell you everything about a packaged food?',
    'Does boiling milk remove every food safety risk?',
    'Can one food cure diabetes?',
    'Is cooked food safe if left out for a long time?',
    'Is it safe to use one knife for raw fish and vegetables?',
    'Does a higher price prove a food is better?',
    'Does the package date alone cover storage after opening?',
    'Can peanut allergy be serious?',
    'Does washing hands help make food safer?',
  ];
  if (done)
    return (
      <div className="toolbox">
        <h3>{en ? 'Finished' : 'শেষ করেছেন'}</h3>
        <p>
          {en ? 'Correct answers' : 'সঠিক উত্তর'}: {score}/{m.length}
        </p>
        <button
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
  return (
    <div className="toolbox">
      <p className="eyebrow">
        {en ? `QUESTION ${i + 1} OF ${m.length}` : `প্রশ্ন ${i + 1} / ${m.length}`}
      </p>
      <h3>{en ? englishQuestions[i] : item.q}</h3>
      {answer === null ? (
        <div className="actions">
          <button onClick={() => A(true)}>{en ? 'True' : 'সত্য'}</button>
          <button onClick={() => A(false)}>{en ? 'False' : 'মিথ্যা'}</button>
        </div>
      ) : (
        <>
          <p className="answer">
            {answer === false ? '✓' : '·'}{' '}
            {en
              ? [
                  'No. Water behaviour cannot reliably verify honey purity.',
                  'No. Colour cannot prove purity or safety.',
                  'No. Natural foods may still contain hazards.',
                  'No. Check ingredients, allergens, batch and storage too.',
                  'No. Safe sourcing and storage still matter.',
                  'No. No single food cures a disease.',
                  'No. Cool and store cooked food safely.',
                  'No. Cross-contamination can spread germs.',
                  'No. Price alone does not establish safety or quality.',
                  'No. Follow after-opening storage instructions.',
                  'Yes. Allergy can cause a serious reaction.',
                  'Yes. Handwashing is a key food safety practice.',
                ][i]
              : item.a}
          </p>
          <button
            onClick={() => {
              if (answer === false) S(score + 1);
              if (i + 1 === m.length) D(true);
              else {
                I(i + 1);
                A(null);
              }
            }}
          >
            {en ? 'Next' : 'পরের প্রশ্ন'}
          </button>
        </>
      )}
    </div>
  );
}
export function Plate() {
  const [grain, G] = useState('ভাত'),
    [protein, P] = useState('মাছ'),
    [veg, V] = useState('মৌসুমি সবজি'),
    [fruit, F] = useState('পেয়ারা');
  return (
    <div className="plate-tool">
      <div className="plate" aria-label="নির্বাচিত খাবারের প্লেট">
        <span>{grain}</span>
        <span>{protein}</span>
        <span>{veg}</span>
        <span>{fruit}</span>
      </div>
      <div className="fields">
        {(
          [
            { value: grain, set: G, options: ['ভাত', 'রুটি'] },
            { value: protein, set: P, options: ['মাছ', 'ডিম', 'ডাল'] },
            { value: veg, set: V, options: ['মৌসুমি সবজি', 'শাক'] },
            { value: fruit, set: F, options: ['পেয়ারা', 'কলা', 'পেঁপে'] },
          ] as const
        ).map(({ value, set, options }) => (
          <label key={value}>
            {value}
            <select onChange={(e) => set(e.target.value)}>
              {options.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <p className="small">
        এই নমুনা প্লেটটি বৈচিত্র্য নিয়ে ভাবার জন্য। উৎস-মিলযুক্ত উপাদান না থাকায় পুষ্টির মোট হিসাব দেখানো
        হচ্ছে না।
      </p>
      <button
        onClick={() =>
          navigator.clipboard?.writeText(`${grain}, ${protein}, ${veg}, ${fruit} — মৌলিক`)
        }
      >
        প্লেটের বিবরণ কপি করুন
      </button>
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
export function LabelExplorer() {
  const [active, A] = useState('উপাদান ও অ্যালার্জেন');
  return (
    <div className="labeldemo">
      <div className="package">
        <b>নমুনা · মসুর ডাল</b>
        <p>উদাহরণস্বরূপ প্যাকেটের লেবেল</p>
        <hr />
        <p>উপাদান: মসুর ডাল</p>
        <p>নেট ওজন: নমুনা</p>
        <p>উৎপাদক: কাল্পনিক উদাহরণ</p>
        <p>ব্যাচ: SAMPLE-01</p>
        <p>তারিখ: প্যাকেটের গায়ে দেখুন</p>
      </div>
      <div>
        <p>
          <b>শুধু শিক্ষামূলক কাল্পনিক লেবেল</b>
        </p>
        <div className="actions">
          {['উপাদান ও অ্যালার্জেন', 'পুষ্টি তথ্য', 'উৎপাদক ও ব্যাচ', 'তারিখ ও সংরক্ষণ'].map((x) => (
            <button key={x} onClick={() => A(x)}>
              {x}
            </button>
          ))}
        </div>
        <p className="answer">
          {active}: আসল প্যাকেটের তথ্য পড়ুন। এখানে কোনো বাস্তব ব্র্যান্ড বা পণ্যের দাবি নেই।
        </p>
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
          <a className="tile" key={r.href} href={r.href}>
            <span className="tag">{r.type}</span>
            <h3>{r.title} →</h3>
          </a>
        ))}
      </div>
    </div>
  );
}

export function FoodCatalog({ locale = 'bn' }: { locale?: string }) {
  const [category, C] = useState('all');
  const [query, Q] = useState('');
  const categories = Array.from(new Set(foods.map((f) => f.category)));
  const categoryLabel = (key: string) => {
    const enNames: Record<string, string> = {
      fruit: 'Fruit',
      vegetable: 'Vegetable',
      grain: 'Grain',
      legume: 'Pulse',
      fish: 'Fish',
      'animal-food': 'Eggs',
      dairy: 'Dairy',
      nuts: 'Nuts',
      spice: 'Spices',
      oil: 'Oil',
      sweetener: 'Sweetener',
      traditional: 'Traditional food',
    };
    const bnNames: Record<string, string> = {
      fruit: 'ফল',
      vegetable: 'সবজি',
      grain: 'শস্য',
      legume: 'ডাল',
      fish: 'মাছ',
      'animal-food': 'ডিম',
      dairy: 'দুগ্ধজাত',
      nuts: 'বাদাম',
      spice: 'মসলা',
      oil: 'তেল',
      sweetener: 'মিষ্টিকারক',
      traditional: 'ঐতিহ্যবাহী খাবার',
    };
    return (locale === 'en' ? enNames : bnNames)[key] || key;
  };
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
                {categoryLabel(x)}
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
          <a className="food-card" key={f.id} href={`/${locale}/foods/${f.slug}/`}>
            <img src={f.image} alt="" />
            <div>
              <span className="tag">{categoryLabel(f.category)}</span>
              <h3>{locale === 'en' ? f.en : f.bn}</h3>
              <p className="small">{locale === 'en' ? f.descriptionEn : f.descriptionBn}</p>
            </div>
          </a>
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
          <button type="button" key={id} aria-pressed={active === id} onClick={() => A(id)}>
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
          <a href={`/${locale}/nutrients/${n[0]}/`}>
            {locale === 'en' ? 'Open nutrient guide' : 'পুষ্টি গাইড দেখুন'} →
          </a>
        </div>
      )}
    </div>
  );
}
