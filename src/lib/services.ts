export const services = [
 {
  "slug": "web-development",
  "fa": {
   "name": "توسعه وب‌سایت",
   "text": "طراحی و ساخت وب‌سایت شرکتی و فروشگاهی سریع و واکنش‌گرا با React و Next.js."
  },
  "en": {
   "name": "Web Development",
   "text": "Fast, responsive business and e-commerce websites built with React and Next.js."
  }
 },
 {
  "slug": "app-development",
  "fa": {
   "name": "توسعه اپلیکیشن",
   "text": "وب‌اپلیکیشن‌ها و داشبوردهای اختصاصی متناسب با فرایند کسب‌وکار شما."
  },
  "en": {
   "name": "App Development",
   "text": "Custom web applications and dashboards shaped around your workflow."
  }
 },
 {
  "slug": "ai-automation",
  "fa": {
   "name": "هوش مصنوعی، اتوماسیون و یکپارچه‌سازی",
   "text": "چت‌بات، اتوماسیون با n8n و اتصال سرویس‌ها و API برای حذف کارهای تکراری."
  },
  "en": {
   "name": "AI, Automation & Integration",
   "text": "Chatbots, n8n automation and API integrations that remove repetitive work."
  }
 },
 {
  "slug": "ux-ui-design",
  "fa": {
   "name": "طراحی UX/UI",
   "text": "ساختار محتوا، مسیر کاربر و رابط کاربری روشن و دسترس‌پذیر."
  },
  "en": {
   "name": "UX/UI Design",
   "text": "Content structure, user journeys and clear, accessible interfaces."
  }
 },
 {
  "slug": "seo",
  "fa": {
   "name": "سئو (SEO و GEO)",
   "text": "سئوی فنی، داده ساختاریافته و آماده‌سازی محتوا برای گوگل و موتورهای پاسخ هوش مصنوعی."
  },
  "en": {
   "name": "SEO & GEO",
   "text": "Technical SEO, structured data and content ready for Google and AI answer engines."
  }
 },
 {
  "slug": "web-security",
  "fa": {
   "name": "امنیت سایت",
   "text": "هدرهای امنیتی، اعتبارسنجی ورودی‌ها، به‌روزرسانی وابستگی‌ها و پشتیبان‌گیری."
  },
  "en": {
   "name": "Website Security",
   "text": "Security headers, input validation, dependency updates and backups."
  }
 },
 {
  "slug": "performance",
  "fa": {
   "name": "بهینه‌سازی سایت",
   "text": "بهبود سرعت، Core Web Vitals، تصاویر و تجربه موبایل."
  },
  "en": {
   "name": "Website Optimization",
   "text": "Speed, Core Web Vitals, images and mobile experience improvements."
  }
 },
 {
  "slug": "ecommerce-development",
  "fa": {
   "name": "توسعه فروشگاه اینترنتی",
   "text": "طراحی فروشگاه با کاتالوگ محصول، سبد خرید، مدیریت سفارش و اتصال امن درگاه پرداخت."
  },
  "en": {
   "name": "E-commerce Development",
   "text": "Online stores with product catalogs, shopping carts, order management and secure payment integration."
  }
 }
] as const;
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://fatemeh-rostami.vercel.app";
export const PHONE = "+989177892994";
export const PHONE_LABEL = "+98 917 789 2994";
export const serviceCats: Record<string, "build" | "design" | "growth"> = { "web-development": "build", "app-development": "build", "ai-automation": "build", "ux-ui-design": "design", seo: "growth", performance: "growth", "web-security": "growth", "ecommerce-development": "build" };
export const svcCatLabels = (fa: boolean): Record<"all" | "build" | "design" | "growth", string> => ({ all: fa ? "همه" : "All", build: fa ? "ساخت" : "Build", design: fa ? "طراحی" : "Design", growth: fa ? "رشد و امنیت" : "Growth & security" });
