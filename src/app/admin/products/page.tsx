
import { PrismaClient } from "@prisma/client";
import { createProduct, deleteProduct } from "@/app/actions/menu";
import { Trash2, Plus, Image as ImageIcon } from "lucide-react";

const prisma = new PrismaClient();

export default async function ProductsPage() {
  const products = await prisma.product.findMany({
    include: { category: true },
    orderBy: { createdAt: 'desc' }
  });

  const categories = await prisma.category.findMany();

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Ürün Yönetimi</h1>
        <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-bold">Total: {products.length}</span>
      </div>

      {/* Ekleme Formu */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
        <h2 className="text-lg font-semibold mb-4">Yeni Ürün Ekle</h2>
        <form action={createProduct} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div className="md:col-span-1">
             <label className="text-xs text-gray-500 mb-1 block">Kategori</label>
             <select name="categoryId" className="w-full border p-2.5 rounded-lg outline-primary bg-white" required>
               <option value="">Seçiniz...</option>
               {categories.map(c => <option key={c.id} value={c.id}>{c.name_tr}</option>)}
             </select>
          </div>
          <div className="md:col-span-1">
            <label className="text-xs text-gray-500 mb-1 block">Ürün Adı (TR)</label>
            <input name="name_tr" required className="w-full border p-2 rounded-lg outline-primary" placeholder="Adana Kebap" />
          </div>
          <div className="md:col-span-1">
            <label className="text-xs text-gray-500 mb-1 block">Price (TL)</label>
            <input name="price" type="number" step="0.01" required className="w-full border p-2 rounded-lg outline-primary" placeholder="250" />
          </div>
          <div className="md:col-span-1">
             <label className="text-xs text-gray-500 mb-1 block">Product Name (EN)</label>
             <input name="name_en" required className="w-full border p-2 rounded-lg outline-primary" placeholder="Spicy Kebab" />
          </div>

          <button className="md:col-span-4 w-full bg-secondary text-white py-3 rounded-lg hover:bg-gray-800 transition font-medium mt-2">
            Ürünü Kaydet
          </button>
        </form>
      </div>

      {/* Ürün Listesi */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-xl shadow-sm border overflow-hidden group hover:shadow-md transition">
            <div className="h-40 bg-gray-100 relative">
              {/* Resim alanı (Demo) */}
              <div className="w-full h-full bg-cover bg-center" style={{backgroundImage: `url('${product.image || ''}')`}}></div>
              <div className="absolute top-2 right-2 bg-white/90 px-2 py-1 rounded text-xs font-bold text-gray-600">
                {product.category.name_tr}
              </div>
            </div>
            <div className="p-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-gray-800">{product.name_tr}</h3>
                  <p className="text-xs text-gray-500">{product.name_en}</p>
                </div>
                <span className="text-primary font-bold">{parseFloat(product.price.toString()).toFixed(2)} ₺</span>
              </div>

              <div className="mt-4 pt-4 border-t flex justify-between items-center">
                <span className="text-xs text-green-600 font-medium flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div> Stokta
                </span>
                <form action={deleteProduct.bind(null, product.id)}>
                   <button className="text-gray-400 hover:text-red-500 transition"><Trash2 size={18} /></button>
                </form>
              </div>
            </div>
          </div>
        ))}

        {products.length === 0 && (
          <div className="col-span-full text-center py-12 text-gray-400 bg-gray-50 rounded-xl border border-dashed">
            <ImageIcon className="mx-auto mb-2 opacity-50" size={48} />
            <p>Henüz ürün eklenmemiş. Yukarıdan ekleyebilirsin.</p>
          </div>
        )}
      </div>
    </div>
  );
}
