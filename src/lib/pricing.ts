// Fill in real prices here, e.g. price: { fa: "۳۵ میلیون تومان", en: "from $700" }. null = "after consultation".
export const tiers = [
  { id: "basic", fa: { name: "پلن پایه", tag: "سایت معرفی" }, en: { name: "Basic", tag: "Presentation site" }, price: null as null | { fa: string; en: string } },
  { id: "pro", fa: { name: "پلن حرفه‌ای", tag: "پرطرفدار" }, en: { name: "Professional", tag: "Most popular" }, price: null as null | { fa: string; en: string } },
  { id: "advanced", fa: { name: "پلن پیشرفته", tag: "فروشگاه و سامانه" }, en: { name: "Advanced", tag: "Store or platform" }, price: null as null | { fa: string; en: string } },
] as const;
export const features: { fa: string; en: string; t: [boolean, boolean, boolean] }[] = [
  { fa: "طراحی واکنش‌گرا (موبایل، تبلت، دسکتاپ)", en: "Responsive design", t: [true, true, true] },
  { fa: "سئوی پایه، نقشه سایت و داده ساختاریافته", en: "Baseline SEO, sitemap and structured data", t: [true, true, true] },
  { fa: "هدرهای امنیتی و اعتبارسنجی فرم‌ها", en: "Security headers and form validation", t: [true, true, true] },
  { fa: "دکمه‌های تماس و واتساپ", en: "Contact and WhatsApp buttons", t: [true, true, true] },
  { fa: "دو زبانه یا چندزبانه", en: "Bilingual or multilingual", t: [false, true, true] },
  { fa: "مقالات", en: "Articles", t: [false, true, true] },
  { fa: "اتصال Search Console و آنالیتیکس", en: "Search Console and analytics", t: [false, true, true] },
  { fa: "انیمیشن و جلوه‌های سه‌بعدی", en: "Animation and 3D effects", t: [false, true, true] },
  { fa: "پنل مدیریت", en: "Admin panel", t: [false, false, true] },
  { fa: "فروشگاه و سبد خرید", en: "Store and cart", t: [false, false, true] },
  { fa: "اتصال درگاه پرداخت", en: "Payment gateway", t: [false, false, true] },
  { fa: "دستیار آنلاین و اتوماسیون", en: "Online assistant and automation", t: [false, false, true] },
  { fa: "پشتیبانی پس از انتشار (شرایط در مشاوره)", en: "Post-launch support (terms in consultation)", t: [true, true, true] },
];
