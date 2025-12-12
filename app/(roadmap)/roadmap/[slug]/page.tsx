import { RoadmapView, type RoadmapNode } from "@/app/(roadmap)/_components/roadmap-view"
import { RoadmapActions } from "@/app/(roadmap)/_components/roadmap-actions"
import { QuizSection } from "@/app/(roadmap)/_components/quiz-section"
import { FAQSection } from "@/app/(roadmap)/_components/faq-section"
import { CommunityCard } from "@/app/(roadmap)/_components/community-card"
import { notFound } from "next/navigation"

const roadmapData: Record<
  string,
  {
    title: string
    description: string
    nodes: RoadmapNode[]
    quiz: { question: string; options: string[]; correct: number }[]
    faqs: { question: string; answer: string }[]
  }
> = {
  "frontend": {
    "title": "توسعه‌دهنده فرانت‌اند",
    "description": "راهنمای گام به گام برای تبدیل شدن به یک توسعه‌دهنده فرانت‌اند مدرن در سال ۲۰۲۴",
    "nodes": [
      {
        "id": "internet",
        "title": "اینترنت",
        "description": "درک کنید اینترنت چگونه کار می‌کند، شامل DNS، هاستینگ و HTTP.",
        "type": "main",
        "level": 1,
        "links": [
          {
            "title": "اینترنت چگونه کار می‌کند؟",
            "url": "https://developer.mozilla.org/en-US/docs/Learn/Common_questions/Web_mechanics/How_does_the_Internet_work"
          },
          { "title": "بررسی اجمالی HTTP", "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview" }
        ],
        "context": "اینترنت یک شبکه جهانی از کامپیوترهاست که از طریق مجموعه استانداردی از پروتکل‌ها با یکدیگر ارتباط برقرار می‌کنند.\n\nخواهید آموخت:\n• DNS چگونه کار می‌کند\n• هاستینگ چیست\n• پروتکل‌های HTTP/HTTPS\n• مرورگرها چگونه کار می‌کنند\n• نام دامنه‌ها",
        "note": "از اینجا شروع کنید! پایه و اساس همه چیز.",
        "children": ["html"]
      },
      {
        "id": "html",
        "title": "HTML",
        "description": "ساختار صفحات وب را با المان‌های معنایی HTML5 یاد بگیرید.",
        "type": "main",
        "level": 2,
        "links": [
          { "title": "راهنمای MDN HTML", "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML" },
          { "title": "بهترین تمرین‌های HTML", "url": "https://www.w3schools.com/html/" }
        ],
        "context": "HTML ساختار یک صفحه وب را فراهم می‌کند. شما المان‌های معنایی HTML5، فرم‌ها، اعتبارسنجی، دسترسی‌پذیری و اصول اولیه SEO را خواهید آموخت.\n\nموضوعات کلیدی:\n• المان‌های معنایی (header, nav, main, footer)\n• فرم‌ها و اعتبارسنجی\n• دسترسی‌پذیری (ARIA)\n• اصول اولیه SEO",
        "children": ["css"]
      },
      {
        "id": "css",
        "title": "CSS",
        "description": "صفحات وب خود را با CSS مدرن شامل Flexbox و Grid استایل دهید.",
        "type": "main",
        "level": 3,
        "links": [
          { "title": "CSS Tricks", "url": "https://css-tricks.com/" },
          { "title": "راهنمای Flexbox", "url": "https://css-tricks.com/snippets/css/a-guide-to-flexbox/" },
          { "title": "راهنمای Grid", "url": "https://css-tricks.com/snippets/css/complete-guide-grid/" }
        ],
        "context": "CSS برای استایل و چیدمان صفحات وب استفاده می‌شود. CSS مدرن شامل سیستم‌های چیدمان قدرتمندی مانند Flexbox و Grid است.\n\nتسلط خواهید یافت:\n• مدل جعبه و موقعیت‌دهی\n• Flexbox برای چیدمان‌های ۱ بعدی\n• Grid برای چیدمان‌های ۲ بعدی\n• طراحی واکنش‌گرا\n• متغیرهای CSS\n• انیمیشن‌ها و انتقالات",
        "note": "با پروژه‌های کوچک تمرین کنید!",
        "children": ["javascript"]
      },
      {
        "id": "javascript",
        "title": "جاوااسکریپت",
        "description": "اصول جاوااسکریپت، ES6+، دستکاری DOM و برنامه‌نویسی ناهمزمان را یاد بگیرید.",
        "type": "main",
        "level": 4,
        "links": [
          { "title": "JavaScript.info", "url": "https://javascript.info/" },
          { "title": "MDN JavaScript", "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
          { "title": "Eloquent JavaScript", "url": "https://eloquentjavascript.net/" }
        ],
        "context": "جاوااسکریپت زبان برنامه‌نویسی وب است. برای ایجاد تجربیات وب تعاملی و پویا ضروری است.\n\nمفاهیم اصلی:\n• متغیرها، انواع داده، عملگرها\n• توابع و محدوده\n• آرایه‌ها و آبجکت‌ها\n• دستکاری DOM\n• رویدادها و مدیریت رویداد\n• برنامه‌نویسی ناهمزمان (Promises, async/await)\n• ویژگی‌های ES6+",
        "children": ["version-control", "package-managers"]
      },
      {
        "id": "version-control",
        "title": "کنترل نسخه",
        "description": "Git را برای ردیابی تغییرات و همکاری با دیگران یاد بگیرید.",
        "type": "sub",
        "level": 5,
        "links": [
          { "title": "مستندات Git", "url": "https://git-scm.com/doc" },
          { "title": "راهنماهای GitHub", "url": "https://guides.github.com/" }
        ],
        "context": "Git برای توسعه مدرن ضروری است. به شما کمک می‌کند تغییرات را ردیابی کنید، با تیم‌ها همکاری کنید و تاریخچه کد را حفظ کنید.\n\nیادگیری:\n• دستورات پایه Git\n• انشعاب و ادغام\n• درخواست کشیدن\n• گردش کارهای Git",
        "note": "از روز اول از Git استفاده کنید!",
        "children": []
      },
      {
        "id": "package-managers",
        "title": "مدیران بسته",
        "description": "از npm یا yarn برای مدیریت وابستگی‌های پروژه استفاده کنید.",
        "type": "sub",
        "level": 5,
        "links": [
          { "title": "مستندات npm", "url": "https://docs.npmjs.com/" },
          { "title": "مستندات Yarn", "url": "https://yarnpkg.com/getting-started" }
        ],
        "context": "مدیران بسته به شما کمک می‌کنند کتابخانه‌های شخص ثالث را در پروژه‌های خود نصب و مدیریت کنید.\n\nموضوعات پوشش داده شده:\n• npm در مقابل yarn در مقابل pnpm\n• package.json\n• نصب وابستگی‌ها\n• نسخه‌گذاری معنایی\n• انتشار بسته‌ها",
        "children": ["frameworks"]
      },
      {
        "id": "frameworks",
        "title": "React / Vue / Angular",
        "description": "یک فریم‌ورک جاوااسکریپت مدرن برای ساخت رابط‌های کاربری مسلط شوید.",
        "type": "main",
        "level": 6,
        "links": [
          { "title": "مستندات React", "url": "https://react.dev/" },
          { "title": "راهنمای Vue.js", "url": "https://vuejs.org/guide/introduction.html" },
          { "title": "مستندات Angular", "url": "https://angular.io/docs" }
        ],
        "context": "فریم‌ورک‌های مدرن ساخت رابط‌های کاربری پیچیده را قابل مدیریت می‌کنند. React محبوب‌ترین انتخاب است.\n\nخواهید آموخت:\n• معماری مبتنی بر کامپوننت\n• مدیریت وضعیت\n• مسیریابی\n• هوک‌ها (React) / Composition API (Vue)\n• ابزارهای ساخت و باندلرها",
        "note": "یک فریم‌ورک را برای شروع انتخاب کنید.",
        "children": ["css-arch", "css-frameworks"]
      },
      {
        "id": "css-arch",
        "title": "معماری CSS",
        "description": "روش‌شناسی‌های CSS مانند BEM، SMACSS یا CSS-in-JS را یاد بگیرید.",
        "type": "optional",
        "level": 7,
        "links": [
          { "title": "روش‌شناسی BEM", "url": "https://getbem.com/" },
          { "title": "CSS Modules", "url": "https://github.com/css-modules/css-modules" }
        ],
        "context": "با رشد پروژه‌ها، CSS می‌تواند نگهداری‌اش سخت شود. معماری CSS به منظم نگه داشتن استایل‌ها کمک می‌کند.\n\nروش‌شناسی‌ها:\n• BEM (Block Element Modifier)\n• CSS Modules\n• CSS-in-JS (styled-components, Emotion)\n• Atomic CSS",
        "children": []
      },
      {
        "id": "css-frameworks",
        "title": "Tailwind / Bootstrap",
        "description": "از فریم‌ورک‌های CSS برای توسعه سریع رابط کاربری استفاده کنید.",
        "type": "sub",
        "level": 7,
        "links": [
          { "title": "Tailwind CSS", "url": "https://tailwindcss.com/docs" },
          { "title": "Bootstrap", "url": "https://getbootstrap.com/docs/" }
        ],
        "context": "فریم‌ورک‌های CSS کامپوننت‌ها و ابزارهای از پیش ساخته شده برای توسعه سریع‌تر ارائه می‌دهند.\n\nگزینه‌ها:\n• Tailwind CSS - فریم‌ورک اولویت‌دار ابزار\n• Bootstrap - فریم‌ورک مبتنی بر کامپوننت\n• Material UI\n• Chakra UI",
        "note": "Tailwind در حال روند است!",
        "children": ["testing"]
      },
      {
        "id": "testing",
        "title": "تست",
        "description": "تست بنویسید تا مطمئن شوید کد شما به درستی کار می‌کند.",
        "type": "main",
        "level": 8,
        "links": [
          { "title": "مستندات Jest", "url": "https://jestjs.io/docs/getting-started" },
          { "title": "Testing Library", "url": "https://testing-library.com/" },
          { "title": "Cypress", "url": "https://www.cypress.io/" }
        ],
        "context": "تست اطمینان می‌دهد کد شما همانطور که انتظار می‌رود کار می‌کند و از باگ‌ها جلوگیری می‌کند.\n\nانواع تست:\n• تست واحد (Jest, Vitest)\n• تست یکپارچه‌سازی\n• تست end-to-end (Cypress, Playwright)\n• تست کامپوننت (Testing Library)",
        "children": ["typescript"]
      },
      {
        "id": "typescript",
        "title": "TypeScript",
        "description": "برای تجربه توسعه بهتر، تایپ استاتیک به جاوااسکریپت اضافه کنید.",
        "type": "main",
        "level": 9,
        "links": [
          { "title": "کتابچه TypeScript", "url": "https://www.typescriptlang.org/docs/handbook/" },
          { "title": "TypeScript Deep Dive", "url": "https://basarat.gitbook.io/typescript/" }
        ],
        "context": "TypeScript تایپ استاتیک به جاوااسکریپت اضافه می‌کند و خطاها را قبل از زمان اجرا تشخیص می‌دهد.\n\nمفاهیم کلیدی:\n• حاشیه‌نویسی نوع\n• رابط‌ها و انواع\n• عمومی‌ها\n• باریک کردن نوع\n• انواع ابزار",
        "note": "اکنون استاندارد صنعت است!",
        "children": ["ssr", "ssg"]
      },
      {
        "id": "ssr",
        "title": "رندرینگ سمت سرور",
        "description": "SSR را با Next.js یا Nuxt برای عملکرد بهتر و SEO یاد بگیرید.",
        "type": "sub",
        "level": 10,
        "links": [
          { "title": "مستندات Next.js", "url": "https://nextjs.org/docs" },
          { "title": "راهنمای Nuxt.js", "url": "https://nuxt.com/docs" }
        ],
        "context": "SSR صفحات را روی سرور رندر می‌کند تا بارگذاری اولیه سریع‌تر و SEO بهتر داشته باشد.\n\nفریم‌ورک‌ها:\n• Next.js (React)\n• Nuxt (Vue)\n• SvelteKit (Svelte)\n\nمزایا:\n• SEO بهتر\n• بارگذاری اولیه صفحه سریع‌تر\n• اشتراک‌گذاری بهتر در رسانه‌های اجتماعی",
        "children": []
      },
      {
        "id": "ssg",
        "title": "مولدهای سایت استاتیک",
        "description": "سایت‌های استاتیک برای حداکثر عملکرد بسازید.",
        "type": "optional",
        "level": 10,
        "links": [
          { "title": "Astro", "url": "https://astro.build/" },
          { "title": "Gatsby", "url": "https://www.gatsbyjs.com/" }
        ],
        "context": "SSG صفحات را در زمان ساخت از پیش می‌سازد تا حداکثر عملکرد داشته باشد.\n\nمولدهای سایت استاتیک محبوب:\n• Astro\n• Gatsby\n• Hugo\n• Eleventy\n\nبهترین برای:\n• بلاگ‌ها\n• مستندات\n• سایت‌های بازاریابی",
        "children": ["performance"]
      },
      {
        "id": "performance",
        "title": "عملکرد وب",
        "description": "اپلیکیشن‌های وب خود را برای سرعت بهینه کنید.",
        "type": "main",
        "level": 11,
        "links": [
          { "title": "عملکرد web.dev", "url": "https://web.dev/performance/" },
          { "title": "Lighthouse", "url": "https://developer.chrome.com/docs/lighthouse/" }
        ],
        "context": "عملکرد مستقیماً بر تجربه کاربر و SEO تأثیر می‌گذارد.\n\nتکنیک‌های بهینه‌سازی:\n• تقسیم کد\n• بارگذاری تنبل\n• بهینه‌سازی تصویر\n• استراتژی‌های کش\n• Core Web Vitals\n• تحلیل بسته",
        "children": ["pwa"]
      },
      {
        "id": "pwa",
        "title": "اپلیکیشن‌های وب پیشرونده",
        "description": "اپلیکیشن‌های وب بسازید که آفلاین کار می‌کنند و بومی به نظر می‌رسند.",
        "type": "optional",
        "level": 12,
        "links": [
          { "title": "PWA در web.dev", "url": "https://web.dev/progressive-web-apps/" },
          { "title": "سازنده PWA", "url": "https://www.pwabuilder.com/" }
        ],
        "context": "PWAها بهترین وب و اپلیکیشن‌های بومی را ترکیب می‌کنند.\n\nویژگی‌ها:\n• پشتیبانی آفلاین (Service Workers)\n• اعلان‌های فشاری\n• تجربه شبیه به اپ\n• قابل نصب روی دستگاه‌ها\n• همگام‌سازی پس‌زمینه",
        "note": "آینده اپلیکیشن‌های وب!",
        "children": []
      }
    ],
    "quiz": [
      {
        "question": "HTML مخفف چیست؟",
        "options": [
          "Hyper Text Markup Language",
          "High Tech Modern Language",
          "Hyper Transfer Markup Language",
          "Home Tool Markup Language"
        ],
        "correct": 0
      },
      {
        "question": "کدام ویژگی CSS برای تغییر رنگ پس‌زمینه استفاده می‌شود؟",
        "options": ["color", "bgcolor", "background-color", "background"],
        "correct": 2
      },
      {
        "question": "راه صحیح تعریف یک متغیر جاوااسکریپت چیست؟",
        "options": ["variable x;", "var x;", "v x;", "declare x;"],
        "correct": 1
      },
      {
        "question": "کدام فریم‌ورک توسط متا (فیسبوک) نگهداری می‌شود؟",
        "options": ["Angular", "Vue", "React", "Svelte"],
        "correct": 2
      },
      {
        "question": "CSS مخفف چیست؟",
        "options": ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System", "Colorful Style Sheets"],
        "correct": 1
      },
      {
        "question": "کدام تگ HTML برای بزرگ‌ترین عنوان استفاده می‌شود؟",
        "options": ["<head>", "<h6>", "<heading>", "<h1>"],
        "correct": 3
      },
      {
        "question": "TypeScript چیست؟",
        "options": ["یک پایگاه داده", "یک ابرمجموعه تایپ شده از جاوااسکریپت", "یک فریم‌ورک CSS", "یک کتابخانه تست"],
        "correct": 1
      },
      {
        "question": "کدام ابزار معمولاً برای کنترل نسخه استفاده می‌شود؟",
        "options": ["NPM", "Git", "Node", "Webpack"],
        "correct": 1
      },
      {
        "question": "PWA مخفف چیست؟",
        "options": ["Public Web App", "Progressive Web App", "Private Web Access", "Personal Web Application"],
        "correct": 1
      },
      {
        "question": "کدام یک از این‌ها یک فریم‌ورک CSS است؟",
        "options": ["React", "Node.js", "Tailwind CSS", "Express"],
        "correct": 2
      }
    ],
    "faqs": [
      {
        "question": "چقدر طول می‌کشد تا به یک توسعه‌دهنده فرانت‌اند تبدیل شوم؟",
        "answer": "معمولاً ۳ تا ۶ ماه یادگیری اختصاصی برای آماده شدن برای شغل به عنوان یک توسعه‌دهنده فرانت‌اند تازه‌کار طول می‌کشد. با این حال، تسلط یک سفر مداوم است که سال‌ها تمرین می‌طلبد."
      },
      {
        "question": "آیا باید هر سه فریم‌ورک اصلی را یاد بگیرم؟",
        "answer": "نه، ابتدا باید بر تسلط بر یک فریم‌ورک تمرکز کنید (React محبوب‌ترین است). هنگامی که یکی را به خوبی درک کنید، یادگیری بقیه بسیار آسان‌تر می‌شود."
      },
      {
        "question": "آیا جاوااسکریپت برای توسعه فرانت‌اند الزامی است؟",
        "answer": "بله، جاوااسکریپت برای توسعه فرانت‌اند ضروری است. این زبان برنامه‌نویسی است که وبسایت‌ها را تعاملی و پویا می‌کند."
      },
      {
        "question": "آیا به عنوان مبتدی باید TypeScript یاد بگیرم؟",
        "answer": "توصیه می‌شود ابتدا اصول جاوااسکریپت را یاد بگیرید، سپس به TypeScript منتقل شوید. TypeScript امنیت نوع را اضافه می‌کند و به طور گسترده در محیط‌های حرفه‌ای استفاده می‌شود."
      },
      {
        "question": "بهترین راه برای تمرین توسعه فرانت‌اند چیست؟",
        "answer": "پروژه‌های واقعی بسازید! با وبسایت‌های ساده شروع کنید، سپس به اپلیکیشن‌های پیچیده‌تر پیش بروید. مشارکت در متن‌باز و شرکت در چالش‌های برنامه‌نویسی نیز کمک می‌کند."
      }
    ]
  }
}

export default async function RoadmapPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const roadmap = roadmapData[slug]

  if (!roadmap) {
    notFound()
  }

return (
      <main>
        <div className="relative overflow-hidden border-b border-gray-200 mt-20">
          {/* الگوی شبکه مربعی پس‌زمینه */}
          <div className="absolute inset-0 opacity-[0.03]">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="black" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          {/* روی‌آب‌دادن گرادیان */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-cyan-500/5 to-transparent" />

          <div className="relative max-w-5xl mx-auto px-6 py-16 md:py-24">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
              <div className="flex-1 max-w-2xl">
                {/* نشان */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-sm font-medium text-cyan-600 mb-6">
                  <span className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse" />
                  نقشه راه تعاملی
                </div>

                <h1 className="text-4xl md:text-5xl font-bold text-black mb-4 tracking-tight text-right">{roadmap.title}</h1>
                <p className="text-lg text-gray-500 leading-relaxed mb-8 text-right">{roadmap.description}</p>

                {/* ردیف آمار */}
                <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                        />
                      </svg>
                    </div>
                    <span>{roadmap.nodes.length} درس</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <span>~۶-۴ هفته</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                        />
                      </svg>
                    </div>
                    <span>۲۴٫۵ هزار یادگیرنده</span>
                  </div>
                </div>
              </div>

              {/* کارت عملیات */}
              <div className="w-full md:w-auto">
                <RoadmapActions title={roadmap.title} />
              </div>
            </div>
          </div>
        </div>

        {/* محتوای اصلی */}
        <div className="max-w-5xl mx-auto px-6 py-12">
          <RoadmapView nodes={roadmap.nodes} />
          <QuizSection questions={roadmap.quiz} title={roadmap.title} />
          <FAQSection faqs={roadmap.faqs} />
          <CommunityCard title={roadmap.title} />
        </div>
      </main>
  )
}
