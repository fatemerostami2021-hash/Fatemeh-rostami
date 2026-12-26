export const seoCases = {
  "portfolio-site": {
    name: { fa: "سئوی سایت فاطمه رستمی", en: "Fatemeh Rostami Portfolio SEO" },
    url: "https://fatemeh-rostami.vercel.app",
    intro: { fa: "مطالعه موردی بهینه‌سازی همین سایت شخصی با ثبت گزارش‌های موبایل، بررسی متادیتا، داده ساختاریافته و برنامه پایش مرحله‌ای.", en: "An ongoing case study of this portfolio, with mobile reports, metadata, structured data and a staged monitoring plan." },
    stages: [
      { title: { fa: "ثبت وضعیت اولیه", en: "Record the baseline" }, text: { fa: "گزارش Greadme در ۱۶ دسامبر امتیاز کل ۸۰، متادیتا ۸۰ و داده ساختاریافته ۷۴ را ثبت کرده است. گزارش را برای جزئیات باز کنید.", en: "The December 16 Greadme report recorded 80 overall, 80 for metadata and 74 for structured data. Open the report for details." }, images: ["portfolio-audit-20261216-clean"] },
      { title: { fa: "مقایسه گزارش جدید", en: "Compare the newer report" }, text: { fa: "گزارش ۲۱ دسامبر Greadme امتیاز کل ۹۲، عملکرد ۹۸، متادیتا ۹۳ و داده ساختاریافته ۸۸ را نشان می‌دهد. تفاوت امتیازها به‌تنهایی علت تغییر را مشخص نمی‌کند.", en: "The December 21 Greadme report shows 92 overall, 98 for performance, 93 for metadata and 88 for structured data. Scores alone do not establish the cause of changes." }, images: ["portfolio-audit-20261221-clean"] },
      { title: { fa: "بررسی موبایل", en: "Review mobile results" }, text: { fa: "گزارش PageSpeed موبایل در ۲۱ دسامبر عملکرد ۹۵، دسترس‌پذیری ۱۰۰ و سئو ۱۰۰ را نشان می‌دهد. نتیجه آزمون‌های آزمایشگاهی ممکن است تغییر کند.", en: "The December 21 mobile PageSpeed report shows performance 95, accessibility 100 and SEO 100. Lab results may vary." }, images: ["portfolio-pagespeed-20261221-clean"] },
      { title: { fa: "گزارش ۲۳ دسامبر", en: "December 23 report" }, text: { fa: "گزارش موبایل Greadme امتیاز کل ۹۲، عملکرد ۹۶، دسترس‌پذیری ۱۰۰، متادیتا ۹۳ و داده ساختاریافته ۸۸ را نشان می‌دهد. زمان شروع پاسخ حدود ۹۳۴ میلی‌ثانیه گزارش شده است.", en: "The mobile Greadme report shows 92 overall, 96 performance, 100 accessibility, 93 metadata and 88 structured data. Time to first byte was reported at about 934 ms." }, images: ["portfolio-audit-20261223-clean"] },
      { title: { fa: "۲۶ دسامبر: وضعیت پیش از اصلاح", en: "December 26: before the fixes" }, text: { fa: "PageSpeed موبایل: عملکرد ۹۴ و دسترس‌پذیری، بهترین شیوه‌ها و سئو ۱۰۰. گریدمی: امتیاز کل ۹۷، امنیت ۹۰، متادیتا ۹۳، عملکرد ۹۵ و داده ساختاریافته ۹۹. در همین زمان لینک کارت‌های خدمات کار نمی‌کرد.", en: "Mobile PageSpeed: performance 94; accessibility, best practices and SEO 100. Greadme: 97 overall, 90 security, 93 meta tags, 95 performance, 99 schema. Service card links were broken at this point." }, images: ["portfolio-pagespeed-20261226-a", "portfolio-audit-20261226-a"] },
      { title: { fa: "رفع لینک‌ها و یک پسرفت", en: "Fixing the links, and a regression" }, text: { fa: "علت خرابی، قانون Trusted Types بدون policy سازگار بود. برداشتن کامل آن لینک‌ها را درست کرد و متادیتا به ۹۸ رسید، اما امنیت به ۷۰ و امتیاز کل گریدمی به ۹۵ افت کرد. PageSpeed در همین اجرا عملکرد ۸۸ را ثبت کرد.", en: "The breakage came from enforcing Trusted Types without a compatible policy. Removing it fixed the links and meta tags reached 98, but security fell to 70 and the Greadme total to 95. PageSpeed recorded 88 for performance in this run." }, images: ["portfolio-pagespeed-20261226-b", "portfolio-audit-20261226-b"] },
      { title: { fa: "بازگرداندن امنیت با policy سخت‌گیرانه", en: "Restoring security with a strict policy" }, text: { fa: "یک policy محدود برای Trusted Types اضافه شد که فقط رشته‌های لازم برای Next.js و JSON-LD را می‌پذیرد. نتیجه: PageSpeed عملکرد ۹۶ و سه امتیاز دیگر ۱۰۰؛ گریدمی ۹۸ کل، امنیت ۹۰، عملکرد ۹۸، متادیتا ۹۸ و داده ساختاریافته ۹۹.", en: "A narrow Trusted Types policy now accepts only the strings Next.js and JSON-LD need. Result: PageSpeed performance 96 with 100 in the other three; Greadme 98 overall, 90 security, 98 performance, 98 meta tags, 99 schema." }, images: ["portfolio-pagespeed-20261226-c", "portfolio-audit-20261226-c"] },
      { title: { fa: "برنامه پایش", en: "Monitoring plan" }, text: { fa: "پس از هر انتشار، صفحه اصلی و صفحات مهم را با شرایط مشابه بررسی کنید. تاریخ، امتیازها و معیارهای LCP، TBT و CLS را ثبت کنید و داده‌های Search Console را جداگانه دنبال کنید.", en: "After each release, test the homepage and key pages under comparable conditions. Record dates, scores, LCP, TBT and CLS, and track Search Console data separately." }, images: [] }
    ],
    evidence: { "portfolio-pagespeed-20261226-a": "PageSpeed · 26 Dec 10:49 · 94", "portfolio-audit-20261226-a": "Greadme · 26 Dec 10:50 · 97", "portfolio-pagespeed-20261226-b": "PageSpeed · 26 Dec 11:46 · 88", "portfolio-audit-20261226-b": "Greadme · 26 Dec 11:46 · 95", "portfolio-pagespeed-20261226-c": "PageSpeed · 26 Dec 12:08 · 96", "portfolio-audit-20261226-c": "Greadme · 26 Dec 12:09 · 98", "portfolio-audit-20261223-clean": "Greadme · 23 Dec · 92", "portfolio-audit-20261216-clean": "Greadme · 16 Dec · 80", "portfolio-audit-20261221-clean": "Greadme · 21 Dec · 92", "portfolio-pagespeed-20261221-clean": "PageSpeed · 21 Dec · 95" }
  },

  "kabab-dagh": {
    name: { fa: "سئوی کباب داغ", en: "Kabab Dagh SEO" },
    url: "https://kababdagh.com",
    intro: { fa: "مطالعه موردی سئوی فنی رستوران کباب داغ، از بررسی امنیت و داده‌های ساختاریافته تا سرعت منو و پایش نتایج.", en: "A technical SEO case study of Kabab Dagh, covering security, structured data, menu performance and monitoring." },
    stages: [
      { title: { fa: "ثبت وضعیت اولیه", en: "Record the baseline" }, text: { fa: "گزارش‌های Greadme در ۵ دسامبر، امتیاز کل ۷۶ و سپس ۹۰ را نشان می‌دهند. امنیت از ۲۰ به ۴۰ رسید. تصاویر را برای دیدن جزئیات باز کنید.", en: "Greadme reports on December 5 show total scores of 76 and 90, with security at 20 and 40. Open the reports to inspect the details." }, images: ["seo-19","seo-18"] },
      { title: { fa: "اصلاح سئوی فنی", en: "Improve technical SEO" }, text: { fa: "تاریخچه مخزن افزودن WebSite و WebPage، سیاست CSP با nonce و اصلاح متادیتا و تصاویر schema را ثبت کرده است. گزارش ۱۴ دسامبر امنیت ۱۰۰ را نشان می‌دهد.", en: "Git records WebSite and WebPage schema, nonce-based CSP, metadata and schema image changes. The December 14 report shows security at 100." }, images: ["seo-9"] },
      { title: { fa: "بهینه‌سازی سرعت و منو", en: "Optimize speed and menu" }, text: { fa: "پیش‌بارگذاری تصویر اصلی منو و اصلاح کنتراست در مخزن ثبت شده است. دو آزمون موبایل منو امتیاز عملکرد ۷۹ و ۹۷ دارند. نتیجه آزمون‌ها متغیر است.", en: "The repository records menu image preloading and contrast fixes. Two mobile menu tests scored 79 and 97 in performance. Lab scores can vary." }, images: ["seo-7","seo-6","seo-5","seo-15","seo-10"] },
      { title: { fa: "پایش و گام بعد", en: "Monitor and plan" }, text: { fa: "پیشنهاد بعدی بررسی Search Console، وضعیت ایندکس، داده واقعی LCP و INP و CLS و هماهنگی اطلاعات محلی رستوران است.", en: "Next steps include Search Console, indexing, real-user LCP, INP and CLS, and consistent local restaurant information." }, images: [] }
    ],
    evidence: {
      "seo-19": "05 Dec · Greadme · 76", "seo-18": "05 Dec · Greadme · 90",
      "seo-9": "14 Dec · Greadme · 99", "seo-7": "15 Dec · /menu · 79",
      "seo-6": "15 Dec · /menu · 97", "seo-5": "15 Dec · Home · 97",
      "seo-15": "06 Dec · Home · 99", "seo-10": "09 Dec · Home · 100"
    }
  },
  "apple-store": {
    name: { fa: "سئوی فروشگاه اپل", en: "Apple Store SEO" },
    url: "https://apple-store-xi-dun.vercel.app",
    intro: { fa: "مطالعه موردی فروشگاه اپل و سامسونگ با تمرکز بر متادیتای صفحات، تصاویر محصول، سرعت و دسترس‌پذیری.", en: "A case study of the Apple and Samsung storefront, focusing on page metadata, product images, speed and accessibility." },
    stages: [
      { title: { fa: "ثبت آزمون اولیه", en: "Record the initial test" }, text: { fa: "آزمون موبایل ۵ دسامبر عملکرد ۸۸ و سئو ۱۰۰ را ثبت کرده است. تصویر گزارش برای بررسی جزئیات قابل بازکردن است.", en: "The December 5 mobile test recorded performance 88 and SEO 100. Open the report to inspect it." }, images: ["seo-20"] },
      { title: { fa: "متادیتا و محتوای صفحات", en: "Improve page metadata" }, text: { fa: "در تاریخچه مخزن محلی، متادیتا، تصاویر WebP و اندازه تصاویر در b55dcf7 و داده ساختاریافته در 54bc743 ثبت شده‌اند. تأیید مالکیت Search Console در c59c059 آمده است.", en: "Local Git history records metadata, WebP and image sizing in b55dcf7, structured data in 54bc743 and Search Console verification in c59c059." }, images: ["seo-14"] },
      { title: { fa: "سرعت و دسترس‌پذیری", en: "Review speed and accessibility" }, text: { fa: "تغییرات ثبت‌شده شامل تعویق بخش‌های پایین صفحه و کاهش حجم جاوااسکریپت و تصاویر است. آزمون ۹ دسامبر عملکرد موبایل ۹۹ و دسترس‌پذیری ۱۰۰ دارد.", en: "Recorded changes include deferring below-the-fold sections and reducing JavaScript and image size. The December 9 mobile test scored 99 for performance and 100 for accessibility." }, images: ["seo-17","seo-11","seo-12","seo-13"] },
      { title: { fa: "پایش فروشگاه", en: "Monitor the storefront" }, text: { fa: "پیشنهاد می‌شود صفحات دسته و محصول، canonical، وضعیت ایندکس و داده Product را بررسی کنید و سرعت موبایل را با داده کاربران بسنجید.", en: "Review category and product pages, canonical URLs, indexing and Product data, and measure mobile performance with real-user data." }, images: [] }
    ],
    evidence: {
      "seo-20": "05 Dec · Mobile · 88", "seo-14": "07 Dec · Greadme · 99",
      "seo-17": "06 Dec · Desktop · 100", "seo-11": "09 Dec · Mobile · 99",
      "seo-12": "09 Dec · Greadme · 100", "seo-13": "09 Dec · Greadme · 100"
    }
  }
} as const;
export type SeoCaseId = keyof typeof seoCases;

