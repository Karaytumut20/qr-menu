
'use client';
import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await signIn('credentials', {
      email, password, redirect: false
    });

    if (res?.ok) router.push('/admin');
    else alert('Hatalı giriş!');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6 text-secondary">Yönetici Girişi</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="email" value={email} onChange={e => setEmail(e.target.value)}
            className="w-full p-3 border rounded-lg" placeholder="admin@menu.com" />
          <input type="password" value={password} onChange={e => setPassword(e.target.value)}
            className="w-full p-3 border rounded-lg" placeholder="******" />
          <button type="submit" className="w-full bg-primary text-white py-3 rounded-lg font-bold">Giriş Yap</button>
        </form>
      </div>
    </div>
  );
}
