
'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Bell, CheckCircle, Loader2 } from 'lucide-react';

export default function WaiterButton({ tableId }: { tableId: string }) {
  const t = useTranslations('Index');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const callWaiter = async () => {
    setStatus('loading');
    try {
      const res = await fetch('/api/service', {
        method: 'POST',
        body: JSON.stringify({ tableId, type: 'WAITER' }),
      });
      if(res.ok) setStatus('success');
    } catch (e) {
      console.error(e);
      setStatus('idle');
    }
    setTimeout(() => setStatus('idle'), 3000);
  };

  return (
    <button
      onClick={callWaiter}
      disabled={status !== 'idle'}
      className={`fixed bottom-6 right-6 p-4 rounded-full shadow-lg transition-all flex items-center gap-2
        ${status === 'success' ? 'bg-green-500 text-white' : 'bg-primary text-white hover:scale-105 active:scale-95'}`}
    >
      {status === 'loading' && <Loader2 className="animate-spin w-6 h-6" />}
      {status === 'success' && <CheckCircle className="w-6 h-6" />}
      {status === 'idle' && <Bell className="w-6 h-6" />}

      {status === 'idle' && <span className="font-bold pr-2">{t('callWaiter')}</span>}
    </button>
  );
}
