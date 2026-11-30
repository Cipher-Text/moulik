import { ArticleMetadataSchema, articles as articleTitles } from '../lib/content';
const safe = 'who-five-keys-food-safety';
const diet = 'who-healthy-diet';
const guideData = [
  [
    'food-safety-everyday',
    [
      [
        'প্রতিদিনের নিরাপত্তা',
        'Safety in everyday meals',
        'খাবার নিরাপদ কি না তা শুধু রং, গন্ধ বা দাম দেখে সব সময় বোঝা যায় না। কাঁচা ও রান্না খাবার আলাদা রাখা, পরিষ্কার হাত-সরঞ্জাম, নিরাপদ পানি এবং উপযুক্ত রান্না-সংরক্ষণ—এই কাজগুলো রান্নাঘরে নিয়ন্ত্রণ করা যায়।',
        'Colour, smell or price alone cannot always establish whether food is safe. Separate raw and cooked foods, keep hands and tools clean, use safe water, and handle cooking and storage carefully.',
      ],
      [
        'কেনার পর থেকে পরিবেশন',
        'From purchase to serving',
        'বাজার থেকে আনার পর দ্রুত পচনশীল খাবার ফেলে না রেখে উপযুক্তভাবে ঠান্ডায় রাখুন। রান্না করা খাবার কাঁচা মাছ-মাংসের সংস্পর্শে রাখবেন না। অসুস্থতার কারণ অনেক রকম হতে পারে; কোনো এক খাবারকে নিশ্চিত কারণ ধরে চিকিৎসা বিলম্ব করবেন না।',
        'After shopping, store perishable foods promptly and appropriately. Keep cooked food away from raw fish and meat. Illness can have many causes; do not assume one food is responsible or delay care.',
      ],
      [
        'যা এই গাইড প্রমাণ করে না',
        'What this guide does not establish',
        'চোখে দেখা পরীক্ষা, ঘরোয়া কৌশল বা প্যাকেটের একটি চিহ্ন দিয়ে জীবাণু বা রাসায়নিক দূষণ শনাক্ত করা যায় না। অসুস্থতা গুরুতর হলে বা পানিশূন্যতার লক্ষণ দেখা দিলে দ্রুত স্বাস্থ্যসেবা নিন।',
        'Visual checks, home tricks or a single package mark cannot detect microbial or chemical hazards. Seek medical help promptly for serious illness or signs of dehydration.',
      ],
    ],
    safe,
    'red-lentil',
    'egg',
  ],
  [
    'turmeric-colour',
    [
      [
        'রং কেন যথেষ্ট নয়',
        'Why colour is not enough',
        'হলুদের রং জাত, গুঁড়ো করার অবস্থা, আলো ও সংরক্ষণে ভিন্ন দেখাতে পারে। তাই উজ্জ্বল বা ফিকে রং দেখে একা বিশুদ্ধতা, নিরাপত্তা বা পুষ্টিমান নির্ধারণ করা যায় না।',
        'Turmeric colour may vary with variety, grinding, light and storage. Brightness or dullness alone cannot establish purity, safety or nutrient content.',
      ],
      [
        'কেনার সময় কী পড়বেন',
        'What to check when buying',
        'প্যাকেট অক্ষত কি না, উপাদান কী, উৎপাদক বা আমদানিকারকের পরিচয়, ব্যাচ ও তারিখ আছে কি না দেখুন। ঢিলা মসলায় উৎস-তথ্য কম থাকতে পারে; নির্ভরযোগ্য পরীক্ষার দাবি থাকলে কে করেছে ও কোন পদ্ধতিতে করেছে তা জানতে চান।',
        'Check pack integrity, ingredients, producer or importer details, batch and dates. Loose spices may carry less traceability; for a test claim, ask who performed it and by what method.',
      ],
      [
        'ঘরোয়া পরীক্ষার সীমা',
        'Limits of home tests',
        'পানি, কাগজ বা রঙের ঘরোয়া পরীক্ষা পরীক্ষাগারের শনাক্তকরণ নয় এবং সঠিক-ভুলের নিশ্চয়তা দেয় না। সন্দেহজনক পণ্য ব্যবহার বন্ধ করে প্যাকেট ও ক্রয়ের তথ্য রাখুন; প্রয়োজনে সংশ্লিষ্ট কর্তৃপক্ষের নির্দেশ নিন।',
        'Water, paper or colour home tests are not laboratory identification and do not guarantee a result. Stop using a suspect product, keep its packaging and purchase details, and consult the relevant authority if needed.',
      ],
    ],
    safe,
    'turmeric',
  ],
  [
    'honey-water-test',
    [
      [
        'এক ফোঁটা পরীক্ষার সমস্যা',
        'Why a drop test falls short',
        'পানিতে মধু কীভাবে ছড়ায় তা মধুর ঘনত্ব, তাপমাত্রা, আর্দ্রতা ও পানির অবস্থায় প্রভাবিত হতে পারে। তাই এই দৃশ্য একা মধুর উৎস, মিশ্রণ, নিরাপত্তা বা মান নিশ্চিত করে না।',
        'How honey disperses in water can be affected by viscosity, temperature, moisture and the water itself. That visual result alone cannot verify source, adulteration, safety or quality.',
      ],
      [
        'লেবেল ও বয়স',
        'Labels and infant safety',
        'উপাদান ও উৎপাদকের তথ্য পড়ুন এবং সংরক্ষণের নির্দেশ মানুন। এক বছরের কম বয়সী শিশুকে মধু দেবেন না। সন্দেহজনক অনলাইন দাবি বা “ঘরে নিশ্চিত পরীক্ষা”কে প্রমাণ হিসেবে ধরবেন না।',
        'Read ingredient and producer information and follow storage directions. Do not give honey to infants under one year. Treat online claims of a definitive home test with caution.',
      ],
      [
        'সন্দেহ হলে',
        'If you have a concern',
        'দৃশ্যমান পরীক্ষা কোনো ল্যাব রিপোর্টের বিকল্প নয়। পণ্যের ব্যাচ, প্যাকেট ও ক্রয়ের তথ্য সংরক্ষণ করুন; নিরাপত্তা নিয়ে উদ্বেগ থাকলে স্থানীয় খাদ্য-নিরাপত্তা কর্তৃপক্ষের পরামর্শ নিন।',
        'A visual check is not a laboratory report. Keep the batch, packaging and purchase details; contact the relevant food-safety authority if you have a safety concern.',
      ],
    ],
    safe,
    'honey',
  ],
  [
    'spice-adulteration',
    [
      [
        'ঝুঁকি কোথায়',
        'Where the risk lies',
        'গুঁড়ো মসলায় কাঁচামাল, প্রক্রিয়াকরণ, আর্দ্রতা, প্যাকেট ও সংরক্ষণের নানা ধাপ জড়িত। শুধু রং বা ঘ্রাণে সব রাসায়নিক, জীবাণু বা মিশ্রণ শনাক্ত করা যায় না। এই গাইড কোনো নির্দিষ্ট পণ্য বা বিক্রেতার বিরুদ্ধে অভিযোগ নয়।',
        'Powdered spices pass through sourcing, processing, packaging and storage steps. Colour or smell cannot identify every chemical, microbial or mixing hazard. This guide makes no allegation about any specific product or seller.',
      ],
      [
        'ভোক্তার ব্যবহারিক পদক্ষেপ',
        'Practical consumer steps',
        'সিল, উপাদান, উৎপাদক, ব্যাচ ও তারিখ দেখুন। শুকনো বন্ধ পাত্রে রাখুন এবং ভেজা চামচ দেবেন না। একবারে কম পরিমাণ কেনা কিছু রান্নাঘরে অপচয় কমাতে পারে; তবে এতে বিশুদ্ধতার নিশ্চয়তা হয় না।',
        'Check the seal, ingredients, producer, batch and dates. Store in a dry sealed container and avoid wet utensils. Buying a smaller amount may reduce waste in some kitchens, but it does not guarantee purity.',
      ],
      [
        '“প্রমাণ” দাবি যাচাই',
        'Checking evidence claims',
        'যদি পরীক্ষার কথা বলা হয়, পরীক্ষাগার, নমুনা, පদ্ধতি ও তারিখ সম্পর্কে জানতে চান। ভোক্তার ঘরোয়া কৌশলকে পরীক্ষাগারের ফল বলে ধরে নেওয়া ঠিক নয়।',
        'When a test is claimed, ask about the laboratory, sample, method and date. A household trick should not be treated as a laboratory result.',
      ],
    ],
    safe,
    'turmeric',
  ],
  [
    'read-food-labels',
    [
      [
        'তারিখের বাইরে',
        'Beyond the date',
        'প্যাকেট কেনার আগে অক্ষত সিল, উপাদানের তালিকা, অ্যালার্জেন সতর্কতা, নিট পরিমাণ ও প্রস্তুতকারকের পরিচয় পড়ুন। প্যাকেটজাত খাবারে এসব তথ্য বাস্তব সিদ্ধান্তে সাহায্য করে; কোনো একটি তথ্য একা নিরাপত্তার নিশ্চয়তা নয়।',
        'Before buying, check the seal, ingredients, allergen statement, net quantity and producer details. These help inform a choice, but no single item guarantees safety.',
      ],
      [
        'ব্যাচ ও সংরক্ষণ',
        'Batch and storage',
        'ব্যাচ বা লট নম্বর পণ্য শনাক্তে কাজে লাগে। উৎপাদন/মেয়াদের তারিখের পাশাপাশি খোলার পর কীভাবে রাখতে হবে তা দেখুন। প্যাকেটের নির্দেশ আর আপনার ঘরের বাস্তব সংরক্ষণ আলাদা হতে পারে।',
        'A batch or lot number helps identify a product. Alongside dates, check how it should be stored after opening. Package directions and actual home conditions may differ.',
      ],
      [
        'নমুনা লেবেল',
        'An illustrative label',
        'মৌলিকের লেবেল এক্সপ্লোরারে কাল্পনিক উদাহরণ দেখানো হয়েছে, বাস্তব ব্র্যান্ড নয়। স্থানীয় বাধ্যতামূলক লেবেলিং নিয়ম জানতে সরকারি বিধির মূল পাঠ দেখুন; এখানে কোনো বিধির ধারা যাচাই করা হয়নি।',
        'Moulik’s label explorer uses a fictional example, not a real brand. Consult the original government rules for current mandatory labelling requirements; no regulation clause is verified here.',
      ],
    ],
    safe,
    'red-lentil',
  ],
  [
    'natural-safe',
    [
      [
        '“প্রাকৃতিক” মানে কী',
        'What “natural” means',
        '“প্রাকৃতিক” শব্দটি একা উৎপাদন পদ্ধতি, অ্যালার্জেনের অনুপস্থিতি, জীবাণুমুক্ততা বা নিরাপত্তার মান প্রমাণ করে না। খাবারের ঝুঁকি কাঁচামাল, পানি, হাত, সরঞ্জাম ও সংরক্ষণ থেকে আসতে পারে।',
        'The word “natural” alone does not prove a production method, absence of allergens, sterility or a safety standard. Food hazards can arise from raw materials, water, hands, tools and storage.',
      ],
      [
        'খাদ্যের নিরাপত্তা চর্চা',
        'Food safety practices',
        'WHO পাঁচটি সাধারণ চর্চা তুলে ধরে: পরিচ্ছন্নতা, কাঁচা ও রান্না খাবার আলাদা রাখা, ভালোভাবে রান্না, নিরাপদ তাপমাত্রা এবং নিরাপদ পানি ও কাঁচামাল। এগুলো উৎপাদন-সনদ যাচাইয়ের বিকল্প নয়।',
        'WHO highlights five general practices: keep clean; separate raw and cooked; cook thoroughly; keep food at safe temperatures; and use safe water and raw materials. These do not replace certification checks.',
      ],
      [
        'দাবি দেখলে',
        'When you see a claim',
        'সনদের দাবি থাকলে প্রদানকারী, মানদণ্ড, পরিসর, মেয়াদ ও ট্রেসেবিলিটি যাচাই করুন। এখানে কোনো নির্দিষ্ট পণ্যের দাবি যাচাই করা হচ্ছে না।',
        'For certification claims, check issuer, standard, scope, validity and traceability. This guide verifies no specific product claim.',
      ],
    ],
    safe,
    'guava',
    'rice',
  ],
  [
    'healthy-affordable',
    [
      [
        'স্বাস্থ্যকর মানেই দামি নয়',
        'Healthy does not automatically mean expensive',
        'স্বাস্থ্যকর খাবারের ধারণা কোনো একক দামি পণ্য বা “সুপারফুড”-এ সীমাবদ্ধ নয়। WHO বৈচিত্র্য, ভারসাম্য, পরিমিতি ও পর্যাপ্ততাকে সাধারণ নীতি হিসেবে বর্ণনা করে। বাংলাদেশের পরিচিত খাবার থেকেও সাশ্রয়ী বিকল্প খুঁজে দেখা যায়, তবে দাম এলাকা ও সময়ে বদলায়।',
        'Healthy eating is not limited to one costly product or “superfood.” WHO describes diversity, balance, moderation and adequacy as broad principles. Familiar foods can offer options, while prices vary by place and time.',
      ],
      [
        'পরিকল্পনা ও নমনীয়তা',
        'Planning and flexibility',
        'মৌসুমি বা স্থানীয়ভাবে সহজলভ্য শাকসবজি, ডাল, ডিম বা মাছের মধ্যে পরিবারের পছন্দ, সামর্থ্য ও নিরাপদ সংরক্ষণ মিলিয়ে বেছে নিন। প্রতিদিন একই নির্দিষ্ট মেনু বা পরিমাণ সবার জন্য উপযোগী—এমন নয়।',
        'Choose among accessible vegetables, pulses, eggs or fish while considering household preferences, budget and safe storage. One fixed menu or portion is not suitable for everyone.',
      ],
      [
        'যা এই লেখা দেয় না',
        'What this guide does not provide',
        'এখানে বাজারদর, পুষ্টিমান বা সাশ্রয়ের পরিসংখ্যান নেই। অসুস্থতা, গর্ভাবস্থা বা বিশেষ খাদ্য চাহিদায় স্বাস্থ্যকর্মীর ব্যক্তিগত পরামর্শ নিন।',
        'This guide provides no market prices, nutrient figures or cost-saving statistics. Seek individual professional advice for illness, pregnancy or special dietary needs.',
      ],
    ],
    diet,
    'rice',
    'red-lentil',
    'spinach',
  ],
  [
    'everyday-protein',
    [
      [
        'একাধিক খাবারের পথ',
        'More than one food route',
        'ডাল, মাছ, ডিম, দুধজাত খাবার বা সয়া—এসব ভিন্ন ধরনের খাবার পরিবারের মেনুতে থাকতে পারে। কোনটি উপযোগী তা স্বাদ, সামর্থ্য, প্রাপ্যতা, অ্যালার্জি ও স্বাস্থ্যাবস্থার ওপর নির্ভর করে।',
        'Pulses, fish, eggs, dairy or soy can all appear in family meals. What suits a person depends on preference, budget, availability, allergy and health context.',
      ],
      [
        'প্রস্তুতি ও নিরাপত্তা',
        'Preparation and safety',
        'শুকনো ডাল বাছাই ও ধুয়ে ভালোভাবে সিদ্ধ করুন; মাছ ঠান্ডায় রাখুন এবং রান্না করুন; ডিমের সাদা-হলুদ অংশ শক্ত হওয়া পর্যন্ত রান্না করুন। কাঁচা ও রান্না খাবার আলাদা রাখুন।',
        'Sort, rinse and cook dried pulses thoroughly; keep fish chilled and cook it; cook eggs until white and yolk are firm. Separate raw and cooked foods.',
      ],
      [
        'পরিমাণগত দাবি নয়',
        'No quantity claim',
        'এই গাইডে কোনো খাবারের প্রোটিন গ্রাম বা দৈনিক লক্ষ্যমাত্রা দেওয়া হয়নি। খাদ্য-সারণির নির্দিষ্ট এন্ট্রি, অংশ ও প্রস্তুতি মেলানো হলে তবেই মান যোগ হবে।',
        'This guide gives no protein grams or daily target. Values will only be added after matching a food-table entry, portion and preparation.',
      ],
    ],
    diet,
    'red-lentil',
    'egg',
    'rui-fish',
  ],
  [
    'safe-kitchen',
    [
      [
        'পরিষ্কার হাত ও পৃষ্ঠ',
        'Clean hands and surfaces',
        'রান্নার আগে ও কাঁচা খাবার ধরার পর হাত ধুয়ে নিন। কাটিং বোর্ড, ছুরি, পাত্র ও কাজের পৃষ্ঠ পরিষ্কার রাখুন। পরিষ্কার দেখালেই জীবাণুমুক্ত—এমন নয়, তাই কাঁচা ও রান্না খাবারের জন্য আলাদা সরঞ্জাম ব্যবহার করুন।',
        'Wash hands before cooking and after handling raw food. Keep boards, knives, dishes and counters clean. Looking clean does not mean germ-free; use separate tools for raw and cooked foods.',
      ],
      [
        'আলাদা রাখা ও ভালোভাবে রান্না',
        'Separate and cook thoroughly',
        'কাঁচা মাছ বা মাংসের তরল যেন রান্না খাবার বা খাওয়ার জন্য প্রস্তুত খাবারে না লাগে। রান্নার পর খাবার দীর্ঘক্ষণ অনিরাপদ তাপমাত্রায় রেখে দেবেন না; নিরাপদ সংরক্ষণে মনোযোগ দিন।',
        'Keep liquids from raw fish or meat away from cooked and ready-to-eat foods. Do not leave cooked food for long periods in unsafe temperature conditions; store it safely.',
      ],
      [
        'পানি ও কাঁচামাল',
        'Water and ingredients',
        'পরিষ্কার পানি ব্যবহার করুন এবং ভালো অবস্থার কাঁচামাল বেছে নিন। WHO-র পাঁচটি চাবিকাঠি ঘরোয়া খাদ্য-নিরাপত্তার ব্যবহারিক সূচনা; অসুস্থতার চিকিৎসা বা দূষণ শনাক্তের পদ্ধতি নয়।',
        'Use safe water and sound raw materials. WHO’s Five Keys are a practical starting point for home food safety, not a diagnostic or contamination detection method.',
      ],
    ],
    safe,
    'red-lentil',
    'rui-fish',
  ],
];
export const articleGuides = guideData.map(([slug, sections, sourceId, ...related]) => {
  const title = articleTitles.find((a) => a.slug === slug)!;
  return ArticleMetadataSchema.parse({
    slug,
    bn: title.bn,
    en: title.en,
    status: 'editorial-draft',
    publishedAt: '2026-11-25',
    reviewedAt: null,
    sections: (sections as string[][]).map(([headingBn, headingEn, bodyBn, bodyEn]) => ({
      headingBn,
      headingEn,
      bodyBn,
      bodyEn,
    })),
    sourceIds: [sourceId as string, ...(sourceId === diet ? [safe] : [])],
    relatedFoodSlugs: related as string[],
  });
});
