
import WaiterButton from '@/components/WaiterButton';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { useTranslations } from 'next-intl';

const DEMO_TABLE_ID = "clskd92s0000108l4hj2j19x";

export default function Home() {
  const t = useTranslations('Index');
  return (
    <main className="max-w-md mx-auto bg-white min-h-screen shadow-xl overflow-hidden relative pb-24">
      <header className="bg-primary p-6 text-white flex justify-between items-center sticky top-0 z-10">
        <h1 className="text-2xl font-bold">{t('title')}</h1>
        <LanguageSwitcher />
      </header>
      <div className="p-4"><p className="text-center text-gray-500">Menü yükleniyor...</p></div>
      <WaiterButton tableId={DEMO_TABLE_ID} />
    </main>
  );
}
