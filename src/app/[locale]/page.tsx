
import WaiterButton from '@/components/WaiterButton';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { useTranslations } from 'next-intl';

const DEMO_TABLE_ID = "clskd92s0000108l4hj2j19x";

export default function Home() {
  const t = useTranslations('Index');

  return (
    <main className="max-w-md mx-auto bg-white min-h-screen shadow-xl overflow-hidden relative pb-24">
      <header className="bg-primary p-6 text-white flex justify-between items-center sticky top-0 z-10 shadow-md">
        <div>
          <h1 className="text-2xl font-bold">{t('title')}</h1>
          <p className="text-xs opacity-80">Masa: 5</p>
        </div>
        <LanguageSwitcher />
      </header>

      <div className="p-4 space-y-4">
        <div className="flex gap-4 p-4 border rounded-xl hover:shadow-md transition bg-white items-center">
          <div className="w-20 h-20 bg-gray-200 rounded-lg flex items-center justify-center text-4xl">🍔</div>
          <div className="flex-1">
            <h3 className="font-bold text-lg">Hamburger</h3>
            <p className="text-gray-500 text-sm">Cheddar, turşu, özel sos</p>
            <p className="text-primary font-bold mt-1">250 ₺</p>
          </div>
          <button className="bg-secondary text-white w-8 h-8 rounded-full flex items-center justify-center">+</button>
        </div>

         <div className="flex gap-4 p-4 border rounded-xl hover:shadow-md transition bg-white items-center">
          <div className="w-20 h-20 bg-gray-200 rounded-lg flex items-center justify-center text-4xl">🥤</div>
          <div className="flex-1">
            <h3 className="font-bold text-lg">Cola</h3>
            <p className="text-gray-500 text-sm">330ml, Soğuk</p>
            <p className="text-primary font-bold mt-1">50 ₺</p>
          </div>
          <button className="bg-secondary text-white w-8 h-8 rounded-full flex items-center justify-center">+</button>
        </div>
      </div>

      <WaiterButton tableId={DEMO_TABLE_ID} />
    </main>
  );
}
