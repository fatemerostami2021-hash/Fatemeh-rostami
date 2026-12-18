export type Answer = { text: string; href?: string; next?: string[]; handoff?: boolean };
export const entries: Record<string, { q: [string, string]; k: string; a: [string, string]; next: string[] }> = {
"who": {
"q": [
"شما کی هستید؟",
"Who are you?"
],
"k": "کی هستی,معرفی,درباره,who are you,about you,introduce",
"a": [
"من فاطمه رستمی هستم؛ توسعه‌دهنده فول‌استک و فریلنسر در شیراز. وب‌سایت، وب‌اپلیکیشن، اتوماسیون و سئو می‌سازم.",
"I'm Fatemeh Rostami, a full-stack developer and freelancer in Shiraz. I build websites, web apps, automation and SEO."
],
"next": [
"services",
"portfolio",
"price"
]
},
"location": {
"q": [
"کجا هستید؟",
"Where are you based?"
],
"k": "کجا,شیراز,آدرس,شهر,where,location,based,address",
"a": [
"در شیراز هستم و پروژه‌ها را از راه دور و آنلاین انجام می‌دهم؛ برای مشتریان شهرهای دیگر و خارج از ایران هم مشکلی نیست.",
"I'm in Shiraz and work remotely, so clients in other cities or countries are fine."
],
"next": [
"contact",
"time"
]
},
"remote": {
"q": [
"دورکاری انجام می‌دهید؟",
"Do you work remotely?"
],
"k": "دورکار,آنلاین,از راه دور,remote,online,خارج از ایران,abroad",
"a": [
"بله، همه مراحل از جلسه اول تا تحویل آنلاین انجام می‌شود.",
"Yes, everything from the first call to delivery happens online."
],
"next": [
"contact",
"process"
]
},
"contact": {
"q": [
"چطور تماس بگیرم؟",
"How can I contact you?"
],
"k": "تماس,ارتباط,شماره,تلفن,تماس بگیرم,contact,phone,call,reach,number",
"a": [
"از دکمه واتساپ یا تماس بالای سایت استفاده کنید، یا صفحه تماس را پر کنید. شماره تماس: ‎+98 917 789 2994.",
"Use the WhatsApp or call button at the top, or fill in the contact page. Phone: +98 917 789 2994."
],
"next": [
"price",
"start"
]
},
"price": {
"q": [
"هزینه‌ها چقدر است؟",
"How much does it cost?"
],
"k": "قیمت,هزینه,تعرفه,چند,چقدر میشه,price,cost,how much,rate,budget,بودجه",
"a": [
"قیمت به نوع پروژه، تعداد صفحه‌ها، امکانات (فروشگاه، پنل، چندزبانه) و زمان‌بندی بستگی دارد و عدد ثابتی ندارم. برای برآورد دقیق، پروژه‌تان را در واتساپ توضیح دهید. تعرفه پلن‌ها در صفحه «تعرفه‌ها» است.",
"Pricing depends on project type, pages, features (store, admin, multilingual) and timeline; there's no fixed number. Describe your project on WhatsApp for an estimate. Plans are on the Pricing page."
],
"next": [
"time",
"payment",
"start"
]
},
"time": {
"q": [
"چقدر طول می‌کشد؟",
"How long does it take?"
],
"k": "زمان,مدت,چقدر طول,کی تحویل,تحویل,time,how long,deadline,duration,timeline",
"a": [
"مدت کار به حجم پروژه و سرعت ارسال محتوا و بازخورد شما بستگی دارد. بعد از دیدن جزئیات، بازه واقعی را اعلام می‌کنم.",
"Duration depends on scope and how quickly content and feedback arrive. I give a real range after seeing the details."
],
"next": [
"process",
"price"
]
},
"payment": {
"q": [
"پرداخت چگونه است؟",
"How does payment work?"
],
"k": "پرداخت,پیش پرداخت,قسط,فاکتور,payment,deposit,invoice,installment",
"a": [
"شرایط پرداخت و مراحل آن پس از مشخص شدن حجم کار در مشاوره توافق می‌شود.",
"Payment terms are agreed during the consultation once the scope is clear."
],
"next": [
"contact",
"contract"
]
},
"contract": {
"q": [
"قرارداد دارید؟",
"Do you sign a contract?"
],
"k": "قرارداد,ضمانت,تعهد,contract,guarantee,agreement,nda",
"a": [
"جزئیات قرارداد، تعهدات و ضمانت را مستقیم در مشاوره بررسی می‌کنیم.",
"Contract details, commitments and guarantees are discussed directly in the consultation."
],
"next": [
"contact",
"support"
]
},
"portfolio": {
"q": [
"نمونه‌کارها را ببینم",
"Show me your work"
],
"k": "نمونه کار,نمونه,پروژه ها,سابقه,portfolio,work,examples,projects,samples",
"a": [
"نمونه‌کارها را در صفحه «پروژه‌ها» می‌بینید: فروشگاه، رستوران، کلینیک، شرکت ساختمانی و بیشتر.",
"See the Projects page: stores, restaurants, clinics, a construction company and more."
],
"next": [
"shop",
"clinic",
"restaurant"
]
},
"shop": {
"q": [
"فروشگاه اینترنتی می‌سازید؟",
"Do you build online stores?"
],
"k": "فروشگاه,اینترنتی,فروش آنلاین,سبد خرید,shop,store,ecommerce,e-commerce,cart,woocommerce",
"a": [
"بله؛ فروشگاه‌هایی مثل کیمیا مارت، لوکسورا و فروشگاه اپل را ساخته‌ام، با دسته‌بندی، جست‌وجو و سبد خرید.",
"Yes. I built stores like Kimia Mart, LUXORA and the Apple store with categories, search and cart."
],
"next": [
"payment",
"portfolio"
]
},
"clinic": {
"q": [
"برای کلینیک و پزشک هم کار می‌کنید؟",
"Do you build clinic sites?"
],
"k": "کلینیک,پزشک,دکتر,دندانپزشک,قلب,clinic,doctor,dental,medical,cardiology",
"a": [
"بله؛ سایت کلینیک دندان و متخصص قلب را با رزرو نوبت و ظاهر مدرن ساخته‌ام.",
"Yes. I built dental and cardiology clinic sites with booking and a modern look."
],
"next": [
"portfolio",
"price"
]
},
"restaurant": {
"q": [
"سایت رستوران می‌سازید؟",
"Do you build restaurant sites?"
],
"k": "رستوران,کافه,غذا,منو,سفارش غذا,restaurant,cafe,food,menu",
"a": [
"بله؛ سایت سفارش آنلاین «کباب داغ نان داغ» را به سه زبان، با منو و سبد خرید ساخته‌ام.",
"Yes. I built Kabab Dagh Nan Dagh's ordering site in three languages with a menu and cart."
],
"next": [
"portfolio",
"multilingual"
]
},
"corporate": {
"q": [
"سایت شرکتی می‌سازید؟",
"Do you build company sites?"
],
"k": "شرکتی,شرکت,سازمانی,وکیل,ساختمانی,corporate,company,business,lawyer,construction,law firm",
"a": [
"بله؛ سایت شرکت ساختمانی و وکالت را ساخته‌ام، با نمایش پروژه‌ها و چندزبانه.",
"Yes. I built construction and law-firm sites with project showcases and multiple languages."
],
"next": [
"portfolio",
"seo"
]
},
"luxury": {
"q": [
"سایت لوکس و خودرو یا جواهر؟",
"Luxury, car or jewelry sites?"
],
"k": "جواهر,خودرو,ماشین,لوکس,ساعت,jewelry,car,luxury,watch",
"a": [
"بله؛ نمونه‌هایی مثل GIA Jewelry، Motors USA و ساعت VÉRION با ظاهر لوکس و جلوه‌های سه‌بعدی دارم.",
"Yes. Examples include GIA Jewelry, Motors USA and the VÉRION watch store with luxury looks and 3D effects."
],
"next": [
"portfolio",
"3d"
]
},
"3d": {
"q": [
"انیمیشن و سه‌بعدی دارید؟",
"Do you do 3D and animation?"
],
"k": "سه بعدی,انیمیشن,3d,three,gsap,animation,webgl,جلوه",
"a": [
"بله؛ با Three.js و GSAP انیمیشن‌های سه‌بعدی و اسکرول می‌سازم، با رعایت سرعت و کاهش حرکت برای کاربرانی که نمی‌خواهند.",
"Yes. I use Three.js and GSAP for 3D and scroll animation, mindful of speed and reduced-motion users."
],
"next": [
"speed",
"portfolio"
]
},
"multilingual": {
"q": [
"سایت چندزبانه؟",
"Multilingual sites?"
],
"k": "چند زبانه,چندزبانه,دو زبانه,عربی,انگلیسی,ترکی,راست چین,multilingual,bilingual,arabic,english,turkish,rtl",
"a": [
"بله؛ سایت‌های فارسی، انگلیسی، عربی و ترکی با چیدمان راست‌به‌چپ و سئوی هر زبان ساخته‌ام.",
"Yes. I've built Persian, English, Arabic and Turkish sites with proper RTL and per-language SEO."
],
"next": [
"seo",
"price"
]
},
"mobile": {
"q": [
"موبایل‌فرندلی است؟",
"Is it mobile-friendly?"
],
"k": "موبایل,تبلت,ریسپانسیو,واکنش گرا,mobile,responsive,tablet,phone",
"a": [
"بله؛ همه سایت‌ها روی موبایل، تبلت و دسکتاپ طراحی و تست می‌شوند.",
"Yes. Every site is designed and tested for mobile, tablet and desktop."
],
"next": [
"speed",
"portfolio"
]
},
"google": {
"q": [
"می‌شود صفحه اول گوگل شد؟",
"Can I reach Google's first page?"
],
"k": "صفحه اول گوگل,رتبه,اول گوگل,google,first page,ranking,rank,top",
"a": [
"سئو را درست پیاده می‌کنم، اما کسی نمی‌تواند رتبه اول را تضمین کند؛ رتبه به رقابت، محتوا و زمان بستگی دارد.",
"I implement SEO properly, but nobody can guarantee a first-page rank; it depends on competition, content and time."
],
"next": [
"seo",
"content"
]
},
"content": {
"q": [
"محتوا را چه کسی می‌نویسد؟",
"Who writes the content?"
],
"k": "محتوا,متن,مقاله,عکس,content,copy,text,articles,images",
"a": [
"معمولاً محتوای اصلی را کارفرما می‌دهد و من ساختار و بهینه‌سازی را انجام می‌دهم. نوشتن محتوا را در مشاوره هماهنگ می‌کنیم.",
"Usually the client supplies core content and I handle structure and optimization. We can agree on content help in the consultation."
],
"next": [
"seo",
"start"
]
},
"hosting": {
"q": [
"هاست و دامنه؟",
"Hosting and domain?"
],
"k": "هاست,دامنه,سرور,ورسل,vercel,hosting,domain,server,deploy",
"a": [
"پروژه‌ها را روی Vercel و سرویس‌های مشابه منتشر می‌کنم. برای دامنه، دامنه اختصاصی (.ir یا .com) را پیشنهاد می‌دهم.",
"I deploy on Vercel and similar services. I recommend a custom domain (.ir or .com)."
],
"next": [
"price",
"start"
]
},
"wordpress": {
"q": [
"وردپرس هم کار می‌کنید؟",
"Do you work with WordPress?"
],
"k": "وردپرس,المنتور,ووکامرس,wordpress,elementor,woo",
"a": [
"بله، با وردپرس، المنتور و ووکامرس هم کار کرده‌ام. بسته به نیاز، کد اختصاصی یا وردپرس پیشنهاد می‌شود.",
"Yes, I've worked with WordPress, Elementor and WooCommerce; I recommend custom code or WordPress depending on your needs."
],
"next": [
"web",
"price"
]
},
"tech": {
"q": [
"از چه فناوری‌هایی استفاده می‌کنید؟",
"Which technologies do you use?"
],
"k": "فناوری,تکنولوژی,زبان برنامه,ریکت,نکست,نود,tech,stack,react,next,node,mongodb,tailwind,typescript",
"a": [
"React و Next.js، Node.js/Express، TypeScript، Tailwind، MongoDB و PostgreSQL؛ برای انیمیشن Three.js و GSAP.",
"React and Next.js, Node.js/Express, TypeScript, Tailwind, MongoDB and PostgreSQL; Three.js and GSAP for animation."
],
"next": [
"speed",
"portfolio"
]
},
"admin": {
"q": [
"پنل مدیریت دارد؟",
"Admin panel?"
],
"k": "پنل,مدیریت,ادمین,پنل ادمین,admin,dashboard,cms,manage",
"a": [
"بله؛ پنل مدیریت برای محصولات، سفارش‌ها و محتوا می‌سازم تا خودتان بدون برنامه‌نویس سایت را به‌روز کنید.",
"Yes. I build admin panels for products, orders and content so you can update the site yourself."
],
"next": [
"app",
"price"
]
},
"gateway": {
"q": [
"درگاه پرداخت؟",
"Payment gateway?"
],
"k": "درگاه,پرداخت آنلاین,زرین پال,gateway,online payment,stripe",
"a": [
"اتصال درگاه پرداخت ممکن است؛ نوع درگاه به کشور و نیاز شما بستگی دارد و در مشاوره بررسی می‌شود.",
"Gateway integration is possible; the provider depends on your country and needs, discussed in the consultation."
],
"next": [
"shop",
"contact"
]
},
"whatsappint": {
"q": [
"اتصال به واتساپ و تلگرام؟",
"WhatsApp and Telegram integration?"
],
"k": "واتساپ,تلگرام,بله,روبیکا,whatsapp,telegram,instagram,اینستاگرام",
"a": [
"دکمه‌ها و لینک‌های ارتباطی واتساپ و تلگرام را می‌گذارم؛ اتوماسیون پیام‌ها با n8n هم ممکن است.",
"I add WhatsApp and Telegram contact buttons; message automation with n8n is possible too."
],
"next": [
"automation",
"contact"
]
},
"analytics": {
"q": [
"آمار بازدید؟",
"Analytics?"
],
"k": "آمار,آنالیتیکس,گوگل آنالیتیکس,سرچ کنسول,analytics,search console,tracking,visitors",
"a": [
"می‌توانم Google Search Console و آنالیتیکس را متصل کنم تا بازدید و عبارت‌های جست‌وجو را ببینید.",
"I can connect Google Search Console and analytics so you can track visits and search terms."
],
"next": [
"seo",
"content"
]
},
"redesign": {
"q": [
"سایت قدیمی را بازطراحی می‌کنید؟",
"Can you redesign my old site?"
],
"k": "بازطراحی,ارتقا,سایت قدیمی,بروزرسانی,redesign,upgrade,revamp,old site,refresh",
"a": [
"بله؛ سایت فعلی را بررسی می‌کنم و بدون از دست دادن محتوا و سئو، مرحله‌به‌مرحله بازطراحی یا ارتقا می‌دهم.",
"Yes. I review your current site and redesign or upgrade it in phases without losing content or SEO."
],
"next": [
"speed",
"price"
]
},
"maintenance": {
"q": [
"نگهداری سایت؟",
"Site maintenance?"
],
"k": "نگهداری,پشتیبانی,بک آپ,تعمیر,maintenance,backup,fix,bug",
"a": [
"بعد از انتشار پشتیبانی دارم؛ شرایط و مدت آن در مشاوره مشخص می‌شود.",
"I provide post-launch support; terms and duration are set in the consultation."
],
"next": [
"contract",
"contact"
]
},
"start": {
"q": [
"چطور شروع کنیم؟",
"How do we start?"
],
"k": "شروع,سفارش,سفارش بدم,شروع کنیم,start,order,begin,hire,begin project",
"a": [
"ابتدا هدف سایت، مخاطب، نمونه‌سایت‌های مورد علاقه و امکانات ضروری را بفرستید؛ بعد برآورد و برنامه می‌دهم.",
"Send the goal, audience, favorite reference sites and must-have features; then I'll give an estimate and plan."
],
"next": [
"price",
"contact"
]
},
"process": {
"q": [
"مراحل کار چیست؟",
"What's the process?"
],
"k": "مراحل,روند,روش کار,چطور کار,process,steps,workflow,how do you work",
"a": [
"چهار مرحله: شناخت نیاز، طراحی، توسعه، انتشار و پشتیبانی.",
"Four steps: discovery, design, build, then launch and support."
],
"next": [
"time",
"start"
]
},
"revisions": {
"q": [
"تغییرات و اصلاحات؟",
"Revisions?"
],
"k": "اصلاح,تغییرات,ویرایش,revision,changes,edit,amend",
"a": [
"تعداد و شرایط اصلاحات در مشاوره و قرارداد مشخص می‌شود.",
"The number and terms of revisions are set in the consultation and contract."
],
"next": [
"contract",
"contact"
]
},
"freelance": {
"q": [
"فریلنسر هستید یا تیم؟",
"Freelancer or team?"
],
"k": "فریلنسر,تیم,شرکت,کارمند,freelance,team,agency,solo",
"a": [
"فریلنسر هستم و پروژه‌ها را مستقیم با خودم پیش می‌برید؛ از پلتفرم‌هایی مثل کارلنسر هم کار می‌گیرم.",
"I'm a freelancer, so you work directly with me; I also take work through platforms like Karlanser."
],
"next": [
"contact",
"portfolio"
]
},
"ai": {
"q": [
"آیا شما هوش مصنوعی هستید؟",
"Are you an AI?"
],
"k": "هوش مصنوعی هستی,ربات,انسان,آدم,are you ai,bot,human,robot,real person",
"a": [
"من دستیار خودکار سایت هستم و از محتوای سایت جواب می‌دهم؛ هوش مصنوعی مولد نیست. برای گفتگوی واقعی، واتساپ را بزنید.",
"I'm the site's automated assistant answering from the site's content, not a generative AI. For a real conversation, use WhatsApp."
],
"next": [
"contact"
]
},
"job": {
"q": [
"همکاری یا استخدام؟",
"Collaboration or hiring?"
],
"k": "همکاری,استخدام,کار,رزومه,collaborate,hiring,job,partnership,resume",
"a": [
"برای همکاری یا پیشنهاد کاری از صفحه تماس یا واتساپ پیام بدهید.",
"For collaboration or job offers, message via the contact page or WhatsApp."
],
"next": [
"contact"
]
},
"privacy": {
"q": [
"اطلاعات من محفوظ است؟",
"Is my data safe?"
],
"k": "حریم خصوصی,اطلاعات من,محرمانه,privacy,confidential,data,secure data",
"a": [
"اطلاعات پروژه و فرم تماس فقط برای پاسخ‌گویی استفاده می‌شود. اگر محرمانگی ویژه می‌خواهید، در مشاوره مطرح کنید.",
"Project and contact-form information is used only to reply. If you need special confidentiality, raise it in the consultation."
],
"next": [
"contract",
"contact"
]
},
"thanks": {
"q": [
"ممنون",
"Thanks"
],
"k": "ممنون,مرسی,سپاس,thanks,thank you,thx",
"a": [
"خواهش می‌کنم! اگر سؤال دیگری دارید بپرسید.",
"You're welcome! Ask anything else."
],
"next": [
"price",
"contact"
]
},
"hello": {
"q": [
"سلام",
"Hello"
],
"k": "سلام,درود,hi,hello,hey,وقت بخیر",
"a": [
"سلام! خوش آمدید. چه نوع سایت یا خدمتی مدنظر دارید؟",
"Hello and welcome! What kind of site or service do you have in mind?"
],
"next": [
"services",
"price",
"portfolio"
]
},
"pricing": {"q": ["تعرفه‌ها", "Pricing plans"], "k": "تعرفه,پلن,پلن ها,pricing,plans,packages,tariff", "a": ["سه پلن پایه، حرفه‌ای و پیشرفته را در صفحه تعرفه می‌بینید و مقایسه می‌کنید. قیمت نهایی بعد از مشاوره و بر اساس پروژه مشخص می‌شود.", "You can compare the Basic, Professional and Advanced plans on the Pricing page. Final price is set after a consultation based on your project."], "next": ["plans", "price", "contact"]},
"plans": {"q": ["تفاوت پلن‌ها", "Plan differences"], "k": "تفاوت پلن,کدام پلن,پلن پایه,پلن حرفه ای,پلن پیشرفته,basic plan,pro plan,advanced plan,difference", "a": ["پایه: سایت معرفی. حرفه‌ای: دوزبانه، مقالات، آنالیتیکس و انیمیشن. پیشرفته: فروشگاه، پنل مدیریت، درگاه پرداخت و دستیار آنلاین. جزئیات کامل در صفحه تعرفه است.", "Basic: a presentation site. Professional: bilingual, blog, analytics and animation. Advanced: store, admin panel, payment gateway and assistant. Full details on the Pricing page."], "next": ["price", "contact", "start"]},
"form": {"q": ["فرم درخواست", "Request form"], "k": "فرم,ثبت درخواست,درخواست مشاوره,form,request,inquiry", "a": ["فرم درخواست پروژه در صفحه تماس است؛ نوع پروژه و توضیح کوتاه بنویسید تا پاسخ بدهم.", "The project request form is on the Contact page; describe your project type briefly and I'll reply."], "next": ["contact", "price"]}
};
export const serviceKeys: [string, string][] = [["web-development", "سایت,وب,فروشگاه,website,web,store"], ["app-development", "اپلیکیشن,اپ,app,application,داشبورد,پنل,dashboard"], ["ai-automation", "هوش,ai,چت بات,چتبات,chatbot,اتوماسیون,automation,n8n"], ["ux-ui-design", "ux,ui,رابط کاربری,تجربه کاربری,ux ui"], ["seo", "سئو,seo,geo"], ["web-security", "امنیت,security,هک,hack,ssl"], ["performance", "سرعت,بهینه,optimiz,speed,pagespeed,کند"]];
export const serviceOrder = ["seo", "web-security", "performance", "ai-automation", "ux-ui-design", "app-development", "web-development"];
