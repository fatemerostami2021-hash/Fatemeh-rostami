export const caseStudies = [
  {
    id: "job-finder", category: "automation", image: "workflow-1",
    fa: { name: "یافتن فرصت‌های فریلنسری", kind: "اتوماسیون · n8n", desc: "گردآوری روزانه فرصت‌ها، حذف موارد تکراری، امتیازدهی تناسب با مهارت‌ها و ارسال خلاصه در تلگرام.", steps: ["دریافت از We Work Remotely، Remotive و RemoteOK", "مقایسه نشانی‌ها با Google Sheets", "امتیازدهی با Gemini و ذخیره موارد مناسب", "ارسال خلاصه روزانه به تلگرام"] },
    en: { name: "Freelance Job Finder", kind: "Automation · n8n", desc: "Collects daily listings, removes duplicates, scores skill fit and sends a Telegram summary.", steps: ["Read We Work Remotely, Remotive and RemoteOK", "Compare URLs against Google Sheets", "Score with Gemini and save suitable jobs", "Send a daily Telegram summary"] },
    code: `const seen = new Set($input.first().json.savedUrls ?? []);
return ($input.first().json.jobs ?? [])
  .filter(job => {
    if (!job.url || seen.has(job.url)) return false;
    seen.add(job.url);
    return true;
  })
  .map(job => ({ json: job }));`
  },
  {
    id: "competitor", category: "automation", image: "workflow-2",
    fa: { name: "تحلیل رقبا و دیده‌شدن کباب داغ", kind: "اتوماسیون سئو · n8n", desc: "پژوهش عبارت‌های جست‌وجو، بررسی صفحات رقبا و آماده‌سازی گزارش برای تصمیم‌گیری سئو.", steps: ["اجرای دستی یا زمان‌بندی هفتگی", "جست‌وجو با Serper و تحلیل با Gemini", "دریافت صفحات منتخب و ساخت گزارش", "ذخیره در Sheets و ارسال خلاصه تلگرام"] },
    en: { name: "Kabab Dagh Competitor & AI Visibility", kind: "SEO automation · n8n", desc: "Researches search queries and competitor pages to prepare an actionable SEO report.", steps: ["Run manually or on a weekly schedule", "Search with Serper and analyze with Gemini", "Fetch selected pages and format the report", "Save to Sheets and summarize in Telegram"] },
    code: `return $input.all().map(({ json: row }) => ({
  json: {
    query: String(row.query ?? ""),
    url: String(row.url ?? ""),
    finding: String(row.finding ?? ""),
    checkedAt: new Date().toISOString()
  }
}));`
  },
  {
    id: "youtube-linkedin", category: "automation", image: "workflow-3",
    fa: { name: "انتشار محتوای یوتیوب در لینکدین", kind: "اتوماسیون محتوا · n8n", desc: "جست‌وجوی ویدیو بر اساس موضوع، تحلیل محتوا، آماده‌سازی تصویر و متن برای لینکدین و ثبت نتیجه.", steps: ["تعریف موضوع‌ها و جست‌وجوی یوتیوب", "تحلیل ویدیو با Gemini و استخراج متن", "ساخت پوستر یا استفاده از تصویر بندانگشتی", "انتشار در لینکدین، اعلان و ثبت در Sheets"] },
    en: { name: "YouTube to LinkedIn Auto-Poster", kind: "Content automation · n8n", desc: "Finds topic videos, analyzes them, prepares a poster and LinkedIn text, then logs the result.", steps: ["Define topics and search YouTube", "Analyze with Gemini and parse content", "Generate a poster or use the thumbnail", "Post to LinkedIn, notify and log to Sheets"] },
    code: `const raw = $input.first().json.content;
const post = typeof raw === "string" ? JSON.parse(raw) : raw;
if (!post || typeof post.text !== "string") {
  throw new Error("Missing post text");
}
return [{ json: { text: post.text.trim(), source: post.source ?? "" } }];`
  },
  {
    id: "tech-news", category: "automation", image: "workflow-4",
    fa: { name: "خبر فناوری برای لینکدین و تلگرام", kind: "اتوماسیون محتوا · n8n", desc: "نمایش جریان آماده‌سازی محتوای فناوری از منابع ویدیویی با تحلیل هوش مصنوعی و اعلان نتیجه.", steps: ["اجرای روزانه و تقسیم موضوع‌ها", "جست‌وجوی ویدیو و تحلیل با Gemini", "آماده‌سازی متن و تصویر", "ارسال به لینکدین و اعلان تلگرام"] },
    en: { name: "Tech News to LinkedIn & Telegram", kind: "Content automation · n8n", desc: "A workflow for preparing technology content from video sources and notifying the result.", steps: ["Run daily and iterate through topics", "Search videos and analyze with Gemini", "Prepare text and imagery", "Publish to LinkedIn and notify via Telegram"] },
    code: `return $input.all().flatMap(({ json: item }) => {
  const title = String(item.title ?? "").trim();
  const url = String(item.url ?? "").trim();
  return title && /^https:\\/\\//.test(url)
    ? [{ json: { title, url, status: "ready_for_review" } }]
    : [];
});`
  },
  {
    id: "kabab-seo", category: "seo", image: "seo-5",
    fa: { name: "مطالعه موردی سئوی کباب داغ", kind: "سئو · رستوران", desc: "بررسی سئوی فنی، داده‌های ساختاریافته، امنیت و سرعت سایت رستوران کباب داغ با شواهد تاریخچه کد و گزارش‌های آزمایشگاهی.", steps: ["تقویت HTML قابل خزش و داده‌های WebSite و WebPage", "تنظیم CSP با nonce و اصلاح سیاست‌های امنیتی", "بهینه‌سازی تصاویر منو و بارگذاری تصویر اصلی", "بررسی متادیتا، کنتراست و گزارش‌های موبایل"] },
    en: { name: "Kabab Dagh SEO case study", kind: "SEO · Restaurant", desc: "Technical SEO, structured data, security and performance work documented through code history and lab reports.", steps: ["Improve crawlable HTML and WebSite / WebPage data", "Configure nonce-based CSP and security policies", "Optimize menu images and prioritize the main image", "Review metadata, contrast and mobile audits"] },
    code: ""
  }
  ,{
    id: "portfolio-seo", category: "seo", image: "portfolio-audit-20261226-c",
    fa: { name: "سئوی سایت فاطمه رستمی", kind: "سئو · نمونه‌کار شخصی", desc: "پایش سئو، متادیتا و عملکرد موبایل سایت شخصی با گزارش‌های مرحله‌ای.", steps: [] },
    en: { name: "Fatemeh Rostami Portfolio SEO", kind: "SEO · Portfolio", desc: "A staged review of portfolio SEO, metadata and mobile performance.", steps: [] },
    code: ""
  }
  ,{
    id: "apple-seo", category: "seo", image: "seo-11",
    fa: { name: "مطالعه موردی سئوی فروشگاه اپل", kind: "سئو · فروشگاه", desc: "بررسی سئوی صفحات محصول، تصاویر، متادیتا و سرعت فروشگاه اپل و سامسونگ.", steps: [] },
    en: { name: "Apple Store SEO case study", kind: "SEO · Storefront", desc: "A review of product page SEO, images, metadata and storefront performance.", steps: [] },
    code: ""
  }
  ,{
    id: "luxora-seo", category: "seo", image: "luxora-audit-20261226-b",
    fa: { name: "سئوی فروشگاه LUXORA", kind: "سئو · فروشگاه", desc: "بهبود سرعت، پایداری چیدمان، امنیت و متادیتای فروشگاه آرایشی LUXORA.", steps: [] },
    en: { name: "LUXORA Store SEO", kind: "SEO · Storefront", desc: "Speed, layout stability, security and metadata work on the LUXORA cosmetics store.", steps: [] },
    code: ""
  }
] as const;

