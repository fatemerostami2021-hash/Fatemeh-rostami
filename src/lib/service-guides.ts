export const serviceGuides = [
  {
    slug: "responsive-website-development",
    cat: "guide",
    min: 3,
    fa: {
      title: "طراحی و توسعه وب‌سایت واکنش‌گرا از کجا شروع می‌شود؟",
      body: ["یک وب‌سایت حرفه‌ای از شناخت هدف و مسیر کاربر آغاز می‌شود. در این راهنما می‌بینیم چگونه محتوا، طراحی و توسعه را برای نمایشگرهای مختلف هماهنگ کنیم."],
      sections: [
        ["هدف را به یک مسیر قابل سنجش تبدیل کنید", "برای یک کلینیک در شیراز، مسیر اصلی می‌تواند یافتن خدمات و ثبت درخواست نوبت باشد. پیش از طراحی، مشخص کنید کاربر برای رسیدن به این هدف به چه اطلاعاتی نیاز دارد و موفقیت را با چه رویدادی می‌سنجید."],
        ["چیدمان را با محتوا آزمایش کنید", "در طراحی واکنش‌گرا، ستون‌ها و تصاویر باید با فضای موجود سازگار شوند. از Grid و Flexbox برای چیدمان منعطف استفاده کنید و نقطه شکست را جایی قرار دهید که محتوا فشرده یا ناخوانا می‌شود. جهت متن فارسی و نمایش صفحه‌کلید را نیز بررسی کنید."],
        ["توسعه و انتشار", "عنوان هر صفحه، ساختار تیترها و متن جایگزین تصاویر را از ابتدا در نظر بگیرید. فرم‌ها را در سمت سرور اعتبارسنجی کنید و صفحه‌های خطا را طراحی کنید. پیش از انتشار، مسیر اصلی را با لمس، صفحه‌کلید و اتصال کند آزمایش کنید."],
        ["پس از انتشار", "رفتار کاربران و خطاهای فرم را پایش کنید. اگر کاربران در مرحله‌ای متوقف می‌شوند، ابتدا علت را با بررسی داده‌ها و گفت‌وگو با کاربران پیدا کنید. تغییر کوچک و قابل اندازه‌گیری معمولاً نقطه شروع مناسبی است."]
      ]
    },
    en: {
      title: "Where does responsive website development begin?",
      body: ["A professional website starts with a clear goal and user journey. This guide connects content, design and development across screen sizes."],
      sections: [
        ["Define a measurable journey", "For a clinic in Shiraz, the main journey might be finding a service and requesting an appointment. Decide what information visitors need and which event will indicate success before designing the pages."],
        ["Let content guide the layout", "Responsive layouts adapt columns and images to available space. Use flexible Grid or Flexbox layouts and introduce breakpoints when content becomes cramped. Check Persian text direction and the on-screen keyboard as well."],
        ["Build and test", "Plan page titles, heading structure and image alternatives early. Validate forms on the server and design useful error messages. Test the main journey with touch, keyboard and a slow connection before launch."],
        ["Improve after launch", "Monitor journeys and form errors. When visitors stop at a step, investigate with data and user feedback. Start with a small change whose effect you can measure."]
      ]
    }
  },
  {
    slug: "custom-web-application-guide",
    cat: "guide",
    min: 3,
    fa: {
      title: "وب‌اپلیکیشن اختصاصی چه زمانی برای کسب‌وکار مناسب است؟",
      body: ["وقتی کار روزانه به ثبت، پیگیری و هماهنگی چند نقش وابسته است، یک وب‌اپلیکیشن می‌تواند جریان کار را منظم کند. تصمیم به ساخت باید از نیاز واقعی آغاز شود."],
      sections: [
        ["مسئله و نقش‌ها را مشخص کنید", "برای مثال، در سامانه مدیریت سفارش، مشتری سفارش می‌دهد، اپراتور وضعیت را تغییر می‌دهد و مدیر گزارش می‌بیند. برای هر نقش مشخص کنید چه داده‌ای را می‌بیند و چه تغییری مجاز است."],
        ["نسخه اولیه را محدود نگه دارید", "یک مسیر کامل از ثبت سفارش تا تأیید آن انتخاب کنید. وضعیت‌ها، خطاها و استثناها را روی کاغذ مشخص کنید. این کار به شما کمک می‌کند پیش از ساخت گزارش‌های پیچیده، ارزش مسیر اصلی را بسنجید."],
        ["داده و API را طراحی کنید", "مدل داده باید رابطه سفارش، کاربر و وضعیت را روشن کند. API قرارداد ارتباط رابط و سرور است. دسترسی را در سرور بررسی کنید و برای عملیات مهم، ثبت رویداد و مدیریت خطا در نظر بگیرید."],
        ["با کاربران واقعی ارزیابی کنید", "زمان انجام کار، تعداد خطاها و درخواست‌های پشتیبانی را مقایسه کنید. اگر فرایند تغییر کرد، مستندات و آزمون‌ها را هم به‌روز کنید تا توسعه بعدی قابل پیگیری باشد."]
      ]
    },
    en: {
      title: "When is a custom web application right for a business?",
      body: ["A web application can organize work involving records, tracking and multiple roles. The decision to build should start with a real operational need."],
      sections: [
        ["Map the problem and roles", "In an order system, a customer submits an order, an operator updates its status and a manager reviews reports. Define what each role can see and change."],
        ["Keep the first release focused", "Choose one complete journey, from submission to approval. Map statuses, errors and exceptions before building complex reporting. This makes the value of the core workflow easier to assess."],
        ["Design data and APIs", "Model the relationships between orders, users and statuses. An API defines the contract between interface and server. Enforce permissions on the server and plan error handling and event records for important actions."],
        ["Evaluate with users", "Compare task completion time, errors and support requests. When the workflow changes, update documentation and tests so later changes remain traceable."]
      ]
    }
  },
  {
    slug: "ai-automation-integration-guide",
    cat: "auto",
    min: 3,
    fa: {
      title: "راهنمای اتوماسیون و اتصال هوش مصنوعی به فرایندهای کسب‌وکار",
      body: ["اتوماسیون برای کارهای تکراری با قواعد روشن مناسب است. ابزارهای هوش مصنوعی می‌توانند در دسته‌بندی یا پیش‌نویس‌کردن کمک کنند، به شرط آنکه خطاها و مسئولیت بازبینی مشخص باشند."],
      sections: [
        ["از یک فرایند کوچک شروع کنید", "فرض کنید درخواست‌های سایت باید در سامانه فروش ثبت شوند. ورودی، مقصد، مسئول پیگیری و شرایط خطا را مشخص کنید. اگر اطلاعات لازم ناقص است، درخواست را برای تکمیل برگردانید."],
        ["اتصال سرویس‌ها", "برای اتصال فرم به سامانه فروش، از API یا ابزار گردش کار استفاده کنید. دسترسی هر اتصال را محدود کنید و از ثبت رمزها در گزارش‌ها بپرهیزید. برای جلوگیری از ثبت تکراری، شناسه درخواست را بررسی کنید."],
        ["نقش هوش مصنوعی را روشن کنید", "مدل می‌تواند متن درخواست را به دسته پیشنهادی تبدیل کند. برای پیام‌های حساس یا دسته‌بندی نامطمئن، بازبینی انسانی قرار دهید. خروجی مدل را پیش از اجرای عملیات بررسی کنید."],
        ["ریسک و کیفیت را پایش کنید", "نمونه‌هایی از پاسخ درست و نادرست را ثبت کنید و نرخ خطا و زمان رسیدگی را بسنجید. مسیر توقف و اجرای دستی را آماده نگه دارید. داده شخصی را فقط در حد نیاز و با مجوز مناسب پردازش کنید."]
      ]
    },
    en: {
      title: "A practical guide to AI, automation and business integrations",
      body: ["Automation suits repetitive work with clear rules. AI can assist with classification or drafting when errors and human review responsibilities are understood."],
      sections: [
        ["Start with one workflow", "Suppose website inquiries need to enter a sales system. Define the input, destination, owner and failure conditions. Return incomplete requests for correction."],
        ["Connect the services", "Use an API or workflow tool to connect the form to the sales system. Limit each connection's permissions and keep secrets out of logs. Check request identifiers to prevent duplicate records."],
        ["Define the AI's role", "A model can suggest a category for each inquiry. Route sensitive or uncertain cases to a person. Validate model output before allowing an operation to run."],
        ["Monitor quality and risk", "Record examples of correct and incorrect results and measure errors and handling time. Keep a manual fallback available. Process personal data only as needed and with appropriate authorization."]
      ]
    }
  },
  {
    slug: "accessible-ui-ux-design",
    cat: "guide",
    min: 3,
    fa: {
      title: "طراحی UI/UX دسترس‌پذیر چگونه تجربه کاربر را بهبود می‌دهد؟",
      body: ["تجربه کاربری به مسیر رسیدن به هدف مربوط است و رابط کاربری ابزار تعامل با آن مسیر است. طراحی خوب هر دو را با آزمون و بازخورد بهبود می‌دهد."],
      sections: [
        ["مسیر کاربر را ترسیم کنید", "برای فرم تماس، از لحظه یافتن راه ارتباطی تا دریافت تأیید را بررسی کنید. با چند کاربر درباره ابهام‌ها گفت‌وگو کنید و پیش از طراحی نهایی، یک نمونه ساده را آزمایش کنید."],
        ["فرم‌های روشن بسازید", "هر ورودی باید برچسب قابل فهم داشته باشد. راهنمای تکمیل و پیام خطا را نزدیک همان فیلد نمایش دهید. کاربر باید با صفحه‌کلید، لمس و فناوری‌های کمکی بتواند فرم را تکمیل کند."],
        ["خوانایی را بررسی کنید", "کنتراست متن، اندازه نوشته و وضعیت فوکوس را در تم روشن و تیره بررسی کنید. فقط با رنگ وضعیت را نشان ندهید. برای فارسی، ترتیب خواندن و ترکیب متن راست‌به‌چپ با اعداد و واژه‌های لاتین را آزمایش کنید."],
        ["نتیجه را بسنجید", "از کاربر بخواهید یک وظیفه مشخص انجام دهد و محل مکث یا خطا را یادداشت کنید. مشاهده را با داده‌های رفتاری ترکیب کنید و پس از اصلاح، همان مسیر را دوباره بیازمایید."]
      ]
    },
    en: {
      title: "How accessible UI/UX design improves the user journey",
      body: ["User experience concerns the path to a goal, while the interface provides the controls along that path. Testing and feedback improve both."],
      sections: [
        ["Map the journey", "For a contact form, examine the path from finding contact options to receiving confirmation. Talk to users about confusing steps and test a simple prototype before final design."],
        ["Build clear forms", "Give each input a meaningful label. Place instructions and error messages near the relevant field. Make the form usable with keyboard, touch and assistive technologies."],
        ["Check readability", "Review text contrast, size and visible focus in both light and dark themes. Avoid using color alone to convey status. For Persian, test reading order and mixed right-to-left and Latin text."],
        ["Measure the outcome", "Ask a user to complete a specific task and note hesitation or errors. Combine observations with behavioral data, then test the revised journey again."]
      ]
    }
  },
  {
    slug: "technical-seo-and-geo-guide",
    cat: "seo",
    min: 3,
    fa: {
      title: "سئوی فنی و GEO برای دیده‌شدن در جست‌وجو",
      body: ["سئو به کشف و درک محتوا توسط موتور جست‌وجو کمک می‌کند. برای حضور در تجربه‌های جست‌وجوی مبتنی بر هوش مصنوعی نیز محتوای مفید و پایه فنی سالم اهمیت دارند."],
      sections: [
        ["قابلیت خزش و نمایه‌سازی", "بررسی کنید صفحه‌های مهم پاسخ موفق می‌دهند و از طریق پیوندهای داخلی قابل یافتن هستند. تنظیمات robots و دستورهای نمایه‌سازی را مرور کنید. نقشه سایت به کشف نشانی‌ها کمک می‌کند و تضمین نمایه‌سازی نیست."],
        ["پاسخ به نیاز واقعی مخاطب", "برای هر خدمت، پرسش‌های واقعی مشتریان را جمع‌آوری کنید. مثلاً صفحه طراحی سایت در شیراز می‌تواند مراحل کار و عوامل مؤثر بر هزینه را توضیح دهد. عنوان و توضیح باید با محتوای واقعی صفحه هماهنگ باشند."],
        ["GEO و محتوای قابل اتکا", "در راهنمای گوگل، اصول پایه سئو برای ویژگی‌های هوش مصنوعی جست‌وجو همچنان کاربرد دارند. اطلاعات دقیق، مثال‌های روشن و منابع قابل بررسی ارائه کنید. هیچ نشانه‌گذاری ویژه‌ای حضور در پاسخ‌های هوش مصنوعی را تضمین نمی‌کند."],
        ["اندازه‌گیری و اصلاح", "در Search Console وضعیت نمایه‌سازی، نمایش و کلیک را بررسی کنید. تغییرات را با بازه‌های زمانی قابل مقایسه بسنجید و علت افت را با بررسی صفحه و پرس‌وجوها دنبال کنید. رتبه نخست قابل تضمین نیست."]
      ]
    },
    en: {
      title: "Technical SEO and GEO for search visibility",
      body: ["SEO helps search engines discover and understand content. Helpful content and sound technical foundations also matter for AI-powered search experiences."],
      sections: [
        ["Check crawling and indexing", "Confirm important pages return successful responses and can be found through internal links. Review robots and indexing directives. A sitemap helps discovery and does not guarantee indexing."],
        ["Answer real audience questions", "Collect questions customers actually ask about each service. A Shiraz web design page might explain the process and cost factors. Keep titles and descriptions aligned with the page content."],
        ["GEO and reliable content", "Google's guidance says foundational SEO practices remain relevant to its AI search features. Provide accurate information, clear examples and verifiable sources. Special markup cannot guarantee inclusion in AI answers."],
        ["Measure and improve", "Review indexing, impressions and clicks in Search Console. Compare meaningful time periods and investigate changes through pages and queries. A first-place ranking cannot be guaranteed."]
      ]
    }
  },
  {
    slug: "website-security-checklist",
    cat: "guide",
    min: 3,
    fa: {
      title: "چک‌لیست امنیت سایت برای صاحبان کسب‌وکار",
      body: ["امنیت وب یک فرایند مداوم است. با شناخت داده‌های حساس، کنترل دسترسی و برنامه بازیابی می‌توان ریسک‌های رایج را بهتر مدیریت کرد."],
      sections: [
        ["داده‌ها و دسترسی‌ها را بشناسید", "مشخص کنید فرم‌ها، حساب‌ها و پنل مدیریت چه داده‌ای نگه می‌دارند. دسترسی را بر اساس نقش محدود کنید و مجوز هر درخواست را در سرور بررسی کنید. برای حساب‌های مدیریتی احراز هویت چندمرحله‌ای را در نظر بگیرید."],
        ["ورودی‌ها را بررسی کنید", "داده‌های فرم و API را در سمت سرور از نظر قالب و قواعد کسب‌وکار اعتبارسنجی کنید. برای پرس‌وجوهای پایگاه داده از پارامترها استفاده کنید و خروجی را متناسب با محل نمایش کدگذاری کنید."],
        ["به‌روزرسانی و بازیابی", "وابستگی‌ها و سامانه مدیریت محتوا را با برنامه مشخص به‌روز کنید. از داده‌های ضروری نسخه پشتیبان بگیرید و بازیابی را آزمایش کنید. کلیدها و رمزها را در مخزن عمومی قرار ندهید."],
        ["رخدادها را پیگیری کنید", "خطاهای ورود و تغییرات مهم را بدون ثبت رمز یا داده حساس پایش کنید. مسئول رسیدگی و روش بازگردانی سرویس را از پیش مشخص کنید. بازبینی دوره‌ای را بخشی از نگهداری سایت قرار دهید."]
      ]
    },
    en: {
      title: "A website security checklist for business owners",
      body: ["Web security is ongoing work. Understanding sensitive data, controlling access and planning recovery help manage common risks."],
      sections: [
        ["Identify data and access", "Map the data held by forms, accounts and admin panels. Limit access by role and check authorization on the server for each request. Consider multi-factor authentication for administrator accounts."],
        ["Validate inputs", "Check form and API data on the server for format and business rules. Use parameterized database queries and encode output for its display context."],
        ["Update and prepare recovery", "Schedule updates for dependencies and content management systems. Back up essential data and test restoration. Keep keys and passwords out of public repositories."],
        ["Monitor incidents", "Monitor login failures and important changes without logging passwords or sensitive data. Define who responds and how service is restored. Make periodic review part of maintenance."]
      ]
    }
  },
  {
    slug: "website-performance-core-web-vitals",
    cat: "guide",
    min: 3,
    fa: {
      title: "بهینه‌سازی سرعت سایت با Core Web Vitals",
      body: ["سرعت سایت را با تجربه واقعی کاربر بسنجید. سه شاخص اصلی Core Web Vitals بارگذاری محتوای اصلی، پاسخ به تعامل و ثبات چیدمان را بررسی می‌کنند."],
      sections: [
        ["شاخص‌ها را بشناسید", "LCP زمان نمایش بزرگ‌ترین محتوای قابل مشاهده را می‌سنجد. INP پاسخ‌گویی به تعامل را ارزیابی می‌کند و CLS میزان جابه‌جایی ناخواسته چیدمان را نشان می‌دهد. داده میدانی را در کنار آزمون آزمایشگاهی بررسی کنید."],
        ["تصاویر و منابع را بهینه کنید", "تصاویر را در اندازه مناسب نمایشگر ارائه کنید و برای آن‌ها ابعاد مشخص بگذارید. تصاویر پایین صفحه را در صورت مناسب بودن با بارگذاری تنبل نمایش دهید. تصویر اصلی بالای صفحه را زودتر در دسترس مرورگر قرار دهید."],
        ["تعامل را سبک نگه دارید", "کد جاوااسکریپت غیرضروری را کاهش دهید و کارهای طولانی روی رشته اصلی را بررسی کنید. قابلیت‌های سنگین را در زمان نیاز بارگیری کنید. روی موبایل واقعی، منو و فرم را پس از هر تغییر امتحان کنید."],
        ["قبل و بعد را مقایسه کنید", "با ابزارهای سنجش عملکرد، صفحه‌های مهم را در شرایط مشابه آزمایش کنید. هدف‌های پیشنهادی گوگل برای تجربه خوب LCP حداکثر ۲٫۵ ثانیه، INP حداکثر ۲۰۰ میلی‌ثانیه و CLS حداکثر ۰٫۱ در صدک ۷۵ بازدیدهاست. نتیجه را به تفکیک موبایل و دسکتاپ پایش کنید."]
      ]
    },
    en: {
      title: "Website performance optimization with Core Web Vitals",
      body: ["Measure speed through real user experience. The three Core Web Vitals cover main content loading, responsiveness and visual stability."],
      sections: [
        ["Understand the metrics", "LCP measures when the largest visible content renders. INP assesses responsiveness to interaction and CLS measures unexpected layout shifts. Review field data alongside lab tests."],
        ["Optimize images and resources", "Serve images sized for the display and reserve their dimensions. Lazy-load below-the-fold images where appropriate. Make the main above-the-fold image discoverable early."],
        ["Keep interactions responsive", "Reduce unnecessary JavaScript and investigate long tasks on the main thread. Load heavy features when needed. Test menus and forms on a real phone after changes."],
        ["Compare before and after", "Test important pages under comparable conditions. Google's good-experience targets are LCP at most 2.5 seconds, INP at most 200 milliseconds and CLS at most 0.1 at the 75th percentile of visits. Monitor mobile and desktop separately."]
      ]
    }
  },
  {
    slug: "ecommerce-store-development",
    cat: "guide",
    min: 4,
    fa: {
      title: "برای راه‌اندازی فروشگاه اینترنتی چه چیزهایی لازم است؟",
      body: ["فروشگاه اینترنتی باید مسیر دیدن محصول تا ثبت سفارش را روشن کند. پیش از انتخاب فناوری، شیوه فروش، ارسال و پشتیبانی را مشخص کنید."],
      sections: [
        ["کاتالوگ و دسته‌بندی", "برای هر محصول نام، تصویر، قیمت، موجودی و ویژگی‌های لازم را ثبت کنید. دسته‌بندی‌ها را با زبان مشتری بنویسید و از صفحه دسته به محصول لینک بدهید."],
        ["سبد خرید و پرداخت", "هزینه ارسال و مبلغ نهایی را پیش از پرداخت نشان دهید. تأیید پرداخت را در سمت سرور بررسی کنید و برای پرداخت ناموفق مسیر بازگشت روشن بسازید."],
        ["مدیریت سفارش", "وضعیت‌های سفارش، تغییر موجودی و نقش اپراتور را تعریف کنید. دسترسی پنل را محدود کنید و از اطلاعات مهم نسخه پشتیبان بگیرید."],
        ["آزمون و دیده‌شدن", "خرید را با موبایل و اتصال کند آزمایش کنید. برای صفحات محصول عنوان و نشانی پایدار بسازید و پیوندهای دسته‌ها را بررسی کنید."]
      ]
    },
    en: {
      title: "What does it take to launch an online store?",
      body: ["An online store needs a clear path from product discovery to order placement. Define sales, shipping and support workflows before choosing technology."],
      sections: [
        ["Catalog and categories", "Record product names, images, prices, stock and useful attributes. Use customer-friendly category names and link categories to products."],
        ["Cart and payment", "Show shipping costs and the final total before payment. Verify payment confirmation on the server and provide a clear recovery path for failed payments."],
        ["Order management", "Define order states, inventory changes and operator roles. Restrict dashboard access and back up important data."],
        ["Testing and discoverability", "Test checkout on mobile and slow connections. Give product pages stable URLs and titles, and check links from category pages."]
      ]
    }
  }
];
