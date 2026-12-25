import type { Locale } from "@/lib/preferences";

/**
 * Interface copy (buttons, labels, errors…) for every supported language.
 * Portfolio content — bio, projects, experience — lives in /content instead.
 *
 * `ar` is typed as `Messages`, so a missing or misspelled key is a type error.
 */
const en = {
  common: {
    skipToContent: "Skip to content",
    sample: "Sample",
    sampleSr: " — placeholder content",
    english: "English",
    arabic: "العربية",
  },
  nav: {
    primary: "Primary",
    backToTopSr: "back to top",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    siteNavigation: "Site navigation",
    language: "Language",
    themeToLight: "Switch to light theme",
    themeToDark: "Switch to dark theme",
  },
  templateNotice: {
    lead: "Template mode — entries marked",
    sample: "SAMPLE",
    mid: "are placeholders. Edit",
    then: "and set",
  },
  hero: {
    viewProjects: "View Projects",
    contactMe: "Contact Me",
    resume: "Download CV",
    portraitAlt: (name: string) => `Portrait of ${name}`,
    imageSlot: "Image slot",
    add: "Add",
    thenSet: "then set",
  },
  sections: {
    education: {
      kicker: "Education",
      title: "education.log",
      description: "My academic background and the hands-on training that shaped how I build for the web.",
    },
    experience: {
      kicker: "Experience",
      title: "career.log",
      description: "A chronological log of roles and responsibilities, most recent first.",
    },
    projects: {
      kicker: "Featured projects",
      title: "featured/",
      description: "Recent client work and full-stack builds — each one live, most with source code on GitHub.",
    },
    allProjects: {
      kicker: "All projects",
      title: "deployments/",
      description: "Everything I've shipped, from my first HTML & CSS sites to full-stack Next.js apps. Filter by layer and open any project for the full story.",
    },
    stack: {
      kicker: "Skills & tech stack",
      title: "stack.config",
      description: "The tools I reach for, grouped by layer — from the interface down to the database.",
    },
    contact: {
      kicker: "Contact",
      title: "open_channel()",
      description: "Have a project, a role, or an idea worth building? Send a message and I'll get back to you.",
    },
  },
  about: {
    certifications: "Certifications",
    verify: (name: string) => `Verify ${name}`,
  },
  education: {
    degree: "Degree",
    training: "Training",
  },
  experience: {
    active: "Active",
    technologies: "Technologies",
  },
  projects: {
    all: "All",
    filterLabel: "Filter projects by category",
    showing: (n: number) => `Showing ${n} ${n === 1 ? "project" : "projects"}`,
    empty: "No projects in this category yet.",
    screenshotAlt: (name: string) => `Screenshot of ${name}`,
    sourceLabel: (name: string) => `${name} source code on GitHub`,
    demoLabel: (name: string) => `${name} live demo`,
    code: "GitHub",
    liveDemo: "Live demo",
    noLinks: "// repository & demo links not added yet",
    details: "Details",
    detailsLabel: (name: string) => `Open details for ${name}`,
    close: "Close",
    features: "Key features",
    technologies: "Technologies",
    released: "Date",
    type: "Type",
    category: "Category",
    fullScreenshot: "Full-page screenshot — scroll to explore",
    featured: "Featured",
    browseAll: "Browse all projects",
  },
  stack: {
    loaded: (modules: number, layers: number) => `loaded ${modules} modules across ${layers} layers`,
    pause: "Pause",
    play: "Play",
    listLabel: "Technologies I work with",
  },
  contact: {
    channels: { email: "Email", phone: "Call me", github: "GitHub", linkedin: "LinkedIn", whatsapp: "WhatsApp" },
    address: "Address",
    socials: "Find me on",
    socialNames: { facebook: "Facebook", x: "X (Twitter)", instagram: "Instagram" },
    notConfigured: "not configured · set in",
    secureChannel: "secure channel",
    secureText: "Messages are validated on the server and stored privately. Your details are only used to reply to you.",
    ready: "ready",
  },
  form: {
    name: "Name",
    email: "Email",
    message: "Message",
    send: "Send message",
    sending: "Sending…",
    successTitle: "Message received",
    successBody: "Thanks for reaching out — your message was stored securely and I'll reply as soon as I can.",
    transmission: "transmission complete",
    sendAnother: "Send another message",
    footnote: "validated server-side · rate limited · no tracking",
    emailDirect: "You can email me directly at",
    errors: {
      rate_limited: "Too many messages from this connection. Please wait a while and try again.",
      not_configured: "The contact form isn't connected to a backend yet, so your message was NOT sent.",
      forbidden: "This request was blocked. Please reload the page and try again.",
      bad_request: "The request couldn't be processed. Please reload the page and try again.",
      server_error: "Something went wrong on the server — your message was not saved. Please try again later.",
      network: "Network error — check your connection and try again. Your message was not sent.",
    } as Record<string, string>,
    /** Client-side wording for the shared validation rules (see lib/contact/schema.ts). */
    fieldErrors: {
      nameRequired: "Please enter your name.",
      nameMin: (n: number) => `Name must be at least ${n} characters.`,
      nameMax: (n: number) => `Name must be at most ${n} characters.`,
      emailRequired: "Please enter your email.",
      emailInvalid: "Please enter a valid email address.",
      emailTooLong: "Email address is too long.",
      messageRequired: "Please enter a message.",
      messageMin: (n: number) => `Message must be at least ${n} characters.`,
      messageMax: (n: number) => `Message must be at most ${n} characters.`,
    },
  },
  footer: {
    label: "Footer",
    builtWith: "built with",
    rights: "All rights reserved.",
    backToTop: "Back to top",
  },
  intro: {
    title: "Launching experience",
    subtitle: "Preparing the interface, motion system, and visual assets.",
    redirecting: (s: number) => `Redirecting in ${s}s…`,
    skip: "Skip intro",
  },
  notFound: {
    title: "Route not found",
    error: "no such file or directory",
    home: "Return home",
  },
};

export type Messages = typeof en;

/** Arabic counted noun: 1 حرف واحد · 2 حرفين · 3–10 أحرف · 11–99 حرفًا · 100s حرف. */
function arLetters(n: number) {
  if (n === 1) return "حرف واحد";
  if (n === 2) return "حرفين";
  const r = n % 100;
  if (r >= 3 && r <= 10) return `${n} أحرف`;
  if (r >= 11) return `${n} حرفًا`;
  return `${n} حرف`;
}

function arProjects(n: number) {
  if (n === 0) return "لا توجد مشاريع";
  if (n === 1) return "مشروع واحد";
  if (n === 2) return "مشروعان";
  const r = n % 100;
  if (r >= 3 && r <= 10) return `${n} مشاريع`;
  if (r >= 11) return `${n} مشروعًا`;
  return `${n} مشروع`;
}

const ar: Messages = {
  common: {
    skipToContent: "تخطَّ إلى المحتوى",
    sample: "نموذج",
    sampleSr: " — محتوى مؤقت",
    english: "English",
    arabic: "العربية",
  },
  nav: {
    primary: "التنقل الرئيسي",
    backToTopSr: "العودة إلى الأعلى",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    siteNavigation: "قائمة الموقع",
    language: "اللغة",
    themeToLight: "التبديل إلى الوضع الفاتح",
    themeToDark: "التبديل إلى الوضع الداكن",
  },
  templateNotice: {
    lead: "وضع القالب — العناصر المعلَّمة بكلمة",
    sample: "نموذج",
    mid: "هي محتوى مؤقت. عدّل الملفات في",
    then: "ثم اضبط",
  },
  hero: {
    viewProjects: "استعرض المشاريع",
    contactMe: "تواصل معي",
    resume: "تنزيل السيرة الذاتية",
    portraitAlt: (name) => `صورة ${name}`,
    imageSlot: "مكان الصورة",
    add: "أضف",
    thenSet: "ثم اضبط",
  },
  sections: {
    education: {
      kicker: "التعليم",
      title: "المسيرة التعليمية",
      description: "خلفيتي الأكاديمية والتدريب العملي الذي شكّل طريقتي في بناء الويب.",
    },
    experience: {
      kicker: "الخبرات",
      title: "المسيرة المهنية",
      description: "سجلّ زمني للأدوار والمسؤوليات، بدءًا من الأحدث.",
    },
    projects: {
      kicker: "مشاريع مميّزة",
      title: "أبرز الأعمال",
      description: "أحدث أعمالي للعملاء ومشاريعي المتكاملة — جميعها منشورة، ومعظمها بشيفرته المصدرية على GitHub.",
    },
    allProjects: {
      kicker: "جميع المشاريع",
      title: "كل الأعمال",
      description: "كل ما أطلقته، من أول مواقعي بـ HTML و CSS إلى تطبيقات Next.js المتكاملة. صنّف المشاريع حسب الطبقة وافتح أيّ مشروع لقراءة تفاصيله كاملة.",
    },
    stack: {
      kicker: "المهارات والتقنيات",
      title: "حزمة التقنيات",
      description: "الأدوات التي أعتمد عليها، مصنّفة حسب الطبقة — من الواجهة وصولًا إلى قاعدة البيانات.",
    },
    contact: {
      kicker: "تواصل",
      title: "لنبدأ الحديث",
      description: "لديك مشروع أو فرصة عمل أو فكرة تستحق التنفيذ؟ أرسل رسالتك وسأعود إليك قريبًا.",
    },
  },
  about: {
    certifications: "الشهادات",
    verify: (name) => `التحقق من ${name}`,
  },
  education: {
    degree: "درجة علمية",
    training: "تدريب",
  },
  experience: {
    active: "حالي",
    technologies: "التقنيات المستخدمة",
  },
  projects: {
    all: "الكل",
    filterLabel: "تصفية المشاريع حسب الفئة",
    showing: (n) => `المعروض حاليًا: ${arProjects(n)}`,
    empty: "لا توجد مشاريع في هذه الفئة بعد.",
    screenshotAlt: (name) => `لقطة شاشة لـ ${name}`,
    sourceLabel: (name) => `الشيفرة المصدرية لـ ${name} على GitHub`,
    demoLabel: (name) => `عرض مباشر لـ ${name}`,
    code: "GitHub",
    liveDemo: "عرض مباشر",
    noLinks: "// لم تُضَف روابط المستودع والعرض المباشر بعد",
    details: "التفاصيل",
    detailsLabel: (name) => `التفاصيل: ${name}`,
    close: "إغلاق",
    features: "أبرز الميزات",
    technologies: "التقنيات",
    released: "التاريخ",
    type: "النوع",
    category: "الفئة",
    fullScreenshot: "لقطة شاشة للصفحة كاملة — مرّر لاستكشافها",
    featured: "مميّز",
    browseAll: "تصفّح جميع المشاريع",
  },
  stack: {
    loaded: (modules, layers) => `تم تحميل ${modules} وحدة موزّعة على ${layers} طبقات`,
    pause: "إيقاف مؤقت",
    play: "تشغيل",
    listLabel: "التقنيات التي أعمل بها",
  },
  contact: {
    channels: { email: "البريد الإلكتروني", phone: "اتصل بي", github: "GitHub", linkedin: "LinkedIn", whatsapp: "واتساب" },
    address: "العنوان",
    socials: "تجدونني على",
    socialNames: { facebook: "فيسبوك", x: "إكس (تويتر)", instagram: "إنستغرام" },
    notConfigured: "غير مُعدّ · اضبطه في",
    secureChannel: "قناة آمنة",
    secureText: "يتم التحقق من الرسائل على الخادم وتُحفَظ بخصوصية تامة. لن تُستخدم بياناتك إلا للرد عليك.",
    ready: "جاهز",
  },
  form: {
    name: "الاسم",
    email: "البريد الإلكتروني",
    message: "الرسالة",
    send: "إرسال الرسالة",
    sending: "جارٍ الإرسال…",
    successTitle: "تم استلام رسالتك",
    successBody: "شكرًا لتواصلك — حُفظت رسالتك بأمان وسأرد عليك في أقرب وقت ممكن.",
    transmission: "اكتمل الإرسال",
    sendAnother: "إرسال رسالة أخرى",
    footnote: "تحقّق من جهة الخادم · حدّ لمعدّل الطلبات · دون تتبّع",
    emailDirect: "يمكنك مراسلتي مباشرةً على",
    errors: {
      rate_limited: "عدد كبير من الرسائل من هذا الاتصال. يُرجى الانتظار قليلًا ثم المحاولة مجددًا.",
      not_configured: "نموذج التواصل غير مرتبط بخادم بعد، لذا لم تُرسَل رسالتك.",
      forbidden: "تم حظر هذا الطلب. يُرجى إعادة تحميل الصفحة والمحاولة مجددًا.",
      bad_request: "تعذّرت معالجة الطلب. يُرجى إعادة تحميل الصفحة والمحاولة مجددًا.",
      server_error: "حدث خطأ في الخادم — لم تُحفَظ رسالتك. يُرجى المحاولة لاحقًا.",
      network: "خطأ في الشبكة — تحقّق من اتصالك وحاول مجددًا. لم تُرسَل رسالتك.",
    },
    fieldErrors: {
      nameRequired: "يُرجى إدخال اسمك.",
      nameMin: (n) => `يجب أن يتكوّن الاسم من ${arLetters(n)} على الأقل.`,
      nameMax: (n) => `يجب ألا يتجاوز الاسم ${arLetters(n)}.`,
      emailRequired: "يُرجى إدخال بريدك الإلكتروني.",
      emailInvalid: "يُرجى إدخال عنوان بريد إلكتروني صالح.",
      emailTooLong: "عنوان البريد الإلكتروني طويل جدًا.",
      messageRequired: "يُرجى كتابة رسالتك.",
      messageMin: (n) => `يجب أن تتكوّن الرسالة من ${arLetters(n)} على الأقل.`,
      messageMax: (n) => `يجب ألا تتجاوز الرسالة ${arLetters(n)}.`,
    },
  },
  footer: {
    label: "روابط التذييل",
    builtWith: "بُني باستخدام",
    rights: "جميع الحقوق محفوظة.",
    backToTop: "العودة للأعلى",
  },
  intro: {
    title: "إطلاق التجربة",
    subtitle: "تجهيز الواجهة ونظام الحركة والعناصر المرئية.",
    redirecting: (s) => `الانتقال خلال ${s} ث…`,
    skip: "تخطّي المقدمة",
  },
  notFound: {
    title: "الصفحة غير موجودة",
    error: "لا يوجد ملف أو مجلد بهذا الاسم",
    home: "العودة إلى الرئيسية",
  },
};

export const messages: Record<Locale, Messages> = { en, ar };
