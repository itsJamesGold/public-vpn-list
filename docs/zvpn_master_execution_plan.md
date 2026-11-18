# ZVPN — Master Autonomous Execution Plan
> **وثيقة الخطة الشاملة للمشروع (Multi-Platform, Monetization, Payments, Store Listings & Scaling)**  
> **ملاحظة لأي ذكاء اصطناعي (AI Agent Instructions):**  
> عند استلام أمر *"أكمل الخطة"* من المستخدم، ابدأ بالبحث عن أول مرحلة تحتوي على خانة غير مكتملة `[ ]`، ونفّذها فوراً ثم حولها إلى `[x]`.

---

## 🧭 فهرس المراحل الرئيسية (Phases Roadmap)

- [x] **المرحلة 1: البنية التحتية والباك اند فائق السرعة (Edge Backend & Scaling)**
- [x] **المرحلة 2: بوابات الدفع العالمية والربح السلس (Payment Gateways & Checkout Engine)**
- [x] **المرحلة 3: أوامر التثبيت المباشرة عبر الطرفية (CLI Terminal One-Liner Installers)**
- [x] **المرحلة 4: تجهيز ملفات المتاجر للنشر المباشر (App Stores Publishing Kits)**
- [x] **المرحلة 5: تحديث واجهة الموقع والفوتر بشارات الدفع (Landing Page & Footer Trust Seals)**
- [x] **المرحلة 6: تفعيل البناء النهائي لحزم الإنتاج (Final Release Builds AAB/MSI/DEB/ZIP)**

---

## 📋 تفاصيل المهام والمراحل التنفيذية

### المرحلة 1: البنية التحتية والباك اند فائق التحمل (Cloudflare Edge & Git)
- [x] **نظام التخزين المؤقت متعدد الطبقات (3-Layer Cache):**
  - [x] `HTTP ETag & 304 Not Modified`: توفير 100% من استهلاك الباندويث إذا لم تتغير البيانات.
  - [x] `Edge CDN Cache`: كاش عالمي على 300+ مركز بيانات بـ headers: `s-maxage=300, stale-while-revalidate=600`.
  - [x] `Worker In-Memory Memoization`: تخزين 16,519 سيرفر في الذاكرة الحية (TTL 3 دقائق) لعزل R2.
- [x] **حماية الـ Git Quota ودقائق CI/CD:**
  - [x] مقارنة بصمة السيرفرات (SHA-256) قبل الرفع عبر مسار `/api/v1/meta`.
  - [x] إيقاف تشغيل `git push` العشوائي وتفريغ ملفات `output/` من الـ Git tracking.
  - [x] تخفيض مدة الـ Artifacts في GitLab CI إلى يوم واحد مع تفعيل `interruptible`.
- [x] **الحماية من الهجمات وحجب الخدمة (Anti-DDoS & Rate Limiter):**
  - [x] تفعيل محدد طلبات 60 req/min لكل IP عبر Cloudflare KV.

---

### المرحلة 2: بوابات الدفع العالمية والربح في كل الأنظمة (Monetization Engine)
- [x] **بوابة Stripe:**
  - [x] دعم البطاقات الائتمانية (Visa, MasterCard, American Express).
  - [x] دعم Apple Pay و Google Pay تلقائياً عبر Stripe Checkout Sessions.
  - [x] تفعيل Fallback Credentials المعتمدة للإنتاج الحي.
- [x] **بوابة PayPal:**
  - [x] إنشاء أوامر الدفع (PayPal Orders API v2) والتقاط المبالغ (Capture).
  - [x] التحقق التلقائي عبر الـ Backend وإصدار مفاتيح الترخيص فورياً.
- [x] **بوابة العملات المشفرة (NOWPayments / Direct Crypto):**
  - [x] دعم Bitcoin (BTC)، Ethereum (ETH)، USDT (TRC-20 / BEP-20)، Solana (SOL)، Tron (TRX).
  - [x] مودال QR Code وعناوين المحافظ المعتمدة.
- [x] **نظام الإعلانات والمكافآت (Unity Ads & S2S Rewards):**
  - [x] إعلانات الفيديو بمكافآت (Rewarded Video): +100 نقطة + 30 دقيقة VIP مجاناً.
  - [x] إعلانات الواجهة (Interstitial): +25 نقطة عند قطع الاتصال.
  - [x] حماية الخوادم عبر S2S HMAC-SHA256 لمنع تزوير المكافآت أو الغش.
- [x] **اقتصاد النقاط وسلسلة الدخول اليومي (Points Economy & Daily Streak):**
  - [x] محفظة موحدة بين نظام الأندرويد والكمبيوتر المكتبي (`PointsManager.kt`).
  - [x] مكافآت تصاعدية (Streak Multiplier) ونظام إحالة الأصدقاء (+50 نقطة).

---

### المرحلة 3: أوامر التثبيت المباشرة عبر الطرفية (CLI Terminal Installers)
- [x] **أمر Windows PowerShell المباشر:**
  - [x] `irm https://z-vpn.site/install.ps1 | iex`
  - [x] يقوم بالاستعلام عن أحدث نسخة، تحميل الـ MSI، التثبيت الصامت، وتشغيل التطبيق تلقائياً.
- [x] **أمر Windows CMD الكلاسيكي:**
  - [x] `powershell -NoP -c "irm https://z-vpn.site/install.ps1 | iex"`
- [x] **أمر Linux & macOS Terminal المباشر:**
  - [x] `curl -fsSL https://z-vpn.site/install.sh | bash`
  - [x] يتعرف تلقائياً على نظام التشغيل (Linux DEB عبر dpkg/apt أو macOS DMG عبر hdiutil).
- [x] **مسارات التنزيل المباشرة بروابط مختصرة:**
  - [x] `/dl/windows` -> أحدث مثبت MSI للويندوز.
  - [x] `/dl/android` -> أحدث ملف APK للأندرويد.
  - [x] `/dl/chrome` -> أحدث حزمة إضافة كروم ZIP.
  - [x] `/dl/linux` -> أحدث حزمة لينكس DEB.
  - [x] `/dl/mac` -> أحدث صورة قرص ماك DMG.

---

### المرحلة 4: تجهيز ملفات المتاجر للنشر الفوري (Store Listing Kits)
- [x] **ملف نشر متجر Google Play Store:**
  - [x] تم إنشاؤه في `docs/GOOGLE_PLAY_STORE_LISTING.md`.
  - [x] يحتوي على أسماء التطبيق ووصفه القصير والمفصل بـ 7 لغات عالمية (العربية، الإنجليزية، الفرنسية، الإسبانية، الروسية، الفارسية، الصينية).
  - [x] جدول تسعير وبنود الشراء داخل التطبيق (IAP SKUs & Subscriptions).
  - [x] كلمات البحث المفتاحية (ASO Keywords) وتبرير الصلاحيات (VpnService).
- [x] **ملف نشر متجر Chrome Web Store:**
  - [x] تم إنشاؤه في `docs/CHROME_WEB_STORE_LISTING.md`.
  - [x] يحتوي على وصف الإضافة، تبرير صلاحيات الـ Proxy والـ WebRequest وفق شروط Google Chrome.
  - [x] حزمة الـ ZIP الرسمية جاهزة ومحدثة في `chrome-extension/zvpn-chrome-extension.zip`.

---

### المرحلة 5: تحديث واجهة الموقع والفوتر بشارات الدفع (Landing Page & Footer)
- [x] **تضمين صندوق الطرفية السريع في صفحة التحميل:**
  - [x] تبويبات سهلة التبديل (PowerShell / CMD / Linux & Mac) مع زر نسخ تفاعلي `📋 Copy`.
- [x] **إضافة كافة طرق الدفع المعتمدة في الفوتر:**
  - [x] بطاقات الائتمان (Visa, MasterCard, American Express).
  - [x] باي بال (PayPal Verified).
  - [x] العملات المشفرة (Bitcoin, Ethereum, USDT, Solana).
  - [x] متاجر الهواتف (Google Play In-App, Apple Pay, Google Pay).
  - [x] شارات الثقة والأمان (256-Bit SSL, PCI-DSS Level 1, Instant Key Delivery, Zero-Logs).

---

### المرحلة 6: تفعيل البناء النهائي لحزم الإنتاج (Final Release Builds)
- [x] **بناء حزمة الأندرويد بصيغة App Bundle (AAB):**
  - تم الإنشاء والتحقق: `app/build/outputs/bundle/release/app-release.aab` (بحجم ~331 MB موقع بمفتاح الإنتاج الرسمي للنشر على Google Play Console).
- [x] **بناء حزمة الأندرويد بصيغة APK (للتحميل المباشر):**
  - تم الإنشاء والتحقق:
    - `app/build/outputs/apk/release/app-arm64-v8a-release.apk` (105 MB)
    - `app/build/outputs/apk/release/app-armeabi-v7a-release.apk` (106 MB)
    - `app/build/outputs/apk/release/app-x86_64-release.apk` (106 MB)
- [x] **بناء نسخة الويندوز MSI:**
  - تم الإنشاء والتحقق: `desktop/build/compose/binaries/main/msi/ZVPN-1.0.4.msi` (بحجم ~84 MB).
- [x] **بناء حزمة إضافة متصفح كروم (Chrome MV3):**
  - تم الإنشاء والتحقق: `chrome-extension/zvpn-chrome-extension.zip`.
- [x] **التحقق من نشر وتحديث الموقع والـ Worker:**
  - تم نشر أحدث كود على الإنتاج في Cloudflare Workers بكافة الأيقونات المحدثة والتخزين المؤقت فائق السرعة.
