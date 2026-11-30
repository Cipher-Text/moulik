import Link from 'next/link';
import { NavLink } from '@/components/NavLink';
import { notFound } from 'next/navigation';
const items = [
  ['foods', 'খাবার'],
  ['nutrients', 'পুষ্টি'],
  ['health', 'স্বাস্থ্য'],
  ['tools', 'টুলস'],
  ['myths', 'মিথ যাচাই'],
  ['articles', 'পড়ুন'],
];
export function generateStaticParams() {
  return [{ locale: 'bn' }, { locale: 'en' }];
}
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!['bn', 'en'].includes(locale)) notFound();
  const en = locale === 'en';
  const footerLinks = [
    ['about', 'পরিচিতি', 'About'],
    ['methodology', 'তথ্য পদ্ধতি', 'Our method'],
    ['editorial-policy', 'সম্পাদকীয় নীতি', 'Editorial policy'],
    ['privacy', 'গোপনীয়তা', 'Privacy'],
    ['contact', 'যোগাযোগ', 'Contact'],
    ['safety', 'খাদ্য নিরাপত্তা', 'Food safety'],
    ['seasonal', 'মৌসুমি খাবার', 'Seasonal foods'],
    ['habits', 'ভালো অভ্যাস', 'Everyday habits'],
  ];
  return (
    <div lang={locale}>
      <a className="skip-link" href="#main-content">
        {en ? 'Skip to content' : 'মূল লেখায় যান'}
      </a>
      <header className="site-header">
        <Link className="logo" href={`/${locale}/`} aria-label={en ? 'Moulik home' : 'মৌলিকের শুরু'}>
          {en ? 'Moulik' : 'মৌলিক'}
          <span className="brandline">
            {en ? 'Know your food. Live well.' : 'খাবারকে জানুন, জীবনকে ভালো রাখুন।'}
          </span>
        </Link>
        <nav className="nav" aria-label={en ? 'Main navigation' : 'প্রধান নেভিগেশন'}>
          {items.map(([path, bn]) => (
            <NavLink href={`/${locale}/${path}/`} key={path}>
              {en
                ? ((
                    {
                      foods: 'Foods',
                      nutrients: 'Nutrition',
                      health: 'Health',
                      tools: 'Tools',
                      myths: 'Myth check',
                      articles: 'Guides',
                    } as Record<string, string>
                  )[path] ?? bn)
                : bn}
            </NavLink>
          ))}
          <NavLink className="language-link" href={`/${en ? 'bn' : 'en'}/`} lang={en ? 'bn' : 'en'}>
            {en ? 'বাংলা' : 'English'}
          </NavLink>
        </nav>
      </header>
      <main id="main-content">{children}</main>
      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <Link className="footer-brand" href={`/${locale}/`}>
              {en ? 'Moulik' : 'মৌলিক'}
            </Link>
            <p>
              {en
                ? 'Independent food knowledge for everyday life in Bangladesh.'
                : 'বাংলাদেশের প্রতিদিনের খাবার নিয়ে স্বাধীন শিক্ষামূলক উদ্যোগ।'}
            </p>
            <p className="footer-note">
              {en
                ? 'Educational information, not personal medical advice.'
                : 'শিক্ষামূলক তথ্য; ব্যক্তিগত চিকিৎসা পরামর্শ নয়।'}
            </p>
          </div>
          <nav className="footerlinks" aria-label={en ? 'More information' : 'আরও তথ্য'}>
            {footerLinks.map(([p, bn, eng]) => (
              <Link key={p} href={`/${locale}/${p}/`}>
                {en ? eng : bn}
              </Link>
            ))}
          </nav>
        </div>
        <p className="copyright">
          © {new Date().getFullYear()} {en ? 'Moulik' : 'মৌলিক'} ·{' '}
          {en ? 'All content is educational.' : 'সব তথ্য শিক্ষামূলক উদ্দেশ্যে।'}
        </p>
      </footer>
    </div>
  );
}
