import Link from 'next/link';
import { notFound } from 'next/navigation';
import { foods, nutrients, topics, articles, contentSources } from '@/lib/content';
import { articleGuides } from '@/data/article-guides';
import {
  BMI,
  Plate,
  Compare,
  LabelExplorer,
  Quiz,
  FoodCatalog,
  NutrientConceptMap,
} from '@/components/Tools';
import { FoodComposition } from '@/components/FoodComposition';
import { categoryLabel, reviewStatusLabel, sectionLabels } from '@/lib/labels';
type P = { locale: string; segments?: string[] };
const other: { slug: string; bn: [string, string]; en: [string, string] }[] = [
  {
    slug: 'habits',
    bn: [
      'ভালো অভ্যাস',
      'ছোট অভ্যাসে ভালো পরিবর্তন আসে। বৈচিত্র্যময় খাবার খান, নিরাপদ পানি পান করুন এবং খাবার নিরাপদে তৈরি ও সংরক্ষণ করুন।',
    ],
    en: [
      'Everyday habits',
      'Small habits add up. Eat a varied diet, drink safe water, and prepare and store food safely.',
    ],
  },
  {
    slug: 'safety',
    bn: [
      'খাদ্য নিরাপত্তা',
      'নিরাপদ খাবার শুরু হয় পরিচ্ছন্নতা, কাঁচা ও রান্না খাবার আলাদা রাখা, ভালোভাবে রান্না এবং নিরাপদ তাপমাত্রায় সংরক্ষণ থেকে।',
    ],
    en: [
      'Food safety',
      'Safe food starts with cleanliness, keeping raw and cooked food apart, cooking thoroughly and storing at safe temperatures.',
    ],
  },
  {
    slug: 'safety/organic-claims',
    bn: [
      'অর্গানিক দাবির যাচাই',
      'অর্গানিক, ভেজালমুক্ত, নিরাপদ ও প্রাকৃতিক—এগুলো আলাদা দাবি। সনদদাতা, মানদণ্ড, প্রযোজ্য পরিসর, মেয়াদ ও পণ্যের উৎস যাচাই করুন।',
    ],
    en: [
      'Checking organic claims',
      'Organic, adulteration-free, safe and natural are different claims. Check the certifier, the standard, its scope, its validity and the product’s source.',
    ],
  },
  {
    slug: 'seasonal',
    bn: [
      'মৌসুমি খাবার',
      'বাংলাদেশের ছয় ঋতু ও অঞ্চলে ফলন ও বাজারে প্রাপ্যতা বদলে যায়। নিচের তালিকা উদাহরণ; নির্দিষ্ট মাস বা বিভাগের নিশ্চয়তা নয়।',
    ],
    en: [
      'Seasonal foods',
      'Harvests and market availability change across Bangladesh’s six seasons and regions. The list is illustrative, not a guarantee for a specific month or division.',
    ],
  },
  {
    slug: 'about',
    bn: [
      'মৌলিক সম্পর্কে',
      'মৌলিক বাংলাদেশের জন্য স্বাধীন খাদ্যজ্ঞান ও ভোক্তা-সচেতনতার একটি শিক্ষামূলক উদ্যোগ। আমরা কোনো পণ্য বিক্রি, বিক্রেতা যাচাই বা সার্টিফিকেশন করি না।',
    ],
    en: [
      'About Moulik',
      'Moulik is an independent educational initiative for food knowledge and consumer awareness in Bangladesh. We do not sell products, vet sellers or certify anything.',
    ],
  },
  {
    slug: 'methodology',
    bn: [
      'তথ্য ও পদ্ধতি',
      'পরিমাণগত মান কেবল নির্দিষ্ট উৎস, খাদ্য-এন্ট্রি, প্রস্তুতি ও একক মেলানো গেলে দেখানো হয়। অনিশ্চিত মান “যাচাই চলছে” হিসেবে দেখাই।',
    ],
    en: [
      'Method and evidence',
      'Quantitative values are shown only when the source, food entry, preparation and unit can be matched. Uncertain values are marked “being verified”.',
    ],
  },
  {
    slug: 'editorial-policy',
    bn: [
      'সম্পাদকীয় নীতি',
      'স্বাস্থ্য-সংক্রান্ত লেখা সাধারণ শিক্ষা; চিকিৎসা বা ব্যক্তিগত খাদ্য পরিকল্পনা নয়। চিকিৎসক পর্যালোচনা ছাড়া কোনো লেখা ক্লিনিক্যালি রিভিউড নয়।',
    ],
    en: [
      'Editorial policy',
      'Health writing is general education, not medical care or a personal meal plan. No page counts as clinically reviewed without a physician’s review.',
    ],
  },
  {
    slug: 'privacy',
    bn: [
      'গোপনীয়তা',
      'BMI ও প্লেট টুলের তথ্য আপনার ব্রাউজারে হিসাব হয়; সার্ভারে পাঠানো বা সংরক্ষণ করা হয় না। এই সাইটে ডিফল্টভাবে অ্যানালিটিক্স নেই।',
    ],
    en: [
      'Privacy',
      'BMI and plate tool data is calculated in your browser and is never sent to a server or stored. This site has no analytics by default.',
    ],
  },
  {
    slug: 'contact',
    bn: [
      'যোগাযোগ',
      'সম্পাদকীয় সংশোধন বা শিক্ষামূলক সহযোগিতার জন্য লিখুন: hello@moulik.ciphertextlabs.com. সহযোগিতা কোনো অনুমোদন নয়।',
    ],
    en: [
      'Contact',
      'For editorial corrections or educational collaboration, write to hello@moulik.ciphertextlabs.com. Collaboration is not endorsement.',
    ],
  },
];
export function generateStaticParams() {
  const p: { locale: string; segments: string[] }[] = [];
  for (const locale of ['bn', 'en']) {
    for (const f of foods) p.push({ locale, segments: ['foods', f.slug] });
    for (const n of nutrients) p.push({ locale, segments: ['nutrients', n.slug] });
    for (const t of topics) p.push({ locale, segments: ['health', t.slug] });
    for (const a of articles) p.push({ locale, segments: ['articles', a.slug] });
    for (const s of [
      'foods',
      'nutrients',
      'health',
      'articles',
      'tools',
      'tools/bmi',
      'tools/plate-builder',
      'tools/compare',
      'tools/label-explorer',
      'myths',
      'habits',
      'safety',
      'safety/organic-claims',
      'seasonal',
      'about',
      'methodology',
      'editorial-policy',
      'privacy',
      'contact',
    ])
      p.push({ locale, segments: s.split('/') });
  }
  return p;
}
export default async function Page({ params }: { params: Promise<P> }) {
  const { locale, segments = [] } = await params;
  const en = locale === 'en',
    path = segments.join('/');
  const link = (href: string, label: string) => (
    <Link href={href ? `/${locale}/${href}/` : `/${locale}/`}>{label}</Link>
  );
  const crumbLabel = (index: number): string => {
    const key = segments[index];
    const parent = segments[index - 1];
    if (index === 1) {
      if (parent === 'foods') {
        const f = foods.find((x) => x.slug === key);
        if (f) return en ? f.en : f.bn;
      }
      if (parent === 'nutrients') {
        const n = nutrients.find((x) => x.slug === key);
        if (n) return en ? n.en : n.bn;
      }
      if (parent === 'health') {
        const t = topics.find((x) => x.slug === key);
        if (t) return en ? t.en : t.bn;
      }
      if (parent === 'articles') {
        const a = articles.find((x) => x.slug === key);
        if (a) return en ? a.en : a.bn;
      }
    }
    const section = sectionLabels[key];
    return section ? (en ? section.en : section.bn) : key;
  };
  const enSubs: Record<string, string> = {
    foods: 'Familiar foods from Bangladesh, with notes on preparation, storage and safety.',
    nutrients:
      'General education on what nutrients do; not a diagnosis of any deficiency or a treatment.',
    health:
      'General risk-reducing habits. Personal diet advice after a diagnosis is a separate matter.',
    articles: 'Source-linked introductory guides. Editorial drafts, not clinically reviewed.',
    tools: 'Calculate in your own browser. No personal health data is stored or sent.',
    'tools/bmi': 'An adult screening only, not a diagnosis.',
    'tools/plate-builder': 'Think about variety on the plate. This is not a medical score.',
    'tools/compare':
      'Foods are compared only where verified values share the same preparation and basis.',
    'tools/label-explorer':
      'The sample label is entirely fictional and does not identify any real seller.',
    myths: 'Twelve short questions on food safety. Progress stays on this page only.',
  };
  const title = (bn: string, eng: string, subBn = '') => {
    const sub = en ? (enSubs[path] ?? subBn) : subBn;
    return renderTitle(bn, eng, sub);
  };
  const renderTitle = (bn: string, eng: string, sub = '') => (
    <header className="page-title">
      <nav className="crumb" aria-label={en ? 'Breadcrumb' : 'পথনির্দেশ'}>
        <ol>
          <li>{link('', en ? 'Home' : 'শুরু')}</li>
          {segments.map((_, index) => {
            const last = index === segments.length - 1;
            return (
              <li key={index}>
                {last ? (
                  <span aria-current="page">{crumbLabel(index)}</span>
                ) : (
                  link(segments.slice(0, index + 1).join('/'), crumbLabel(index))
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <p className="eyebrow">{en ? 'MOULIK FIELD GUIDE' : 'মৌলিক · সহজ জ্ঞান'}</p>
      <h1>{en ? eng : bn}</h1>
      {sub && <p>{sub}</p>}
    </header>
  );
  if (path === 'foods')
    return (
      <div className="wrap">
        {title(
          'খাবার পরিচিতি',
          'Food atlas',
          'বাংলাদেশের পরিচিত খাবার, খাবার প্রস্তুতি ও নিরাপত্তার সংক্ষিপ্ত পরিচিতি।',
        )}
        <FoodCatalog locale={locale} />
      </div>
    );
  if (path.startsWith('foods/')) {
    const f = foods.find((x) => x.slug === segments[1]);
    if (!f) return notFound();
    return (
      <div className="wrap">
        {title(f.bn, f.en, en ? f.descriptionEn : f.descriptionBn)}
        <div className="labeldemo">
          <img
            src={f.image}
            alt={en ? `${f.en} illustration` : `${f.bn} এর চিত্র`}
            style={{ width: '100%', borderRadius: 20 }}
          />
          <div>
            <p className="badges">
              <span className="tag">{categoryLabel(f.category, en)}</span>
              <span className={f.compositionMatchEn ? 'tag tag-ok' : 'tag tag-muted'}>
                {f.compositionMatchEn
                  ? en
                    ? 'Table entry matched'
                    : 'সারণির এন্ট্রি মিলেছে'
                  : en
                    ? 'Values not yet verified'
                    : 'মান যাচাই বাকি'}
              </span>
            </p>
            <h2>
              {en ? f.en : f.bn} · {en ? f.bn : f.en}
            </h2>
            <p className="callout">
              {f.compositionMatchEn ? (
                en ? (
                  <>
                    Numbers below match only <b>{f.compositionMatchEn}</b>; they should not be
                    generalized to other varieties or preparations.
                  </>
                ) : (
                  <>
                    নিচের সংখ্যা শুধু <b>{f.compositionMatchBn}</b> এন্ট্রির জন্য; অন্য জাত বা প্রস্তুতিতে
                    প্রয়োগ করবেন না।
                  </>
                )
              ) : en ? (
                <>
                  Food-specific nutrient values: <b>not yet verified</b>. Variety, preparation and
                  the matching Bangladesh food-table entry have not been established.
                </>
              ) : (
                <>
                  খাবারভিত্তিক পুষ্টিমান: <b>তথ্য যাচাই চলছে</b>। জাত, প্রস্তুতি ও বাংলাদেশ খাদ্য উপাদান
                  সারণির নির্দিষ্ট এন্ট্রি মেলানো হয়নি।
                </>
              )}
            </p>
            <FoodComposition food={f} locale={locale} />
            <h3>{en ? 'Explore nutrient concepts' : 'পুষ্টি-ধারণা'}</h3>
            <NutrientConceptMap locale={locale} values={f.nutrients} />
            <h3>{en ? 'Edible portion and serving' : 'খাদ্যযোগ্য অংশ ও পরিবেশন'}</h3>
            <p>
              {en ? f.ediblePartEn : f.ediblePartBn}{' '}
              {f.compositionMatchEn
                ? en
                  ? `The edible-portion coefficient recorded by the table is ${f.ediblePortionCoefficient}; only the 100 g edible-portion basis is available here.`
                  : `সারণিতে ভোজ্য অংশের অনুপাত ${f.ediblePortionCoefficient}; এখানে শুধু ১০০ গ্রাম ভোজ্য অংশের ভিত্তি দেখানো হয়েছে।`
                : en
                  ? 'A serving weight has not been verified.'
                  : 'নির্দিষ্ট পরিবেশন-ওজন যাচাই হয়নি।'}
            </p>
            <h3>{en ? 'Role in meals' : 'খাদ্যাভ্যাসে ভূমিকা'}</h3>
            <p>{(en ? f.dietaryRolesEn : f.dietaryRolesBn).join(' ')}</p>
            <h3>{en ? 'Buying tips' : 'কেনার পরামর্শ'}</h3>
            <p>{en ? f.shoppingTipsEn : f.shoppingTipsBn}</p>
            <h3>{en ? 'Storage' : 'সংরক্ষণ'}</h3>
            <p>{en ? f.storageEn : f.storageBn}</p>
            <h3>{en ? 'Do' : 'করুন'}</h3>
            <ul>
              {(en ? f.dosEn : f.dosBn).map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <h3>{en ? 'Avoid' : 'এড়িয়ে চলুন'}</h3>
            <ul>
              {(en ? f.dontsEn : f.dontsBn).map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <h3>{en ? 'Allergens and cautions' : 'অ্যালার্জি ও সতর্কতা'}</h3>
            <p>{en ? f.allergensEn : f.allergensBn}</p>
            <h3>{en ? 'Bangladesh context' : 'বাংলাদেশের প্রেক্ষাপট'}</h3>
            <p>{en ? f.bangladeshContextEn : f.bangladeshContextBn}</p>
            <p className="callout">
              {f.compositionMatchEn
                ? en
                  ? 'This profile’s numerical values apply only to the exact raw table entry above; no household serving conversion is available.'
                  : 'এই প্রোফাইলের সংখ্যাগুলো উপরের নির্দিষ্ট কাঁচা সারণি-এন্ট্রির জন্য; ঘরোয়া পরিবেশন-রূপান্তর নেই.'
                : en
                  ? 'Nutrient amount and serving basis are not verified. Raw, cooked and processed forms are not interchangeable.'
                  : 'পুষ্টিমান ও পরিবেশন: তথ্য যাচাই চলছে। কাঁচা/রান্না/প্রক্রিয়াজাত রূপ একে অন্যের বিকল্প নয়।'}
            </p>
            <p className="small">
              {en ? 'Status' : 'অবস্থা'}: <b>{reviewStatusLabel(f.reviewStatus, en)}</b> ·{' '}
              {en ? 'Updated' : 'হালনাগাদ'} {f.statusUpdatedAt} ·{' '}
              {en ? 'Editorial review pending.' : 'সম্পাদকীয় পর্যালোচনা বাকি।'}
            </p>
            <h3>{en ? 'Sources' : 'উৎস'}</h3>
            <ul className="sources">
              {f.source.map((src) => (
                <li key={src.url}>
                  <a href={src.url}>{src.title}</a>
                  <span className="small">
                    {' '}
                    — {src.publisher}, {src.year || (en ? 'n.d.' : 'সাল অজানা')} ·{' '}
                    {en ? 'accessed' : 'দেখা হয়েছে'} {src.accessedAt}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <section className="section">
          <h2>{en ? 'Food guidance' : 'খাবার সম্পর্কে দায়িত্বশীল ধারণা'}</h2>
          <p>
            {en
              ? 'No single food cures disease. Consider allergies, health conditions and preparation; seek professional advice for individual care.'
              : 'একটি খাবার নিজে কোনো রোগ সারায় না। অ্যালার্জি, ব্যক্তিগত স্বাস্থ্যাবস্থা ও প্রস্তুতির ধরন বিবেচনায় স্বাস্থ্যকর্মীর পরামর্শ নিন।'}
          </p>
          <h3>{en ? 'Related foods in this category' : 'এই ধরন থেকে আরও খাবার'}</h3>
          <div className="tiles">
            {foods
              .filter((x) => x.category === f.category && x.id !== f.id)
              .slice(0, 4)
              .map((x) => (
                <Link className="tile" key={x.id} href={`/${locale}/foods/${x.slug}/`}>
                  {en ? x.en : x.bn}
                </Link>
              ))}
          </div>
        </section>
      </div>
    );
  }
  if (path === 'nutrients')
    return (
      <div className="wrap">
        {title(
          'পুষ্টি উপাদান',
          'Nutrients',
          'পুষ্টি উপাদানের ভূমিকা সম্পর্কে সাধারণ শিক্ষা; নির্দিষ্ট ঘাটতি নির্ণয় বা চিকিৎসা নয়।',
        )}
        <div className="tiles">
          {nutrients.map((n) => (
            <Link className="tile" href={`/${locale}/nutrients/${n.slug}/`} key={n.slug}>
              <h3>{en ? n.en : n.bn}</h3>
              <p>{en ? n.descEn : n.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    );
  if (path.startsWith('nutrients/')) {
    const n = nutrients.find((x) => x.slug === segments[1]);
    if (!n) return notFound();
    return (
      <div className="wrap">
        {title(n.bn, n.en, en ? n.descEn : n.desc)}
        <div className="article-body">
          <h2>{en ? 'What it does' : 'খাদ্য থেকে জানা'}</h2>
          <p>
            {en ? n.descEn : n.desc}{' '}
            {en
              ? 'Do not diagnose a deficiency from symptoms alone; speak with a health professional if concerned.'
              : 'কোনো উপসর্গ দিয়ে নিজে ঘাটতি নির্ণয় করবেন না; সন্দেহ হলে স্বাস্থ্যকর্মীর সঙ্গে কথা বলুন।'}
          </p>
          <h2>{en ? 'Explore food profiles' : 'খাবারের পরিচিতি দেখুন'}</h2>
          <p>
            {en
              ? 'Food-specific links have not been verified as sources of this nutrient. These are general food profiles, not claims that they contain a measured amount.'
              : 'নির্দিষ্ট খাবারভিত্তিক সম্পর্ক যাচাই হয়নি; লিংকগুলো কেবল সাধারণ খাদ্য-পরিচিতি, এই উপাদান থাকার দাবি নয়।'}
          </p>
          <p>{foods.slice(0, 8).map((f) => link(`foods/${f.slug}`, `${en ? f.en : f.bn} · `))}</p>
          <p className="callout">
            {en
              ? 'No food amount or daily-value percentage is shown; exact food-table matches are pending.'
              : 'নির্দিষ্ট পরিমাণ বা দৈনিক চাহিদার শতাংশ প্রকাশ করা হয়নি; খাদ্য-সারণির এন্ট্রি যাচাই বাকি।'}
          </p>
          <a href="https://www.who.int/news-room/fact-sheets/detail/healthy-diet">
            WHO · Healthy diet
          </a>
        </div>
      </div>
    );
  }
  if (path === 'health')
    return (
      <div className="wrap">
        {title(
          'স্বাস্থ্য ও খাদ্যাভ্যাস',
          'Health and eating patterns',
          'সাধারণ ঝুঁকি-হ্রাসের অভ্যাস এবং রোগ নির্ণয়ের পর ব্যক্তিগত খাদ্য-পরামর্শ আলাদা বিষয়।',
        )}
        <div className="tiles">
          {topics.map((t) => (
            <Link className="tile" href={`/${locale}/health/${t.slug}/`} key={t.slug}>
              <h3>{en ? t.en : t.bn}</h3>
              <p className="small">
                {en
                  ? 'General education · not a treatment plan'
                  : 'সাধারণ শিক্ষা · চিকিৎসা পরিকল্পনা নয়'}
              </p>
            </Link>
          ))}
        </div>
      </div>
    );
  if (path.startsWith('health/')) {
    const t = topics.find((x) => x.slug === segments[1]);
    if (!t) return notFound();
    return (
      <div className="wrap">
        {title(t.bn, t.en)}
        <article className="article-body">
          <p className="callout">
            {en
              ? 'General education only, not diagnosis, treatment or a personal meal plan. These draft pages require clinical review.'
              : 'এই পাতার তথ্য সাধারণ শিক্ষা; রোগ নির্ণয়, চিকিৎসা বা ব্যক্তিগত খাদ্য পরিকল্পনা নয়। চিকিৎসক পর্যালোচনা প্রয়োজন।'}
          </p>
          <h2>{en ? 'General health habits' : 'সাধারণ সুস্থতার অভ্যাস'}</h2>
          <p>
            {en
              ? 'A varied, safe eating pattern, regular movement, adequate rest and avoiding tobacco support overall health. No single food guarantees prevention or a cure.'
              : 'বৈচিত্র্যময় খাবার, নিরাপদ রান্না, নিয়মিত চলাফেরা, পর্যাপ্ত বিশ্রাম এবং তামাক এড়ানো সামগ্রিক স্বাস্থ্যের অংশ। কোনো একক খাবার রোগ প্রতিরোধ বা সারানোর নিশ্চয়তা দেয় না।'}
          </p>
          <h2>{en ? 'When a condition is diagnosed' : 'রোগ নির্ণয় হয়ে থাকলে'}</h2>
          <p>
            {en
              ? 'Dietary needs can depend on medicines, test results and individual circumstances. Discuss care with a qualified clinician or dietitian, especially for kidney disease, pregnancy or medicines that affect food choices. This site does not recommend a treatment diet.'
              : 'ওষুধ, ল্যাব ফলাফল ও ব্যক্তিগত অবস্থা অনুযায়ী পুষ্টি নির্দেশনা বদলায়। চিকিৎসক বা নিবন্ধিত পুষ্টিবিদের সঙ্গে পরিকল্পনা করুন—বিশেষ করে কিডনি রোগ, গর্ভাবস্থা বা ওষুধ চললে। এই সাইট কোনো চিকিৎসা-ডায়েট নির্ধারণ করে না।'}
          </p>
          <h2>{en ? 'Browse nutrient guides' : 'পুষ্টি গাইড দেখুন'}</h2>
          {nutrients.slice(0, 4).map((n) => (
            <p key={n.slug}>{link(`nutrients/${n.slug}`, en ? n.en : n.bn)}</p>
          ))}
          <p>{link('foods', en ? 'Explore food profiles' : 'খাবারের পরিচিতি')}</p>
          <a href="https://www.who.int/news-room/fact-sheets/detail/healthy-diet">
            WHO · Healthy diet
          </a>
        </article>
      </div>
    );
  }
  if (path === 'articles')
    return (
      <div className="wrap">
        {title(
          'নির্বাচিত পাঠ',
          'Articles and guides',
          'উৎস-সংযুক্ত প্রাথমিক শিক্ষামূলক লেখা; সম্পাদকীয় খসড়া, ক্লিনিক্যালি রিভিউড নয়।',
        )}
        <div className="tiles">
          {articles.map((a) => (
            <Link className="tile" key={a.slug} href={`/${locale}/articles/${a.slug}/`}>
              <h3>{en ? a.en : a.bn}</h3>
              <p className="small">
                {en ? 'Source-linked · Editorial draft' : 'উৎস-সংযুক্ত · সম্পাদকীয় খসড়া'}
              </p>
            </Link>
          ))}
        </div>
      </div>
    );
  if (path.startsWith('articles/')) {
    const a = articles.find((x) => x.slug === segments[1]);
    const guide = articleGuides.find((x) => x.slug === segments[1]);
    if (!a || !guide) return notFound();
    return (
      <div className="wrap">
        {title(a.bn, a.en)}
        <article className="article-body">
          <p className="small">
            {en
              ? `Draft published ${guide.publishedAt} · Editorial review pending.`
              : `খসড়া প্রকাশনা ${guide.publishedAt} · সম্পাদকীয় পর্যালোচনা বাকি।`}
          </p>
          <div className="callout">
            {en
              ? 'Educational draft. It has not been clinically reviewed; source links are further reading and do not certify every statement.'
              : 'শিক্ষামূলক সম্পাদকীয় খসড়া; ক্লিনিক্যাল পর্যালোচনা হয়নি। উৎসগুলো অতিরিক্ত পাঠের জন্য—প্রতিটি বক্তব্যের যাচাই হিসেবে নয়।'}
          </div>
          <nav aria-label={en ? 'Contents' : 'সূচিপত্র'}>
            <h2>{en ? 'In this guide' : 'এই লেখায়'}</h2>
            <ul>
              {guide.sections.map((section, i) => (
                <li key={section.headingEn}>
                  <a href={`#section-${i + 1}`}>{en ? section.headingEn : section.headingBn}</a>
                </li>
              ))}
            </ul>
          </nav>
          {guide.sections.map((section, i) => (
            <section id={`section-${i + 1}`} key={section.headingEn}>
              <h2>{en ? section.headingEn : section.headingBn}</h2>
              <p>{en ? section.bodyEn : section.bodyBn}</p>
            </section>
          ))}
          <h2>{en ? 'Further reading' : 'আরও পড়ুন'}</h2>
          <ul>
            {guide.sourceIds.map((id) => {
              const source = contentSources.find((item) => item.id === id);
              return source ? (
                <li key={id}>
                  <a href={source.url}>
                    {source.title} · {source.publisher}
                  </a>
                </li>
              ) : null;
            })}
          </ul>
          <h2>{en ? 'Explore related foods' : 'সম্পর্কিত খাবার দেখুন'}</h2>
          <div className="tiles">
            {guide.relatedFoodSlugs.map((slug) => {
              const f = foods.find((item) => item.slug === slug);
              return f ? (
                <Link className="tile" key={slug} href={`/${locale}/foods/${slug}/`}>
                  {en ? f.en : f.bn}
                </Link>
              ) : null;
            })}
          </div>
          <p className="small">
            {en
              ? 'Drafts require editorial and, where relevant, clinical review before stronger claims are made.'
              : 'দৃঢ় স্বাস্থ্য-দাবির আগে সম্পাদকীয় এবং প্রযোজ্য ক্ষেত্রে ক্লিনিক্যাল পর্যালোচনা প্রয়োজন।'}
          </p>
        </article>
      </div>
    );
  }
  if (path === 'tools')
    return (
      <div className="wrap">
        {title(
          'ইন্টার‌্যাক্টিভ টুলস',
          'Interactive tools',
          'নিজের ব্রাউজারে হিসাব করুন; কোনো ব্যক্তিগত স্বাস্থ্য তথ্য সংরক্ষণ বা পাঠানো হয় না।',
        )}
        <div className="tiles">
          {[
            [
              'tools/bmi',
              'BMI স্ক্রিনিং',
              'BMI screening',
              'উচ্চতা ও ওজন দিয়ে প্রাথমিক হিসাব',
              'A quick adult screening from height and weight',
            ],
            [
              'tools/plate-builder',
              'খাবারের প্লেট সাজান',
              'Build a plate',
              'বৈচিত্র্যময় খাবারের প্লেট ভাবুন',
              'Think through a varied plate',
            ],
            [
              'tools/compare',
              'খাবার তুলনা',
              'Compare foods',
              'যাচাইকৃত মান পাশাপাশি দেখুন',
              'See verified values side by side',
            ],
            [
              'tools/label-explorer',
              'লেবেল পড়ুন',
              'Read a label',
              'প্যাকেটের লেবেলের প্রতিটি অংশ বুঝুন',
              'Learn what each part of a pack label tells you',
            ],
          ].map(([href, bn, eng, descBn, descEn]) => (
            <Link className="tile" key={href} href={`/${locale}/${href}/`}>
              <h3>{en ? eng : bn} →</h3>
              <p className="small">{en ? descEn : descBn}</p>
            </Link>
          ))}
        </div>
      </div>
    );
  if (path === 'tools/bmi')
    return (
      <div className="wrap">
        {title('BMI ক্যালকুলেটর', 'BMI calculator', 'প্রাপ্তবয়স্কদের জন্য স্ক্রিনিং; রোগনির্ণয় নয়।')}
        <BMI en={en} />
      </div>
    );
  if (path === 'tools/plate-builder')
    return (
      <div className="wrap">
        {title(
          'বাংলাদেশি খাবারের প্লেট',
          'Build a Bangladeshi plate',
          'খাবারের বৈচিত্র্য নিয়ে ভাবুন; এটি চিকিৎসাগত স্কোর নয়।',
        )}
        <Plate en={en} />
      </div>
    );
  if (path === 'tools/compare')
    return (
      <div className="wrap">
        {title(
          'খাবার তুলনা',
          'Compare foods',
          'একই প্রস্তুতি ও মাপের যাচাইকৃত সংখ্যা না থাকলে তুলনা দেখানো হয় না।',
        )}
        <Compare en={en} />
      </div>
    );
  if (path === 'tools/label-explorer')
    return (
      <div className="wrap">
        {title(
          'খাবারের লেবেল পড়ুন',
          'Explore a food label',
          'নমুনা লেবেলটি সম্পূর্ণ কাল্পনিক; কোনো বাস্তব বিক্রেতার পরিচয় নয়।',
        )}
        <LabelExplorer en={en} />
        <p>
          <a href="https://bfsa.gov.bd/">
            {en ? 'Bangladesh Food Safety Authority (BFSA)' : 'বাংলাদেশ নিরাপদ খাদ্য কর্তৃপক্ষ (BFSA)'}
          </a>
        </p>
      </div>
    );
  if (path === 'myths')
    return (
      <div className="wrap">
        {title(
          'মিথ যাচাই কুইজ',
          'Myth or fact quiz',
          'খাদ্য নিরাপত্তা নিয়ে ১২টি ছোট প্রশ্ন; অগ্রগতি শুধু এই পেজে থাকে।',
        )}
        <Quiz en={en} />
        <p>
          <a href="https://www.who.int/activities/promoting-safe-food-handling/five-key-to-safer-food">
            WHO Five keys to safer food
          </a>
        </p>
      </div>
    );
  const info = other.find((x) => x.slug === path);
  if (info) {
    const pageIntro = (en ? info.en : info.bn)[1];
    const isSafety = path === 'safety' || path === 'safety/organic-claims';
    const checklist = en
      ? [
          'Check the pack is intact and read the ingredients and allergens.',
          'Match the producer, batch, date and storage instructions.',
          'For organic claims, verify the certifier, standard, scope, validity and traceability.',
          'Do not judge honey purity by a water test, or turmeric by its colour.',
        ]
      : [
          'প্যাকেট অক্ষত কি না এবং উপাদান/অ্যালার্জেন পড়ুন।',
          'উৎপাদক, ব্যাচ, তারিখ ও সংরক্ষণ নির্দেশ মিলিয়ে নিন।',
          'অর্গানিক দাবিতে সনদদাতা, মান, পরিসর, মেয়াদ ও ট্রেসেবিলিটি যাচাই করুন।',
          'মধুর পানি পরীক্ষা বা হলুদের রং দিয়ে বিশুদ্ধতা নির্ধারণ করবেন না।',
        ];
    return (
      <div className="wrap">
        {title(info.bn[0], info.en[0], isSafety || path === 'seasonal' ? pageIntro : '')}
        <article className="article-body">
          {isSafety && (
            <>
              <h2>{en ? 'Practical checklist' : 'ব্যবহারিক চেকলিস্ট'}</h2>
              <ul>
                {checklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a href="https://www.who.int/activities/promoting-safe-food-handling/five-key-to-safer-food">
                {en ? 'WHO · Five keys to safer food' : 'WHO · নিরাপদ খাদ্যের পাঁচ চাবিকাঠি'}
              </a>
            </>
          )}
          {path === 'seasonal' && (
            <p className="callout">
              {en
                ? 'Specific months and regional harvest details are not shown, even approximately; local market availability can vary.'
                : 'নির্দিষ্ট মাস বা অঞ্চলের ফলনের তথ্য এখানে আনুমানিকও দেখানো হয়নি; স্থানীয় বাজারে প্রাপ্যতা বদলাতে পারে।'}
            </p>
          )}
          {!isSafety && path !== 'seasonal' && <p>{pageIntro}</p>}
        </article>
      </div>
    );
  }
  return notFound();
}
