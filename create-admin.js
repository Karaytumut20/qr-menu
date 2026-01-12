const { PrismaClient } = require("@prisma/client");
const { hash } = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  console.log("🔄 Admin kullanıcısı kontrol ediliyor...");

  const email = "admin@menu.com";
  const password = await hash("admin123", 12);

  // Mevcut kullanıcıyı bulmaya çalış, yoksa oluştur
  const user = await prisma.user.upsert({
    where: { email },
    update: {
      password: password, // Şifreyi güncelle (ne olur ne olmaz)
    },
    create: {
      email,
      name: "Admin",
      password,
      role: "ADMIN",
    },
  });

  console.log("✅ KULLANICI OLUŞTURULDU/GÜNCELLENDİ!");
  console.log("-------------------------------------");
  console.log(`🆔 ID: ${user.id}`);
  console.log(`📧 Email: ${user.email}`);
  console.log(`🔑 Şifre: admin123`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error("❌ HATA:", e);
    await prisma.$disconnect();
    process.exit(1);
  });
