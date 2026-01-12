
import { LayoutDashboard, UtensilsCrossed, QrCode } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-gray-500 text-sm font-medium">Toplam Sipariş</h3>
        <p className="text-3xl font-bold text-gray-800 mt-2">1,245</p>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-gray-500 text-sm font-medium">Aktif Masalar</h3>
        <p className="text-3xl font-bold text-primary mt-2">8/12</p>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-gray-500 text-sm font-medium">Bekleyen İstek</h3>
        <p className="text-3xl font-bold text-orange-500 mt-2">3</p>
      </div>
    </div>
  );
}
