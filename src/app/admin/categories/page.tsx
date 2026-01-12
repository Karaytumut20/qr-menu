
import { PrismaClient } from "@prisma/client";
import { createCategory, deleteCategory } from "@/app/actions/menu";
import { Trash2, Plus } from "lucide-react";

const prisma = new PrismaClient();

export default async function CategoriesPage() {
  const categories = await prisma.category.findMany({
    include: { _count: { select: { products: true } } }
  });

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Kategori Yönetimi</h1>

      {/* Ekleme Formu */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Plus className="bg-primary text-white rounded-full p-1" size={24} /> Yeni Kategori Ekle
        </h2>
        <form action={createCategory} className="flex gap-4 items-end">
          <div className="flex-1">
            <label className="text-sm text-gray-500 mb-1 block">Kategori Adı (TR)</label>
            <input name="name_tr" required className="w-full border p-2 rounded-lg outline-primary" placeholder="Örn: Ana Yemekler" />
          </div>
          <div className="flex-1">
            <label className="text-sm text-gray-500 mb-1 block">Category Name (EN)</label>
            <input name="name_en" required className="w-full border p-2 rounded-lg outline-primary" placeholder="e.g. Main Courses" />
          </div>
          <button className="bg-secondary text-white px-6 py-2.5 rounded-lg hover:bg-gray-800 transition">Ekle</button>
        </form>
      </div>

      {/* Liste */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {categories.map((cat) => (
          <div key={cat.id} className="bg-white p-4 rounded-xl shadow-sm border flex justify-between items-center group">
            <div>
              <h3 className="font-bold text-lg">{cat.name_tr}</h3>
              <p className="text-xs text-gray-400">{cat.name_en} • {cat._count.products} Ürün</p>
            </div>
            <form action={deleteCategory.bind(null, cat.id)}>
              <button className="text-red-300 hover:text-red-500 p-2 transition"><Trash2 size={20} /></button>
            </form>
          </div>
        ))}
        {categories.length === 0 && (
          <p className="text-gray-400 col-span-2 text-center py-10">Henüz kategori eklenmemiş.</p>
        )}
      </div>
    </div>
  );
}
