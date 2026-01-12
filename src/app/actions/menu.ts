
'use server';

import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";

const prisma = new PrismaClient();

// --- KATEGORİ İŞLEMLERİ ---

export async function createCategory(formData: FormData) {
  const name_tr = formData.get("name_tr") as string;
  const name_en = formData.get("name_en") as string;

  await prisma.category.create({
    data: { name_tr, name_en }
  });

  revalidatePath('/admin/categories');
}

export async function deleteCategory(id: string) {
  try {
    await prisma.category.delete({ where: { id } });
    revalidatePath('/admin/categories');
  } catch (error) {
    console.error("Kategori silinirken hata:", error);
    // Gerçek hayatta burada toast mesajı dönebiliriz
  }
}

// --- ÜRÜN İŞLEMLERİ ---

export async function createProduct(formData: FormData) {
  const name_tr = formData.get("name_tr") as string;
  const name_en = formData.get("name_en") as string;
  const price = parseFloat(formData.get("price") as string);
  const categoryId = formData.get("categoryId") as string;
  const image = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop"; // Demo Resim

  await prisma.product.create({
    data: {
      name_tr,
      name_en,
      price,
      categoryId,
      image
    }
  });

  revalidatePath('/admin/products');
}

export async function deleteProduct(id: string) {
  await prisma.product.delete({ where: { id } });
  revalidatePath('/admin/products');
}

// Ürün stoğunu aç/kapa (İleri seviye özellik)
// Not: Şemada 'isAvailable' alanı eksik olabilir, prisma db push ile düzelteceğiz.
export async function toggleProductStatus(id: string, currentStatus: boolean) {
  /*
    NOT: Bu özelliği tam kullanmak için şemaya isAvailable eklememiz gerekecek.
    Faz 1'deki şemada bu yoktu, script sonunda şemayı güncelleyeceğiz.
  */
  // await prisma.product.update({
  //   where: { id },
  //   data: { isAvailable: !currentStatus }
  // });
  // revalidatePath('/admin/products');
}
