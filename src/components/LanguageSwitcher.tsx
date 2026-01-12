
'use client';
import { useLocale } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const switchLang = (newLang: string) => {
    // Mevcut path'i koruyarak dili değiştir
    const segments = pathname.split('/');
    segments[1] = newLang; // /tr/... -> /en/...
    const newPath = segments.join('/');
    router.push(newPath);
  };

  return (
    <div className="flex gap-1 bg-white/20 p-1 rounded-lg backdrop-blur-sm">
      <button onClick={() => switchLang('tr')} className={`px-2 py-1 rounded ${locale === 'tr' ? 'bg-white text-primary font-bold' : 'text-white/80'}`}>TR</button>
      <button onClick={() => switchLang('en')} className={`px-2 py-1 rounded ${locale === 'en' ? 'bg-white text-primary font-bold' : 'text-white/80'}`}>EN</button>
    </div>
  );
}
