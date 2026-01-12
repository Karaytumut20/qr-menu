const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const PROJECT_DIR = process.cwd();
const APP_DIR = path.join(PROJECT_DIR, "src", "app");

// Renkli konsol
const colors = {
  reset: "\x1b[0m",
  green: "\x1b[32m",
  blue: "\x1b[34m",
  red: "\x1b[31m",
  yellow: "\x1b[33m",
};
const log = (msg, color = colors.reset) =>
  console.log(`${color}${msg}${colors.reset}`);

log("\n🧹 NİHAİ TEMİZLİK VE ONARIM BAŞLATILIYOR...", colors.blue);

// 1. SİLİNECEK ZOMBİ KLASÖRLER LİSTESİ
// Bu klasörler (panel) veya (site) grubunun DIŞINDA kaldığı için çakışma yaratıyor.
const zombies = [
  path.join(APP_DIR, "auth"), // Çakışan Login klasörü
  path.join(APP_DIR, "admin"), // Çakışan Admin klasörü (varsa)
  path.join(APP_DIR, "[locale]"), // Çakışan Menü klasörü (varsa)
  path.join(APP_DIR, "layout.tsx"), // Çakışan Ana Layout (varsa)
];

zombies.forEach((zombiePath) => {
  if (fs.existsSync(zombiePath)) {
    try {
      fs.rmSync(zombiePath, { recursive: true, force: true });
      log(
        `🗑️ SİLİNDİ: ${path.relative(PROJECT_DIR, zombiePath)}`,
        colors.green
      );
    } catch (e) {
      log(
        `❌ SİLİNEMEDİ (Manuel Siliniz): ${path.relative(
          PROJECT_DIR,
          zombiePath
        )}`,
        colors.red
      );
    }
  }
});

// 2. NEXTAUTH SECRET KONTROLÜ (Server Error Çözümü)
const envPath = path.join(PROJECT_DIR, ".env");
let envContent = "";

if (fs.existsSync(envPath)) {
  envContent = fs.readFileSync(envPath, "utf-8");
}

// Eğer NEXTAUTH_SECRET yoksa ekleyelim
if (!envContent.includes("NEXTAUTH_SECRET")) {
  log("\n🔑 .env dosyasına NEXTAUTH_SECRET ekleniyor...", colors.yellow);
  const secretKey = `NEXTAUTH_SECRET="gizli-anahtar-${Date.now()}-${Math.random()
    .toString(36)
    .substring(7)}"`;

  // Varsa yeni satıra, yoksa direkt ekle
  const newContent = envContent ? `${envContent}\n${secretKey}` : secretKey;
  fs.writeFileSync(envPath, newContent);
  log("✅ NEXTAUTH_SECRET eklendi.", colors.green);
} else {
  log("✅ NEXTAUTH_SECRET zaten mevcut.", colors.green);
}

// 3. API ROUTE KONTROLÜ
// API klasörü yerinde mi?
const apiDir = path.join(APP_DIR, "api");
if (!fs.existsSync(apiDir)) {
  log(
    "⚠️ UYARI: API klasörü bulunamadı. Lütfen setup_phase1.js dosyasını tekrar inceleyin.",
    colors.red
  );
} else {
  log("✅ API klasörü mevcut.", colors.green);
}

log("\n✨ TEMİZLİK BİTTİ! ✨", colors.green);
log("👉 Lütfen şu komutu çalıştırın: npm run dev", colors.blue);
