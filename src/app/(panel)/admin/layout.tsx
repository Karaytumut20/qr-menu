
'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, UtensilsCrossed, QrCode, LogOut, Menu, Coffee } from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const pathname = usePathname();

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, href: '/admin' },
    { name: 'Kategoriler', icon: Coffee, href: '/admin/categories' },
    { name: 'Ürünler', icon: UtensilsCrossed, href: '/admin/products' },
    { name: 'Masalar & QR', icon: QrCode, href: '/admin/tables' },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      <aside className={`bg-secondary text-white transition-all ${isSidebarOpen ? 'w-64' : 'w-20'} flex flex-col`}>
        <div className="p-6 font-bold text-xl border-b border-gray-800">QR MANAGER</div>
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => (
            <Link key={item.href} href={item.href} className="flex items-center gap-4 p-3 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white">
              <item.icon size={24} />
              {isSidebarOpen && <span>{item.name}</span>}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="flex-1 p-6 overflow-auto">{children}</main>
    </div>
  );
}
