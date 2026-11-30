/** Shared bilingual UI labels so every surface names things the same way. */
export type Bilingual = { bn: string; en: string };

export const categoryLabels: Record<string, Bilingual> = {
  fruit: { bn: 'ফল', en: 'Fruit' },
  vegetable: { bn: 'সবজি', en: 'Vegetables' },
  grain: { bn: 'শস্য', en: 'Grains' },
  legume: { bn: 'ডাল', en: 'Pulses' },
  fish: { bn: 'মাছ', en: 'Fish' },
  'animal-food': { bn: 'ডিম', en: 'Eggs' },
  dairy: { bn: 'দুগ্ধজাত', en: 'Dairy' },
  nuts: { bn: 'বাদাম', en: 'Nuts' },
  spice: { bn: 'মসলা', en: 'Spices' },
  oil: { bn: 'তেল', en: 'Oil' },
  sweetener: { bn: 'মিষ্টিকারক', en: 'Sweeteners' },
  traditional: { bn: 'পরিচিত খাবার', en: 'Local favourites' },
};

export function categoryLabel(key: string, en: boolean): string {
  const label = categoryLabels[key];
  return label ? (en ? label.en : label.bn) : key;
}

export const reviewStatusLabels: Record<string, Bilingual> = {
  'editorial-draft': { bn: 'সম্পাদকীয় খসড়া', en: 'Editorial draft' },
  'source-checked': { bn: 'উৎস যাচাইকৃত', en: 'Source checked' },
  'clinician-reviewed': { bn: 'চিকিৎসক পর্যালোচিত', en: 'Clinician reviewed' },
};

export function reviewStatusLabel(key: string, en: boolean): string {
  const label = reviewStatusLabels[key];
  return label ? (en ? label.en : label.bn) : key;
}

/** Display names for URL segments used in breadcrumbs. */
export const sectionLabels: Record<string, Bilingual> = {
  foods: { bn: 'খাবার', en: 'Foods' },
  nutrients: { bn: 'পুষ্টি', en: 'Nutrition' },
  health: { bn: 'স্বাস্থ্য', en: 'Health' },
  tools: { bn: 'টুলস', en: 'Tools' },
  myths: { bn: 'মিথ যাচাই', en: 'Myth check' },
  articles: { bn: 'পড়ুন', en: 'Guides' },
  habits: { bn: 'ভালো অভ্যাস', en: 'Everyday habits' },
  safety: { bn: 'খাদ্য নিরাপত্তা', en: 'Food safety' },
  'organic-claims': { bn: 'অর্গানিক দাবির যাচাই', en: 'Checking organic claims' },
  seasonal: { bn: 'মৌসুমি খাবার', en: 'Seasonal foods' },
  about: { bn: 'পরিচিতি', en: 'About' },
  methodology: { bn: 'তথ্য পদ্ধতি', en: 'Our method' },
  'editorial-policy': { bn: 'সম্পাদকীয় নীতি', en: 'Editorial policy' },
  privacy: { bn: 'গোপনীয়তা', en: 'Privacy' },
  contact: { bn: 'যোগাযোগ', en: 'Contact' },
  bmi: { bn: 'BMI ক্যালকুলেটর', en: 'BMI calculator' },
  'plate-builder': { bn: 'প্লেট সাজান', en: 'Plate builder' },
  compare: { bn: 'খাবার তুলনা', en: 'Compare foods' },
  'label-explorer': { bn: 'লেবেল পড়ুন', en: 'Read a label' },
};
