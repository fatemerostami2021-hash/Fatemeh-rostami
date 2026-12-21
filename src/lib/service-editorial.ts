type Editorial = Record<"fa" | "en", {
  title: string;
  description: string;
  sections: [string, string][];
}>;

export const serviceEditorial: Record<string, Editorial> = {
  "web-development": {
    fa: { title: "طراحی سایت اختصاصی در شیراز", description: "طراحی و توسعه سایت شرکتی و خدماتی متناسب با مخاطب، محتوا و فرایندهای کسب‌وکار در شیراز.", sections: [
      ["از شناخت کسب‌وکار شروع می‌کنیم", "هدف سایت، مخاطبان و مسیر تماس یا خرید را مشخص می‌کنیم. فهرست صفحات و محتوای لازم پیش از طراحی آماده می‌شود."],
      ["طراحی و توسعه", "طرح صفحات برای موبایل و دسکتاپ بررسی می‌شود. سپس رابط و امکانات موردنیاز توسعه پیدا می‌کنند و فرم‌ها و مسیرهای اصلی آزمایش می‌شوند."],
      ["تحویل و بهبود", "در زمان تحویل، روش به‌روزرسانی محتوا و معیارهای بررسی عملکرد روشن می‌شود. هزینه و زمان به امکانات و آمادگی محتوا بستگی دارد."]
    ] },
    en: { title: "Custom Web Design in Shiraz", description: "Custom business and service websites in Shiraz, planned around your audience, content and workflow.", sections: [
      ["Understand the business", "Define the site goals, audience and contact or purchase journey. Agree on pages and content before design."],
      ["Design and development", "Review layouts on mobile and desktop, build the required features and test key journeys."],
      ["Handover and improvement", "Document content updates and agree on performance measures. Scope and timing depend on features and content readiness."]
    ] }
  },
  "ecommerce-development": {
    fa: { title: "طراحی فروشگاه اینترنتی", description: "ساخت فروشگاه اینترنتی با صفحه محصول، سبد خرید و مسیر سفارش متناسب با فرایند فروش.", sections: [
      ["ساختار فروشگاه", "دسته‌بندی، مشخصات محصول و روش‌های ارسال را پیش از طراحی مشخص می‌کنیم تا پیدا کردن کالا ساده باشد."],
      ["مسیر سفارش", "سبد خرید و مراحل ثبت سفارش با توجه به روش پرداخت و شیوه پردازش سفارش طراحی و آزمایش می‌شوند."],
      ["آماده‌سازی محتوا", "عکس، قیمت و توضیحات هر کالا برای انتشار آماده می‌شوند و روش ویرایش محصولات به مدیر آموزش داده می‌شود."]
    ] },
    en: { title: "E-commerce Website Development", description: "Online stores with product pages, shopping carts and ordering flows tailored to the business.", sections: [
      ["Store structure", "Plan categories, product details and delivery options so shoppers can find items."],
      ["Ordering journey", "Design and test the cart and checkout around payment and order fulfillment."],
      ["Product content", "Prepare product photos, prices and descriptions and document how to update them."]
    ] }
  },
  "app-development": {
    fa: { title: "توسعه وب‌اپلیکیشن اختصاصی", description: "طراحی وب‌اپلیکیشن و داشبورد اختصاصی برای مدیریت فرایندها و اطلاعات کسب‌وکار.", sections: [
      ["شناخت نقش‌ها", "کارهای کاربران، نقش‌ها و اطلاعات موردنیاز را مشخص می‌کنیم و مسیرهای اصلی را ترسیم می‌کنیم."],
      ["طراحی داشبورد", "فرم‌ها و گزارش‌ها بر اساس کارهای روزمره کاربران طراحی و با نمونه اولیه بررسی می‌شوند."],
      ["پیاده‌سازی مرحله‌ای", "امکانات در چند مرحله توسعه و با داده آزمایشی ارزیابی می‌شوند تا بازخورد زودتر وارد کار شود."]
    ] },
    en: { title: "Custom Web Application Development", description: "Custom web applications and dashboards for managing business workflows and data.", sections: [
      ["Map user roles", "Identify tasks, roles and data needs, then outline the main user journeys."],
      ["Design the dashboard", "Prototype forms and reports around everyday tasks."],
      ["Build in stages", "Develop features incrementally and review them with test data and feedback."]
    ] }
  },
  "ai-automation": {
    fa: { title: "اتوماسیون کسب‌وکار با n8n و هوش مصنوعی", description: "طراحی گردش کار n8n، اتصال سرویس‌ها و ساخت ربات تلگرام برای کاهش کارهای تکراری.", sections: [
      ["انتخاب فرایند", "یک کار تکراری با ورودی و خروجی مشخص انتخاب می‌کنیم؛ مانند ثبت درخواست و ارسال خلاصه آن."],
      ["اتصال ابزارها", "گردش کار می‌تواند داده را از فرم دریافت کند، آن را مرتب کند و نتیجه را در ابزار مقصد ثبت کند."],
      ["آزمون و نظارت", "نمونه‌های موفق و ناموفق را آزمایش می‌کنیم و برای بررسی خطا و تصمیم‌های انسانی مسیر مشخص می‌گذاریم."]
    ] },
    en: { title: "Business Automation with n8n and AI", description: "n8n workflows, service integrations and Telegram bots designed to reduce repetitive work.", sections: [
      ["Choose a process", "Start with a repetitive task with clear inputs and outputs, such as recording a request and sending a summary."],
      ["Connect tools", "A workflow can receive form data, organize it and record the result in a destination tool."],
      ["Test and monitor", "Test successful and failed examples and define how errors and human decisions are handled."]
    ] }
  },
  "seo": {
    fa: { title: "سئو و بهینه‌سازی سایت", description: "برنامه‌ریزی محتوای سئو، بررسی دیده‌شدن صفحات و بهبود ساختار سایت بر اساس داده‌های جست‌وجو.", sections: [
      ["شناخت جست‌وجوی مخاطب", "عبارت‌های مرتبط با خدمات را بر اساس قصد جست‌وجو گروه‌بندی می‌کنیم و برای هر صفحه موضوع مشخصی در نظر می‌گیریم."],
      ["بهبود محتوا و صفحات", "عنوان‌ها، توضیحات، پیوندهای داخلی و محتوای صفحات را با نیاز مخاطب هماهنگ می‌کنیم."],
      ["اندازه‌گیری نتیجه", "با گزارش‌های Search Console، نمایش و کلیک هر صفحه را در بازه‌های قابل مقایسه دنبال می‌کنیم."]
    ] },
    en: { title: "SEO and Website Optimization", description: "Content planning, search visibility measurement and page improvements informed by search data.", sections: [
      ["Understand search intent", "Group relevant queries by intent and assign a clear topic to each page."],
      ["Improve pages", "Align titles, descriptions, internal links and content with audience needs."],
      ["Measure results", "Track impressions and clicks by page in comparable Search Console date ranges."]
    ] }
  }
};
