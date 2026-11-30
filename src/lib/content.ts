import { z } from 'zod';
export const ReviewStatus = z.enum(['editorial-draft', 'source-checked', 'clinician-reviewed']);
export const SourceSchema = z.object({
  id: z.string(),
  title: z.string(),
  url: z.string().url(),
  publisher: z.string(),
  year: z.number().nullable(),
  accessedAt: z.string(),
});
export const EvidenceSchema = z.object({
  sourceId: z.string(),
  foodIdentifier: z.string().nullable(),
  unit: z.string().nullable(),
  preparation: z.string().nullable(),
  basis: z.string().nullable(),
  quality: z.enum(['high', 'moderate', 'limited']).nullable(),
});
export const ServingSchema = z.object({
  labelBn: z.string(),
  labelEn: z.string(),
  grams: z.number().positive().nullable(),
  ediblePart: z.string(),
  basis: z.string(),
});
export const NutrientValueSchema = z.object({
  nutrientSlug: z.string(),
  amount: z.number().nonnegative().nullable(),
  status: z.enum(['verified', 'not-reported', 'not-verified']),
  unit: z.string().nullable(),
  preparation: z.string().nullable(),
  basis: z.string().nullable(),
  evidence: z.array(EvidenceSchema),
});
export const FoodSchema = z.object({
  id: z.string(),
  slug: z.string(),
  bn: z.string(),
  en: z.string(),
  aliases: z.array(z.string()),
  category: z.string(),
  form: z.string(),
  compositionMatchBn: z.string().nullable(),
  compositionMatchEn: z.string().nullable(),
  ediblePortionCoefficient: z.number().min(0).max(1).nullable(),
  descriptionBn: z.string(),
  descriptionEn: z.string(),
  ediblePartBn: z.string(),
  ediblePartEn: z.string(),
  servings: z.array(ServingSchema),
  nutrients: z.array(NutrientValueSchema),
  dietaryRolesBn: z.array(z.string()),
  dietaryRolesEn: z.array(z.string()),
  shoppingTipsBn: z.string(),
  shoppingTipsEn: z.string(),
  storageBn: z.string(),
  storageEn: z.string(),
  dosBn: z.array(z.string()),
  dosEn: z.array(z.string()),
  dontsBn: z.array(z.string()),
  dontsEn: z.array(z.string()),
  mythsBn: z.array(z.object({ claim: z.string(), response: z.string() })),
  mythsEn: z.array(z.object({ claim: z.string(), response: z.string() })),
  allergensBn: z.string(),
  allergensEn: z.string(),
  bangladeshContextBn: z.string(),
  bangladeshContextEn: z.string(),
  tipsBn: z.string(),
  tipsEn: z.string(),
  source: z.array(SourceSchema),
  reviewStatus: ReviewStatus,
  reviewedAt: z.string().nullable(),
  statusUpdatedAt: z.string(),
  image: z.string(),
});
export const ArticleSectionSchema = z.object({
  headingBn: z.string(),
  headingEn: z.string(),
  bodyBn: z.string(),
  bodyEn: z.string(),
});
export const ArticleMetadataSchema = z.object({
  slug: z.string(),
  bn: z.string(),
  en: z.string(),
  status: ReviewStatus,
  publishedAt: z.string(),
  reviewedAt: z.string().nullable(),
  sections: z.array(ArticleSectionSchema).min(3),
  sourceIds: z.array(z.string()).min(1),
  relatedFoodSlugs: z.array(z.string()),
});
export type ArticleMetadata = z.infer<typeof ArticleMetadataSchema>;
export type Food = z.infer<typeof FoodSchema>;
const guideline = {
  id: 'bd-dietary-guidelines-2025',
  title: 'Bangladesh National Dietary Guidelines',
  url: 'https://cdn.who.int/media/docs/default-source/searo/bangladesh/national-dietary-guidelines-for-bangladesh.pdf',
  publisher: 'WHO / Bangladesh',
  year: 2025,
  accessedAt: '2026-11-25',
};
const safe = {
  id: 'who-five-keys-food-safety',
  title: 'Five keys to safer food',
  url: 'https://www.who.int/activities/promoting-safe-food-handling/five-key-to-safer-food',
  publisher: 'World Health Organization',
  year: null,
  accessedAt: '2026-11-25',
};
const fct = {
  id: 'bd-fct-2013',
  title: 'Food Composition Table for Bangladesh',
  url: 'https://www.fao.org/fileadmin/templates/food_composition/documents/FCT_10_2_14_final_version.pdf',
  publisher: 'Institute of Nutrition and Food Science, University of Dhaka; FAO',
  year: 2013,
  accessedAt: '2026-11-25',
};
const healthyDiet = {
  id: 'who-healthy-diet',
  title: 'Healthy diet',
  url: 'https://www.who.int/news-room/fact-sheets/detail/healthy-diet',
  publisher: 'World Health Organization',
  year: 2026,
  accessedAt: '2026-11-25',
};
export const contentSources = [guideline, safe, healthyDiet, fct];
const raw = [
  [
    'guava',
    'পেয়ারা',
    'Guava',
    'fruit',
    'স্থানীয় ফল; জাত ও পাকার অবস্থায় পুষ্টি ভিন্ন হতে পারে।',
    'A familiar local fruit; nutrition varies by variety and ripeness.',
  ],
  [
    'papaya',
    'পেঁপে',
    'Papaya',
    'fruit',
    'কাঁচা ও পাকা—দুইভাবেই ব্যবহৃত হয়।',
    'Used both unripe and ripe.',
  ],
  [
    'banana',
    'কলা',
    'Banana',
    'fruit',
    'সহজলভ্য ফল; আকার ও জাত ভেদে পার্থক্য আছে।',
    'A familiar fruit; size and variety differ.',
  ],
  [
    'mango',
    'আম',
    'Mango',
    'fruit',
    'মৌসুমি ফল; জাতভেদে স্বাদ ও গঠন বদলে যায়।',
    'Seasonal fruit with many varieties.',
  ],
  [
    'jackfruit',
    'কাঁঠাল',
    'Jackfruit',
    'fruit',
    'বাংলাদেশের জাতীয় ফল; কোয়া ও বিচি দুটিই খাওয়া হয়।',
    'Bangladesh’s national fruit; bulbs and seeds are eaten.',
  ],
  [
    'amla',
    'আমলকী',
    'Indian gooseberry',
    'fruit',
    'টক স্বাদের ফল; সংরক্ষণ ও প্রস্তুতি গুরুত্বপূর্ণ।',
    'A tart fruit; preparation and preservation matter.',
  ],
  ['amra', 'আমড়া', 'Hog plum', 'fruit', 'টক-মিষ্টি মৌসুমি ফল।', 'A tart seasonal fruit.'],
  [
    'spinach',
    'পালং শাক',
    'Spinach',
    'vegetable',
    'পাতাজাতীয় সবজি ভালোভাবে ধুয়ে রান্না করুন।',
    'Wash leafy vegetables well and cook safely.',
  ],
  [
    'pui-shak',
    'পুঁই শাক',
    'Malabar spinach',
    'vegetable',
    'পাতা ও ডাঁটা রান্নায় ব্যবহৃত হয়।',
    'Leaves and stems are used in cooking.',
  ],
  [
    'red-amaranth',
    'লাল শাক',
    'Red amaranth',
    'vegetable',
    'পাতাজাতীয় সবজি; পরিষ্কার পানিতে ধুয়ে নিন।',
    'A leafy vegetable; wash with clean water.',
  ],
  [
    'pumpkin',
    'মিষ্টি কুমড়া',
    'Pumpkin',
    'vegetable',
    'তরকারি ও ভর্তায় ব্যবহৃত হয়।',
    'Used in curries and mash.',
  ],
  [
    'bottle-gourd',
    'লাউ',
    'Bottle gourd',
    'vegetable',
    'নরম, অক্ষত সবজি বেছে নিয়ে রান্না করুন।',
    'Choose intact produce and cook thoroughly.',
  ],
  [
    'bitter-gourd',
    'করলা',
    'Bitter gourd',
    'vegetable',
    'তিক্ত স্বাদের সবজি; নানা রান্নায় ব্যবহৃত।',
    'A bitter vegetable used in many dishes.',
  ],
  [
    'potato',
    'আলু',
    'Potato',
    'vegetable',
    'সবুজ হয়ে যাওয়া বা অঙ্কুরিত আলু এড়িয়ে চলুন।',
    'Avoid green or heavily sprouted potatoes.',
  ],
  [
    'rice',
    'ভাত',
    'Rice',
    'grain',
    'ভাতের পুষ্টিমান চাল ও রান্নার পদ্ধতিতে নির্ভর করে।',
    'Nutrition depends on rice type and preparation.',
  ],
  [
    'red-lentil',
    'মসুর ডাল',
    'Red lentil',
    'legume',
    'শুকনো ডাল বাছাই করে ধুয়ে ভালোভাবে রান্না করুন।',
    'Sort, rinse and cook dried lentils thoroughly.',
  ],
  [
    'mung-dal',
    'মুগ ডাল',
    'Mung bean',
    'legume',
    'ডাল, খিচুড়ি ও অঙ্কুরিত অবস্থায় ব্যবহৃত হয়।',
    'Used in dal, khichuri and sprouts.',
  ],
  [
    'chickpeas',
    'ছোলা',
    'Chickpea',
    'legume',
    'শুকনো ছোলা ভিজিয়ে সম্পূর্ণ সিদ্ধ করুন।',
    'Soak and cook dried chickpeas thoroughly.',
  ],
  [
    'egg',
    'ডিম',
    'Egg',
    'animal-food',
    'ডিম ঠান্ডায় রাখুন এবং সাদা-হলুদ অংশ শক্ত হওয়া পর্যন্ত রান্না করুন।',
    'Keep eggs cool and cook until whites and yolks are firm.',
  ],
  [
    'milk',
    'দুধ',
    'Milk',
    'dairy',
    'নিরাপদ/পাস্তুরিত দুধ বেছে নিন; ঠান্ডায় রাখুন।',
    'Choose safe/pasteurized milk and keep it chilled.',
  ],
  [
    'mola-fish',
    'মলা মাছ',
    'Mola fish',
    'fish',
    'ছোট মাছ কাঁটাসহ খাওয়ার রীতি আছে; ভালোভাবে রান্না জরুরি।',
    'Small fish may be eaten with bones; cook safely.',
  ],
  [
    'rui-fish',
    'রুই মাছ',
    'Rohu',
    'fish',
    'তাজা মাছ ঠান্ডায় রাখুন এবং ভালোভাবে রান্না করুন।',
    'Keep fresh fish chilled and cook thoroughly.',
  ],
  [
    'peanut',
    'চিনাবাদাম',
    'Peanut',
    'nuts',
    'গুরুতর অ্যালার্জি হতে পারে; অ্যালার্জেন তথ্য দেখুন।',
    'Can cause serious allergy; check allergen information.',
  ],
  [
    'mustard',
    'সরিষা',
    'Mustard',
    'spice',
    'মসলা হিসেবে ব্যবহৃত; সরিষায় অ্যালার্জি হতে পারে।',
    'Used as a spice; mustard allergy is possible.',
  ],
  [
    'mustard-oil',
    'সরিষার তেল',
    'Mustard oil',
    'oil',
    'খাদ্যোপযোগী হিসেবে লেবেলযুক্ত তেল ব্যবহার করুন।',
    'Use oil clearly labelled for culinary use.',
  ],
  [
    'turmeric',
    'হলুদ',
    'Turmeric',
    'spice',
    'গুঁড়া বা কাঁচা; রং দেখে বিশুদ্ধতা নিশ্চিত করা যায় না।',
    'Powdered or fresh; colour cannot establish purity.',
  ],
  [
    'chili',
    'মরিচ',
    'Chili',
    'spice',
    'ঝাল সহনশীলতা ব্যক্তিভেদে আলাদা।',
    'Heat tolerance varies by person.',
  ],
  [
    'coriander',
    'ধনিয়া',
    'Coriander',
    'spice',
    'বীজ ও পাতা—দুইভাবেই রান্নায় ব্যবহৃত হয়।',
    'Seeds and leaves are both used.',
  ],
  [
    'cumin',
    'জিরা',
    'Cumin',
    'spice',
    'শুকনো মসলা; শুকনো, বন্ধ পাত্রে রাখুন।',
    'Keep this dried spice in a sealed, dry container.',
  ],
  [
    'honey',
    'মধু',
    'Honey',
    'sweetener',
    'এক বছরের কম শিশুকে মধু দেবেন না।',
    'Do not give honey to infants under one year.',
  ],
  [
    'yogurt',
    'দই',
    'Yogurt',
    'dairy',
    'দুধের তৈরি; ঠান্ডায় সংরক্ষণ ও অ্যালার্জি বিবেচনা করুন।',
    'Made from milk; keep chilled and consider allergy.',
  ],
  [
    'sweet-potato',
    'মিষ্টি আলু',
    'Sweet potato',
    'vegetable',
    'সেদ্ধ বা ভাজি—বিভিন্নভাবে খাওয়া হয়।',
    'Eaten boiled or in vegetable dishes.',
  ],
  [
    'onion',
    'পেঁয়াজ',
    'Onion',
    'vegetable',
    'রান্নার বহুল ব্যবহৃত উপকরণ; শুকনো স্থানে রাখুন।',
    'A common cooking ingredient; store in a dry place.',
  ],
  [
    'tomato',
    'টমেটো',
    'Tomato',
    'vegetable',
    'কাঁচা বা রান্না করে খাওয়া যায়; ধুয়ে নিন।',
    'Eaten raw or cooked; wash before use.',
  ],
  [
    'tofu',
    'সয়া খাদ্য',
    'Soy food',
    'legume',
    'সয়া অ্যালার্জি হতে পারে; প্যাকেটের উপাদান পড়ুন।',
    'Soy allergy is possible; read ingredient labels.',
  ],
  [
    'khichuri',
    'খিচুড়ি',
    'Khichuri',
    'traditional',
    'চাল ও ডালসহ উপকরণ ও অনুপাত পরিবার ও রেসিপিভেদে বদলে যায়।',
    'Ingredients and proportions vary by household and recipe.',
  ],
  [
    'chira',
    'চিঁড়া',
    'Flattened rice',
    'grain',
    'চিঁড়ার ধরন ও পরিবেশনের উপকরণে খাবারটি বদলে যায়।',
    'Type and accompanying ingredients vary by serving.',
  ],
];
const nutrientSlugs = [
  'energy',
  'protein',
  'fat',
  'fibre',
  'iron',
  'calcium',
  'vitamin-a',
  'vitamin-c',
  'folate',
  'carbohydrate',
];
const tableRecords: Record<
  string,
  {
    id: string;
    nameBn: string;
    nameEn: string;
    coefficient: number;
    values: Record<string, { amount: number; unit: string }>;
  }
> = {
  guava: {
    id: '08_0015',
    nameBn: 'পেয়ারা, সবুজ, কাঁচা (বিভিন্ন প্রজাতি)',
    nameEn: 'Guava, green, raw (various varieties)',
    coefficient: 1,
    values: {
      energy: { amount: 63, unit: 'kcal' },
      protein: { amount: 1.0, unit: 'g' },
      fat: { amount: 0.5, unit: 'g' },
      carbohydrate: { amount: 10.9, unit: 'g' },
      fibre: { amount: 5.4, unit: 'g' },
      calcium: { amount: 17, unit: 'mg' },
      iron: { amount: 0.7, unit: 'mg' },
      'vitamin-a': { amount: 33, unit: 'µg RAE' },
      folate: { amount: 49, unit: 'µg' },
      'vitamin-c': { amount: 228.3, unit: 'mg' },
    },
  },
  banana: {
    id: '08_0004',
    nameBn: 'কলা, সাগর, পাকা, কাঁচা',
    nameEn: 'Banana, Sagar, ripe, raw',
    coefficient: 0.74,
    values: {
      energy: { amount: 95, unit: 'kcal' },
      protein: { amount: 1.3, unit: 'g' },
      fat: { amount: 0.8, unit: 'g' },
      carbohydrate: { amount: 19.2, unit: 'g' },
      fibre: { amount: 2.6, unit: 'g' },
      calcium: { amount: 11, unit: 'mg' },
      iron: { amount: 0.3, unit: 'mg' },
      'vitamin-a': { amount: 2, unit: 'µg RAE' },
      folate: { amount: 20, unit: 'µg' },
      'vitamin-c': { amount: 1, unit: 'mg' },
    },
  },
  amla: {
    id: '08_0012',
    nameBn: 'আমলকী, কাঁচা',
    nameEn: 'Emblic, raw',
    coefficient: 0.89,
    values: {
      energy: { amount: 44, unit: 'kcal' },
      protein: { amount: 0.8, unit: 'g' },
      fat: { amount: 0.1, unit: 'g' },
      carbohydrate: { amount: 8.3, unit: 'g' },
      calcium: { amount: 32, unit: 'mg' },
      iron: { amount: 0.9, unit: 'mg' },
      'vitamin-a': { amount: 1, unit: 'µg RAE' },
      'vitamin-c': { amount: 453.4, unit: 'mg' },
    },
  },
  amra: {
    id: '08_0016',
    nameBn: 'আমড়া, কাঁচা',
    nameEn: 'Hog plum, raw',
    coefficient: 0.65,
    values: {
      energy: { amount: 51, unit: 'kcal' },
      protein: { amount: 1.1, unit: 'g' },
      fat: { amount: 0.8, unit: 'g' },
      carbohydrate: { amount: 8.9, unit: 'g' },
      calcium: { amount: 57, unit: 'mg' },
      iron: { amount: 2.8, unit: 'mg' },
      'vitamin-c': { amount: 77, unit: 'mg' },
    },
  },
  jackfruit: {
    id: '08_0017',
    nameBn: 'কাঁঠাল, পাকা, কাঁচা',
    nameEn: 'Jackfruit, ripe, raw',
    coefficient: 0.37,
    values: {
      energy: { amount: 74, unit: 'kcal' },
      protein: { amount: 1.2, unit: 'g' },
      fat: { amount: 0.2, unit: 'g' },
      carbohydrate: { amount: 13.3, unit: 'g' },
      fibre: { amount: 7.2, unit: 'g' },
      calcium: { amount: 13, unit: 'mg' },
      iron: { amount: 0.3, unit: 'mg' },
      'vitamin-a': { amount: 2, unit: 'µg RAE' },
      folate: { amount: 24, unit: 'µg' },
      'vitamin-c': { amount: 3.4, unit: 'mg' },
    },
  },
  papaya: {
    id: '08_0035',
    nameBn: 'পেঁপে, পাকা, কাঁচা',
    nameEn: 'Papaya, ripe, raw',
    coefficient: 0.75,
    values: {
      energy: { amount: 33, unit: 'kcal' },
      protein: { amount: 0.6, unit: 'g' },
      fat: { amount: 0.1, unit: 'g' },
      carbohydrate: { amount: 6.5, unit: 'g' },
      fibre: { amount: 1.7, unit: 'g' },
      calcium: { amount: 29, unit: 'mg' },
      iron: { amount: 0.3, unit: 'mg' },
      'vitamin-a': { amount: 60, unit: 'µg RAE' },
      folate: { amount: 58, unit: 'µg' },
      'vitamin-c': { amount: 61.8, unit: 'mg' },
    },
  },
};
const foodGuidance: Record<
  string,
  {
    buyBn: string;
    buyEn: string;
    storeBn: string;
    storeEn: string;
    roleBn?: string;
    roleEn?: string;
  }
> = {
  grain: {
    buyBn: 'শুকনো, অক্ষত এবং পোকা/আর্দ্রতার চিহ্নহীন চাল বা শস্য বাছুন।',
    buyEn: 'Choose dry, intact grains without visible signs of pests or moisture.',
    storeBn: 'শুকনো, পরিষ্কার, ঢাকনাযুক্ত পাত্রে রাখুন। রান্না করা ভাত দ্রুত ঠান্ডা করে নিরাপদে সংরক্ষণ করুন।',
    storeEn: 'Store dry grains in a clean, covered container. Cool and store cooked rice safely.',
    roleBn: 'শস্যভিত্তিক খাবার; জাত ও প্রস্তুতিতে পুষ্টিমান বদলায়।',
    roleEn: 'A grain-based food; variety and preparation affect composition.',
  },
  traditional: {
    buyBn: 'পরিষ্কারভাবে প্রস্তুত, গরম গরম পরিবেশিত খাবার নিন; উপকরণ সম্পর্কে জিজ্ঞেস করুন।',
    buyEn: 'Choose food prepared hygienically and served hot; ask about ingredients.',
    storeBn: 'রান্না করা খাবার দ্রুত ঠান্ডা করে ঢেকে ঠান্ডায় রাখুন; পুনরায় খাওয়ার আগে ভালোভাবে গরম করুন।',
    storeEn: 'Cool cooked food promptly, cover and chill; reheat thoroughly before serving.',
  },
  fruit: {
    buyBn: 'অক্ষত খোসা ও স্বাভাবিক পাকার লক্ষণ দেখুন; জাত ও পাকার মাত্রা স্বাদে পার্থক্য আনে।',
    buyEn: 'Choose intact fruit; variety and ripeness affect taste and texture.',
    storeBn: 'পাকার অবস্থা অনুযায়ী পরিষ্কার, শুকনো স্থানে রাখুন; কাটা ফল ঢেকে ঠান্ডায় রাখুন।',
    storeEn: 'Store according to ripeness; cover and chill cut fruit.',
    roleBn: 'ফল হিসেবে খাবারে যোগ করা যায়; নির্দিষ্ট পুষ্টিমান যাচাই করা হয়নি।',
    roleEn: 'Can be included as a fruit; food-specific nutrient values are unverified.',
  },
  vegetable: {
    buyBn: 'পচা, অতিরিক্ত নরম বা ক্ষতিগ্রস্ত অংশ এড়িয়ে চলুন; নিরাপদ পানিতে ধুয়ে নিন।',
    buyEn: 'Avoid spoiled or badly damaged portions and wash with safe water.',
    storeBn: 'পাতা ও কাটা সবজি ঢেকে ঠান্ডায় রাখুন; রান্নার আগে আবার ধুয়ে নিন।',
    storeEn: 'Cover and chill leafy or cut vegetables; wash before cooking.',
    roleBn: 'সবজি হিসেবে খাবারে যোগ করা যায়; নির্দিষ্ট পুষ্টিমান যাচাই করা হয়নি।',
    roleEn: 'Can be included as a vegetable; food-specific nutrient values are unverified.',
  },
  legume: {
    buyBn: 'শুকনো ডাল হলে আর্দ্রতা, পোকা বা ছত্রাকের চিহ্নহীন অক্ষত প্যাকেট বাছুন।',
    buyEn: 'For dried pulses, choose an intact pack without signs of moisture, pests or mould.',
    storeBn: 'শুকনো, পরিষ্কার, বন্ধ পাত্রে রাখুন; রান্নার আগে বাছাই ও ধোয়া করুন।',
    storeEn: 'Store in a clean, dry, sealed container; sort and rinse before cooking.',
    roleBn: 'ডাল বা বিকল্প উদ্ভিজ্জ খাবার হিসেবে ব্যবহৃত; মান প্রস্তুতিতে বদলায়।',
    roleEn: 'Used as a pulse or plant-based meal ingredient; composition varies with preparation.',
  },
  fish: {
    buyBn: 'পরিষ্কার-পরিচ্ছন্ন বিক্রয়স্থল বাছুন; মাছ ঠান্ডায় রাখা হয়েছে কি না দেখুন।',
    buyEn: 'Choose a clean outlet and check that fish is kept chilled.',
    storeBn: 'দ্রুত ঠান্ডায় রাখুন; কাঁচা মাছ আলাদা পাত্রে রাখুন এবং ভালোভাবে রান্না করুন।',
    storeEn: 'Chill promptly, keep raw fish separate and cook thoroughly.',
    roleBn: 'মাছভিত্তিক খাবার; প্রজাতি, অংশ ও রান্নায় পুষ্টিমান বদলায়।',
    roleEn: 'A fish-based food; species, cut and cooking affect composition.',
  },
  dairy: {
    buyBn: 'প্যাকেট অক্ষত, তারিখ পাঠযোগ্য এবং নিরাপদ সংরক্ষণ নিশ্চিত এমন দুধজাত খাবার নিন।',
    buyEn: 'Choose intact packs with readable dates and safe storage conditions.',
    storeBn: 'লেবেলের তাপমাত্রা ও খোলার পরের নির্দেশ অনুসরণ করুন; ঠান্ডা রাখার খাবার দ্রুত ফ্রিজে দিন।',
    storeEn: 'Follow label storage and after-opening instructions; refrigerate promptly.',
  },
  spice: {
    buyBn: 'পরিষ্কার, সিল করা প্যাকেট ও উপাদান-তথ্য দেখুন; উজ্জ্বল রংকে বিশুদ্ধতার প্রমাণ ধরবেন না।',
    buyEn: 'Check sealed packaging and ingredient information; vivid colour does not prove purity.',
    storeBn: 'আর্দ্রতা ও সরাসরি আলো থেকে দূরে শুকনো বন্ধ পাত্রে রাখুন।',
    storeEn: 'Keep in a dry, sealed container away from moisture and direct light.',
  },
  'animal-food': {
    buyBn: 'অক্ষত, পরিষ্কার ডিম বাছুন; ভাঙা খোসা বা ময়লা থাকলে নেবেন না।',
    buyEn: 'Choose clean, intact eggs; avoid cracked or heavily soiled shells.',
    storeBn: 'ঠান্ডায় রাখুন এবং সাদা-হলুদ অংশ শক্ত হওয়া পর্যন্ত রান্না করুন।',
    storeEn: 'Keep chilled and cook until both white and yolk are firm.',
    roleBn: 'ডিমভিত্তিক খাবার; অ্যালার্জি থাকতে পারে।',
    roleEn: 'An egg-based food; allergy is possible.',
  },
  nuts: {
    buyBn: 'সিল করা প্যাকেট, উপাদান ও অ্যালার্জেন সতর্কতা পড়ুন।',
    buyEn: 'Read packaging, ingredients and allergen warnings.',
    storeBn: 'শুষ্ক, ঠান্ডা স্থানে বায়ুরোধী পাত্রে রাখুন।',
    storeEn: 'Store in an airtight container in a cool, dry place.',
  },
  oil: {
    buyBn: 'খাদ্যোপযোগী হিসেবে চিহ্নিত, সিল করা প্যাকেট ও প্রস্তুতকারকের তথ্য দেখুন।',
    buyEn: 'Check that it is labelled for culinary use and has intact packaging.',
    storeBn: 'ঢাকনা বন্ধ রেখে তাপ ও আলো থেকে দূরে রাখুন।',
    storeEn: 'Keep closed and away from heat and light.',
  },
  sweetener: {
    buyBn:
      'সিল, উপাদান, উৎস ও উৎপাদকের যোগাযোগের তথ্য পড়ুন; ঘরোয়া পরীক্ষাকে বিশুদ্ধতার প্রমাণ ভাববেন না।',
    buyEn:
      'Check seal, ingredients, source and producer details; home tests do not establish purity.',
    storeBn: 'পরিষ্কার শুকনো চামচ ব্যবহার করে ঢাকনা বন্ধ রাখুন। এক বছরের কম শিশুকে মধু দেবেন না।',
    storeEn: 'Use a clean, dry spoon and keep sealed. Do not give honey to infants under one year.',
  },
};
export const foods: Food[] = raw.map(
  ([slug, bn, en, category, descriptionBn, descriptionEn], i) => {
    const base = foodGuidance[String(category)] || foodGuidance.vegetable;
    const table = tableRecords[String(slug)];
    const knownAllergen = ['peanut', 'mustard', 'milk', 'yogurt', 'tofu', 'egg'].includes(
      String(slug),
    );
    return FoodSchema.parse({
      id: `bd-food-${String(i + 1).padStart(2, '0')}`,
      slug,
      bn,
      en,
      aliases: table ? [table.nameBn, table.nameEn] : [],
      category,
      form: table
        ? 'raw; table-specific cultivar/ripeness shown below'
        : 'raw / cooked / processed: varies; exact form not verified',
      compositionMatchBn: table?.nameBn || null,
      compositionMatchEn: table?.nameEn || null,
      ediblePortionCoefficient: table?.coefficient || null,
      descriptionBn,
      descriptionEn,
      ediblePartBn: 'খাদ্যযোগ্য অংশ ও অপসারিত অংশ নির্দিষ্টভাবে যাচাই হয়নি।',
      ediblePartEn: 'Edible portion and discarded parts are not yet specified.',
      servings: table
        ? [
            {
              labelBn: '১০০ গ্রাম ভোজ্য অংশ',
              labelEn: '100 g edible portion',
              grams: 100,
              ediblePart: table.nameEn,
              basis: 'FCT fresh-weight basis per 100 g edible portion',
            },
          ]
        : [],
      nutrients: nutrientSlugs.map((nutrientSlug) => {
        const value = table?.values[nutrientSlug];
        return {
          nutrientSlug,
          amount: value?.amount ?? null,
          status: value ? 'verified' : table ? 'not-reported' : 'not-verified',
          unit: value?.unit ?? null,
          preparation: table ? 'raw' : null,
          basis: table ? 'per 100 g edible portion, fresh weight' : null,
          evidence: table
            ? [
                {
                  sourceId: 'bd-fct-2013',
                  foodIdentifier: table.id,
                  unit: value?.unit ?? null,
                  preparation: 'raw',
                  basis: 'per 100 g edible portion, fresh weight',
                  quality: 'limited' as const,
                },
              ]
            : [],
        };
      }),
      dietaryRolesBn: [
        base.roleBn || 'খাবারের উপাদান হিসেবে ব্যবহার; খাদ্যভিত্তিক পুষ্টিমান যাচাই হয়নি।',
      ],
      dietaryRolesEn: [
        base.roleEn ||
          'Used as a meal ingredient; food-specific composition has not been verified.',
      ],
      shoppingTipsBn: base.buyBn,
      shoppingTipsEn: base.buyEn,
      storageBn: base.storeBn || 'পরিষ্কার, শুকনো পাত্রে রাখুন এবং প্যাকেটের সংরক্ষণ নির্দেশ মানুন।',
      storageEn: base.storeEn || 'Store in a clean, dry container and follow package directions.',
      dosBn: [
        'নিরাপদ পানি ও পরিষ্কার সরঞ্জাম ব্যবহার করুন।',
        'কাঁচা ও রান্না খাবার আলাদা রাখুন।',
        'খাবারের উপযোগী পদ্ধতিতে ভালোভাবে প্রস্তুত করুন।',
      ],
      dosEn: [
        'Use safe water and clean equipment.',
        'Separate raw and cooked foods.',
        'Prepare thoroughly using an appropriate method.',
      ],
      dontsBn: [
        'নষ্ট বা ছত্রাকযুক্ত খাবার চেখে পরীক্ষা করবেন না।',
        'কোনো একক খাবারকে রোগ সারানোর উপায় ভাববেন না।',
      ],
      dontsEn: [
        'Do not taste food that appears spoiled or mouldy.',
        'Do not treat a single food as a cure for disease.',
      ],
      mythsBn: [
        {
          claim: 'বাহ্যিক রং বা একটি ঘরোয়া পরীক্ষা খাবারের বিশুদ্ধতা নিশ্চিত করে।',
          response: 'না; একক দৃশ্যমান বৈশিষ্ট্য বা ঘরোয়া পরীক্ষা থেকে বিশুদ্ধতার নিশ্চয়তা দেওয়া যায় না।',
        },
      ],
      mythsEn: [
        {
          claim: 'Can colour or one home test prove a food is pure?',
          response: 'No. A single visual trait or home test cannot establish purity.',
        },
      ],
      allergensBn: knownAllergen
        ? 'এ খাবার বা উপাদানটি কিছু মানুষের অ্যালার্জি ঘটাতে পারে; প্যাকেটের অ্যালার্জেন বিবৃতি পড়ুন।'
        : 'ব্যক্তিগত অ্যালার্জি ও ক্রস-কন্টাক্টের ঝুঁকি থাকতে পারে; প্রয়োজন হলে উপাদান/অ্যালার্জেন তথ্য যাচাই করুন।',
      allergensEn: knownAllergen
        ? 'This food or ingredient may trigger allergy in some people; check the package allergen statement.'
        : 'Personal allergy and cross-contact risks vary; check ingredients and allergen information as needed.',
      bangladeshContextBn:
        'বাংলাদেশে জাত, অঞ্চল, মৌসুম, বাজার, সংরক্ষণ ও রান্নার ধরনে পার্থক্য থাকতে পারে; এই রেকর্ড কোনো নির্দিষ্ট নমুনার প্রতিনিধিত্ব করে না।',
      bangladeshContextEn:
        'Variety, region, season, market, storage and cooking can differ in Bangladesh; this record does not represent a specific sample.',
      tipsBn: 'নিউট্রিশন টেবিলের নির্দিষ্ট মিল যাচাই না হওয়া পর্যন্ত পরিমিত মান প্রকাশ করা হচ্ছে না।',
      tipsEn: 'No quantitative values are shown until an exact food-table match is verified.',
      source: [safe],
      reviewStatus: 'editorial-draft',
      reviewedAt: null,
      statusUpdatedAt: '2026-11-25',
      image: `/images/${category}.svg`,
    });
  },
);
export const nutrients = [
  [
    'energy',
    'শক্তি',
    'Energy',
    'খাদ্যের শক্তির পরিমাণ; খাবার ও প্রস্তুতি অনুযায়ী বদলায়।',
    'Energy supplied by food varies with the food and preparation.',
  ],
  [
    'fat',
    'চর্বি',
    'Fat',
    'খাদ্যের একটি শক্তিদায়ক উপাদান।',
    'A component of food that provides energy.',
  ],
  [
    'protein',
    'প্রোটিন',
    'Protein',
    'খাদ্যপ্রোটিন অ্যামিনো অ্যাসিড সরবরাহ করে; দেহের গঠন ও রক্ষণাবেক্ষণে ভূমিকা রাখে।',
    'Dietary protein supplies amino acids and contributes to building and maintaining body tissues.',
  ],
  [
    'fibre',
    'খাদ্যআঁশ',
    'Dietary fibre',
    'উদ্ভিজ্জ খাবারে থাকা আঁশ বৈচিত্র্যময় খাদ্যাভ্যাসের একটি অংশ।',
    'Fibre in plant foods is one part of a varied eating pattern.',
  ],
  [
    'iron',
    'আয়রন',
    'Iron',
    'আয়রন হিমোগ্লোবিন তৈরিতে ব্যবহৃত হয়; ঘাটতি নির্ণয় স্বাস্থ্যকর্মীর কাজ।',
    'Iron is used to make haemoglobin; deficiency assessment belongs with a health professional.',
  ],
  [
    'calcium',
    'ক্যালসিয়াম',
    'Calcium',
    'হাড় ও দাঁতের গঠনে ক্যালসিয়াম ভূমিকা রাখে।',
    'Calcium contributes to the structure of bones and teeth.',
  ],
  [
    'vitamin-a',
    'ভিটামিন এ',
    'Vitamin A',
    'দৃষ্টিশক্তি ও রোগপ্রতিরোধ ব্যবস্থার স্বাভাবিক কাজে ভূমিকা রাখে।',
    'Vitamin A has roles in normal vision and immune function.',
  ],
  [
    'vitamin-c',
    'ভিটামিন সি',
    'Vitamin C',
    'কোলাজেন তৈরিসহ শরীরের স্বাভাবিক কাজে ভূমিকা রাখে।',
    'Vitamin C has roles in normal body functions, including collagen formation.',
  ],
  [
    'folate',
    'ফোলেট',
    'Folate',
    'কোষ বিভাজনের স্বাভাবিক প্রক্রিয়ায় ভূমিকা রাখে।',
    'Folate has a role in normal cell division.',
  ],
  [
    'carbohydrate',
    'শর্করা',
    'Carbohydrate',
    'খাদ্যের শক্তিদায়ক উপাদানগুলোর একটি।',
    'Carbohydrate is one of the energy-providing components of food.',
  ],
].map(([slug, bn, en, desc, descEn]) => ({ slug, bn, en, desc, descEn }));
export const topics = [
  ['type-2-diabetes', 'টাইপ ২ ডায়াবেটিস ঝুঁকি', 'Type 2 diabetes risk'],
  ['blood-pressure', 'উচ্চ রক্তচাপ', 'High blood pressure'],
  ['heart-health', 'হৃদ্‌স্বাস্থ্য', 'Cardiovascular health'],
  ['iron-deficiency', 'আয়রন ঘাটতিজনিত রক্তস্বল্পতা', 'Iron-deficiency anaemia'],
  ['weight', 'ওজন ও খাদ্যাভ্যাস', 'Weight and eating habits'],
  ['bone-health', 'হাড়ের স্বাস্থ্য', 'Bone health'],
  ['kidney-health', 'কিডনির স্বাস্থ্য', 'Kidney health'],
].map(([slug, bn, en]) => ({ slug, bn, en }));
export const articles = [
  [
    'food-safety-everyday',
    'আমরা প্রতিদিন যা খাচ্ছি, তা কতটা নিরাপদ?',
    'How safe is the food we eat every day?',
  ],
  [
    'turmeric-colour',
    'হলুদের রং যত উজ্জ্বল, ততই কি খাঁটি?',
    'Does bright turmeric mean pure turmeric?',
  ],
  ['honey-water-test', 'খাঁটি মধু কি পানিতে ফেললেই চেনা যায়?', 'Can water identify pure honey?'],
  [
    'spice-adulteration',
    'মসলায় ভেজাল: আসল ঝুঁকি কোথায়?',
    'Spice adulteration: where is the real risk?',
  ],
  [
    'read-food-labels',
    'খাবারের প্যাকেটে মেয়াদ ছাড়াও কী দেখতে হবে?',
    'What else should you check on a food label?',
  ],
  ['natural-safe', 'প্রাকৃতিক খাবার মানেই কি নিরাপদ?', 'Does natural always mean safe?'],
  [
    'healthy-affordable',
    'স্বাস্থ্যকর খাবার মানেই কি দামি খাবার?',
    'Does healthy food have to be expensive?',
  ],
  [
    'everyday-protein',
    'ডাল, মাছ, ডিম: প্রতিদিনের খাবারে প্রোটিন',
    'Protein in everyday meals: dal, fish and eggs',
  ],
  ['safe-kitchen', 'নিরাপদ রান্নাঘরের পাঁচটি অভ্যাস', 'Five habits for a safer kitchen'],
].map(([slug, bn, en]) => ({ slug, bn, en }));
export const myths = [
  {
    q: 'মধু পানিতে ডুবলেই কি খাঁটি?',
    truth: false,
    a: 'না। পানিতে মধুর আচরণ দিয়ে বিশুদ্ধতা নির্ভরযোগ্যভাবে যাচাই করা যায় না। লেবেল, উৎস ও প্রযোজ্য পরীক্ষাগার তথ্য দেখুন।',
  },
  {
    q: 'শুধু রং দেখে হলুদের বিশুদ্ধতা বোঝা যায়?',
    truth: false,
    a: 'না। রং প্রাকৃতিকভাবেই বদলায়, আর রং দেখে নিরাপত্তা বা ভেজাল নিশ্চিত করা যায় না।',
  },
  {
    q: 'প্রাকৃতিক খাবার সবসময় নিরাপদ?',
    truth: false,
    a: 'না। প্রাকৃতিক খাবারেও জীবাণু, অ্যালার্জেন বা দূষণ থাকতে পারে। নিরাপদ সংগ্রহ, সংরক্ষণ ও রান্না গুরুত্বপূর্ণ।',
  },
  {
    q: 'মেয়াদ দেখে প্যাকেটের সব তথ্য বোঝা যায়?',
    truth: false,
    a: 'না। উপাদান, অ্যালার্জেন, প্রস্তুতকারক, ব্যাচ, সংরক্ষণবিধিও পড়ুন।',
  },
  {
    q: 'কাঁচা দুধ ফুটিয়ে নিলেই সব ঝুঁকি শেষ?',
    truth: false,
    a: 'ঘরের ফুটানো কিছু জীবাণু কমায়, তবে নিরাপদ উৎস ও সঠিক সংরক্ষণও জরুরি।',
  },
  {
    q: 'একটি খাবার কি ডায়াবেটিস সারায়?',
    truth: false,
    a: 'না। কোনো একক খাবার রোগ সারায় না; চিকিৎসা ব্যক্তিভিত্তিক এবং স্বাস্থ্যকর্মীর সঙ্গে নির্ধারিত হওয়া উচিত।',
  },
  ...[
    'রান্না করা খাবার দীর্ঘক্ষণ ঘরের তাপমাত্রায় রাখা নিরাপদ?',
    'একই ছুরি দিয়ে কাঁচা মাছ ও সবজি কাটা ঠিক?',
    'শুধু দাম বেশি মানেই খাবার ভালো?',
    'প্যাকেট খোলার পরও মেয়াদ একইভাবে প্রযোজ্য?',
    'বাদামে অ্যালার্জি গুরুতর হতে পারে?',
    'হাত ধোয়া খাবার নিরাপত্তায় সাহায্য করে?',
  ].map((q, i) => ({
    q,
    truth: [false, false, false, false, true, true][i],
    a: [
      'দ্রুত ঠান্ডা করে নিরাপদ তাপমাত্রায় রাখুন; সময় ও তাপমাত্রা নিয়ন্ত্রণ জরুরি।',
      'না। আলাদা সরঞ্জাম বা ধোয়ার ব্যবস্থা না থাকলে জীবাণু ছড়াতে পারে।',
      'না। দাম একা মান বা নিরাপত্তার প্রমাণ নয়।',
      'না। প্যাকেট খোলার পর আলাদা সংরক্ষণ নির্দেশ থাকতে পারে।',
      'হ্যাঁ। অ্যালার্জেন তথ্য পড়ুন এবং গুরুতর প্রতিক্রিয়ায় জরুরি সেবা নিন।',
      'হ্যাঁ। সাবান ও নিরাপদ পানিতে হাত ধোয়া নিরাপদ খাদ্য ব্যবহারের মূল চর্চা।',
    ][i],
  })),
];
