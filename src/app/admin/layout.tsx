
'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, UtensilsCrossed, QrCode, LogOut, Menu, Coffee, PackageSearch } from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const pathname = usePathname();

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, href: '/admin' },
    { name: 'Kategoriler', icon: Coffee, href: '/admin/categories' }, // YENİ
    { name: 'Ürünler', icon: UtensilsCrossed, href: '/admin/products' }, // YENİ
    { name: 'Masalar & QR', icon: QrCode, href: '/admin/tables' },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      <aside className={`bg-secondary text-white transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-20'} flex flex-col`}>
        <div className="p-6 flex items-center justify-between font-bold text-xl border-b border-gray-800">
          {isSidebarOpen ? <span className="text-primary">QR MASTER</span> : <span>QR</span>}
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link key={item.href} href={item.href}
                className={`flex items-center gap-4 p-3 rounded-lg transition-colors ${isActive ? 'bg-primary text-white shadow-lg' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
                <Icon size={24} />
                {isSidebarOpen && <span>{item.name}</span>}
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-gray-800">
           <button onClick={() => window.location.href = '/api/auth/signout'} className="flex items-center gap-4 p-3 text-red-400 hover:text-red-300 w-full hover:bg-red-900/20 rounded-lg transition">
             <LogOut size={24} />
             {isSidebarOpen && <span>Çıkış Yap</span>}
           </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm p-4 flex items-center justify-between z-10">
          <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-gray-100 rounded-lg transition">
            <Menu className="text-gray-600" />
          </button>
          <div className="flex items-center gap-4">
             <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold">A</div>
          </div>
        </header>
        <main className="flex-1 overflow-auto p-6 scroll-smooth">
          {children}
        </main>
      </div>
    </div>
  );
}
