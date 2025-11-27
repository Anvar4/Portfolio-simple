const THEMES = {
  LIGHT: "light",
  DARK: "dark",
};

const DEFAULT_LANG = "uz";
const STORAGE_KEYS = {
  THEME: "anvar-theme",
  LANG: "anvar-lang",
};

const TRANSLATIONS = {
  uz: {
    "loader.text": "Tizim ishga tushirilmoqda...",
    "header.role": "Fullstack dasturchi",
    "nav.home": "Bosh sahifa",
    "nav.about": "Men haqimda",
    "nav.projects": "Loyihalar",
    "nav.stack": "Texnologiyalar",
    "nav.lab": "Foydali sahifa",
    "nav.contact": "Aloqa",
    "hero.kicker": "Fullstack dasturchi · Web · Telegram bot · Mobil ilova",
    "hero.title.line1": "Zamonaviy, xavfsiz",
    "hero.title.line2": "va samarali yechimlar",
    "hero.subtitle":
      "React, TypeScript, Node.js, Express, MongoDB, MySQL, Firebase va zamonaviy UI texnologiyalari yordamida biznesingiz va g‘oyalaringiz uchun ishonchli tizimlar yarataman.",
    "hero.cta.primary": "Loyihalarni ko‘rish",
    "hero.cta.secondary": "Muloqot qilish",
    "hero.meta.location.label": "Hudud",
    "hero.meta.location.value": "Surxondaryo, O‘zbekiston",
    "hero.meta.experience.label": "Tajribam",
    "hero.meta.experience.value": "Fullstack amaliy loyihalar",
    "hero.meta.focus.label": "Yo‘nalish",
    "hero.meta.focus.value": "Kiberxavfsizlik & ta’lim tizimlari",
    "hero.cyberSafe": "CyberSafeUZ platformasi",
    "hero.tag": "Real amaliy tizimlar muallifi",
    "hero.stats.projects": "Yirik tizimlar",
    "hero.stats.domains": "Yo‘nalish: web, bot, mobil",
    "hero.stats.support": "Qo‘llab-quvvatlash",
    "about.kicker": "Men haqimda",
    "about.title": "Fullstack dasturchi va tizimlar muallifi",
    "about.subtitle":
      "Men Ko‘charov Anvarman. 2004-yil iyun oyida Surxondaryo viloyatida tug‘ilganman. Mening maqsadim — bizneslar va ta’lim muassasalari uchun avtomatlashtirilgan, xavfsiz va foydalanuvchi uchun qulay tizimlar yaratish.",
    "about.focus.title": "Nimalar yarataman?",
    "about.focus.web": "Zamonaviy, xavfsiz va samarali web saytlar va web ilovalar",
    "about.focus.bot": "Telegram botlar (avtomatlashtirilgan xizmatlar)",
    "about.focus.mobile": "Mobil ilovalar (kross-platform yoki web-based)",
    "about.focus.admin": "Admin panellar, hisobotlar, infografikalar va monitoring tizimlari",
    "about.stack.title": "Ishlaydigan texnologiyalarim",
    "about.security.title": "Kiberxavfsizlik va ta’lim",
    "about.security.text":
      "CyberSafeUZ kabi ta’lim platformalari orqali foydalanuchilarga kiberxavfsizlik bo‘yicha interaktiv ta’lim tizimlari yarataman. Testlar, reyting, real vaqt statistika va progressni kuzatish imkoniyatlari bilan.",
    "about.security.cta": "CyberSafeUZ platformasini ochish",
    "projects.kicker": "Mening loyihalarim",
    "projects.title": "Real biznes va tashkilotlar uchun amaliy tizimlar",
    "projects.subtitle": "Quyida men yaratgan ayrim amaliy loyihalar bilan tanishishingiz mumkin.",
    "projects.items.cyber.title": "Kiberxavfsizlik o‘quv platformasi",
    "projects.items.cyber.desc":
      "React + Firebase asosida yaratilgan ko‘p funksiyali ta’lim tizimi. Interaktiv darslar, bosqichma-bosqich topshiriqlar, testlar va foydalanuvchi progressini kuzatish.",
    "projects.items.cyber.link": "CyberSafeUZ sayti",
    "projects.items.test.title": "Test yechish tizimi",
    "projects.items.test.desc":
      "Interaktiv testlar, statistikalar va real vaqt natijalari bilan ta’lim markazlari va platformalar uchun mo‘ljallangan tizim.",
    "projects.items.portfolio.title": "Portfolio sayti",
    "projects.items.portfolio.desc":
      "Frontend dasturchi uchun zamonaviy, animatsiyalarga boy va responsiv portfolio sayti.",
    "projects.items.eedu.title": "E-edu",
    "projects.items.eedu.desc":
      "Online o‘quv markazi tizimi. O‘quv markazni to‘liq boshqarish: o‘quvchilar, guruhlar, to‘lovlar, natijalar va hisobotlar.",
    "projects.items.santex.title": "Santex.uz",
    "projects.items.santex.desc":
      "Santexnika do‘konini onlayn boshqarish tizimi: savdolar, xarajatlar, tushumlar, ombor va onlayn buyurtmalarni nazorat qilish.",
    "projects.items.suvoq.title": "Suvoqava Saraosiyo",
    "projects.items.suvoq.desc":
      "Saraosiyo tumanidagi Suvoqava tashkiloti tizimini avtomatlashtirish: to‘lovlar, tushumlar, iste’molchilar soni va elektron hisobotlar hamda infografikalar.",
    "stack.kicker": "Xizmatlar va stack",
    "stack.title": "Siz uchun qanday qiymat bera olaman?",
    "stack.subtitle":
      "Web tizimlar, botlar va mobil ilovalar orqali biznesingizni avtomatlashtirish va o‘lchab bo‘ladigan natijalar berishga yordam beraman.",
    "stack.services.architecture.title": "Arxitektura va dizayn",
    "stack.services.architecture.item1":
      "Tizim arxitekturasini rejalashtirish (microservices, monolith, modular)",
    "stack.services.architecture.item2":
      "Ma’lumotlar bazasi dizayni (MongoDB, MySQL, Firebase)",
    "stack.services.architecture.item3": "REST API dizayni va dokumentatsiyasi",
    "stack.services.dev.title": "Rivojlantirish",
    "stack.services.dev.item1": "Frontend (React, TypeScript, TailwindCSS) va mobilga mos UI",
    "stack.services.dev.item2": "Backend (Node.js, Express) va xavfsiz autentifikatsiya",
    "stack.services.dev.item3": "Telegram botlar va integratsiyalar (billing, webhook)",
    "stack.services.care.title": "Monitoring va qo‘llab-quvvatlash",
    "stack.services.care.item1": "Hisobotlar, dashboardlar va grafik infografikalar",
    "stack.services.care.item2": "Optimallashtirish, xavfsizlik va zaxira nusxalar",
    "stack.services.care.item3": "Uzoq muddatli texnik support va yangilanishlar",
    "stack.highlight.title": "Nima uchun aynan men?",
    "stack.highlight.item1":
      "Real tashkilotlar va bizneslar uchun ishlab turgan tizimlar tajribasi",
    "stack.highlight.item2": "Kiberxavfsizlik tamoyillariga asoslangan yechimlar",
    "stack.highlight.item3": "To‘liq sikl: g‘oyadan ishga tushirish va qo‘llab-quvvatlashgacha",
    "stack.highlight.item4":
      "O‘zbek, rus, ingliz, qozoq va nemis tillarida muloqot qilish imkoniyati (yozma)",
    "lab.kicker": "Foydali sahifa",
    "lab.title": "Kiberxavfsizlik va developerlar uchun mini-laboratoriya",
    "lab.subtitle":
      "Ushbu bo‘lim mening portfolio saytimgina emas, foydalanuvchi uchun ham qadriyat bersin degan maqsadda yaratilgan. Quyida real vaqt kalkulyatorlar va xavfsizlik bo‘yicha tezkor tekshiruvlar mavjud.",
    "lab.password.title": "Parol kuchini tekshirish",
    "lab.password.help":
      "Parolingizni shu yerga yozmang, faqat test uchun o‘xshash tuzilma kiriting. Hisoblagich sizga qanday parollar kuchli ekanini ko‘rsatib beradi.",
    "lab.password.label": "Parol namunasi",
    "lab.password.tip1": "Kamida 12 ta belgidan iborat bo‘lsin (raqam, harf va maxsus belgilar)",
    "lab.password.tip2":
      "Hech qachon bir xil paroldan bir nechta sayt uchun foydalanmang",
    "lab.password.tip3": "Imkon qadar ikki faktorli autentifikatsiyani yoqing",
    "lab.focus.title": "O‘quv rejasini tuzish (developerlar uchun)",
    "lab.focus.help":
      "Haftalik bo‘sh vaqtingizni kiritib, qaysi yo‘nalish uchun nechta soat ajrata olishingizni ko‘ring. Bu oddiy, lekin foydali rejalashtiruvchi.",
    "lab.focus.labelHours": "Haftalik bo‘sh soat",
    "lab.focus.labelGoal": "Maqsad",
    "lab.focus.goal.frontend": "Frontend (React, UI)",
    "lab.focus.goal.backend": "Backend (Node.js, API)",
    "lab.focus.goal.security": "Kiberxavfsizlik",
    "lab.focus.goal.fullstack": "Fullstack (hammasi)",
    "lab.focus.button": "Reja tuzish",
    "lab.cyber.title": "Kiberxavfsizlikdan boshlamoqchimisiz?",
    "lab.cyber.text":
      "CyberSafeUZ — bu kiberxavfsizlik bo‘yicha interaktiv platforma bo‘lib, unda real topshiriqlar, savollar va nazariy materiallar mavjud. Agar bu yo‘nalishda qiziqsangiz, boshlash uchun juda qulay nuqta.",
    "lab.cyber.cta": "CyberSafeUZ sayti",
    "contact.kicker": "Aloqa",
    "contact.title": "Keling, birgalikda kuchli tizim yaratamiz",
    "contact.subtitle":
      "G‘oyangiz bormi? Web sayt, Telegram bot, mobil ilova yoki murakkab admin panel bo‘lsin — texnik qismini men o‘ylayman. Siz esa biznesingizga e’tibor qaratasiz.",
    "contact.form.title": "Qisqa brif",
    "contact.form.hint":
      "Quyidagi ma’lumotlarni to‘ldirib, menga yuboring. Men siz bilan imkon qadar tez bog‘lanaman.",
    "contact.form.name": "Ismingiz",
    "contact.form.telegram": "Telegram username",
    "contact.form.type": "Loyiha turi",
    "contact.form.type.web": "Web sayt / Web ilova",
    "contact.form.type.bot": "Telegram bot",
    "contact.form.type.mobile": "Mobil ilova",
    "contact.form.type.system": "To‘liq boshqaruv tizimi (CRM, ERP va h.k.)",
    "contact.form.message": "Qisqacha izoh",
    "contact.form.submit": "Brief yaratish",
    "contact.direct.title": "To‘g‘ridan-to‘g‘ri bog‘lanish",
    "contact.direct.extra":
      "Kontakt ma’lumotlari o‘rniga o‘zingizning haqiqiy email, Telegram va GitHub profilingizni yozishingiz mumkin.",
    "footer.text": "Barcha huquqlar himoyalangan.",
    "footer.made":
      "HTML, CSS, JavaScript va zamonaviy animatsiyalar yordamida yaratilgan portfolio.",
  },
  ru: {
    "loader.text": "Запускаем интерфейс...",
    "header.role": "Fullstack разработчик",
    "nav.home": "Главная",
    "nav.about": "Обо мне",
    "nav.projects": "Проекты",
    "nav.stack": "Стек и услуги",
    "nav.lab": "Полезная страница",
    "nav.contact": "Контакты",
    "hero.kicker": "Fullstack · Веб · Telegram‑боты · Мобильные приложения",
    "hero.title.line1": "Современные, безопасные",
    "hero.title.line2": "и эффективные решения",
    "hero.subtitle":
      "Создаю надежные системы на React, TypeScript, Node.js, Express, MongoDB, MySQL и Firebase для бизнеса и образовательных платформ.",
    "hero.cta.primary": "Посмотреть проекты",
    "hero.cta.secondary": "Связаться",
    "hero.meta.location.label": "Локация",
    "hero.meta.location.value": "Сурхандарьинская область, Узбекистан",
    "hero.meta.experience.label": "Опыт",
    "hero.meta.experience.value": "Практические fullstack проекты",
    "hero.meta.focus.label": "Фокус",
    "hero.meta.focus.value": "Кибербезопасность и образовательные системы",
    "hero.cyberSafe": "Платформа CyberSafeUZ",
    "hero.tag": "Автор реальных рабочих систем",
    "hero.stats.projects": "Крупных систем",
    "hero.stats.domains": "Направления: веб, бот, мобильное",
    "hero.stats.support": "Поддержка",
    "about.kicker": "Обо мне",
    "about.title": "Fullstack разработчик и автор систем",
    "about.subtitle":
      "Меня зовут Кочаров Анвар. Я родился в июне 2004 года в Сурхандарьинской области. Я создаю автоматизированные, безопасные и удобные системы для бизнеса и учебных центров.",
    "about.focus.title": "Что я создаю?",
    "about.focus.web": "Современные, безопасные и быстрые веб‑сайты и веб‑приложения",
    "about.focus.bot": "Telegram‑боты (автоматизация процессов и сервисов)",
    "about.focus.mobile": "Мобильные приложения (кроссплатформенные и web‑based)",
    "about.focus.admin":
      "Админ‑панели, отчеты, дашборды и системы мониторинга для бизнеса и организаций",
    "about.stack.title": "Мой стек технологий",
    "about.security.title": "Кибербезопасность и обучение",
    "about.security.text":
      "Создаю обучающие платформы по кибербезопасности, такие как CyberSafeUZ: интерактивные задания, тесты, рейтинги и отслеживание прогресса.",
    "about.security.cta": "Открыть платформу CyberSafeUZ",
    "projects.kicker": "Проекты",
    "projects.title": "Практические решения для бизнеса и организаций",
    "projects.subtitle": "Небольшая часть реализованных мной систем.",
    "projects.items.cyber.title": "Обучающая платформа по кибербезопасности",
    "projects.items.cyber.desc":
      "Многофункциональная образовательная платформа на базе React + Firebase с интерактивными уроками, тестами и отслеживанием прогресса.",
    "projects.items.cyber.link": "Перейти на CyberSafeUZ",
    "projects.items.test.title": "Система онлайн‑тестов",
    "projects.items.test.desc":
      "Интерактивные тесты, статистика и результаты в реальном времени для учебных центров и онлайн‑платформ.",
    "projects.items.portfolio.title": "Portfolio‑сайт",
    "projects.items.portfolio.desc":
      "Современный, анимированный и адаптивный сайт‑портфолио для frontend‑разработчика.",
    "projects.items.eedu.title": "E‑edu",
    "projects.items.eedu.desc":
      "Система онлайн‑учебного центра: управление студентами, группами, оплатами, результатами и отчетами.",
    "projects.items.santex.title": "Santex.uz",
    "projects.items.santex.desc":
      "Система управления сантехническим магазином: продажи, расходы, доходы, склад и онлайн‑заказы.",
    "projects.items.suvoq.title": "Suvoqava Сараосиё",
    "projects.items.suvoq.desc":
      "Автоматизация коммунальной организации: платежи, поступления, количество потребителей, электронная отчетность и инфографика.",
    "stack.kicker": "Стек и услуги",
    "stack.title": "Чем я могу быть полезен вашему проекту?",
    "stack.subtitle":
      "Помогаю автоматизировать бизнес и образование через веб‑системы, ботов и мобильные приложения.",
    "stack.services.architecture.title": "Архитектура и дизайн",
    "stack.services.architecture.item1":
      "Проектирование архитектуры (микросервисы, модульная монолитная структура)",
    "stack.services.architecture.item2":
      "Дизайн баз данных (MongoDB, MySQL, Firebase) под реальные нагрузки",
    "stack.services.architecture.item3": "Проектирование REST API и документации",
    "stack.services.dev.title": "Разработка",
    "stack.services.dev.item1":
      "Frontend на React, TypeScript и современном UI с адаптивной версткой",
    "stack.services.dev.item2": "Backend на Node.js и Express с безопасной аутентификацией",
    "stack.services.dev.item3": "Telegram‑боты и интеграции (оплата, webhook, CRM)",
    "stack.services.care.title": "Поддержка и развитие",
    "stack.services.care.item1": "Дашборды, отчетность и визуальная аналитика",
    "stack.services.care.item2": "Оптимизация, безопасность и резервное копирование",
    "stack.services.care.item3": "Долгосрочная техническая поддержка и обновления",
    "stack.highlight.title": "Почему именно я?",
    "stack.highlight.item1":
      "Опыт разработки рабочих систем для реальных организаций и бизнеса",
    "stack.highlight.item2": "Фокус на кибербезопасности и защите данных",
    "stack.highlight.item3": "Полный цикл: от идеи до запуска и поддержки",
    "stack.highlight.item4":
      "Возможность вести переписку на узбекском, русском, английском, казахском и немецком",
    "lab.kicker": "Полезная страница",
    "lab.title": "Мини‑лаборатория для кибербезопасности и обучения",
    "lab.subtitle":
      "Этот раздел создан, чтобы приносить пользу пользователю: калькуляторы, проверки и быстрые советы по безопасности.",
    "lab.password.title": "Проверка надежности пароля",
    "lab.password.help":
      "Не вводите свой реальный пароль, используйте похожую структуру. Счетчик покажет уровень надежности и даст рекомендации.",
    "lab.password.label": "Пример пароля",
    "lab.password.tip1":
      "Минимум 12 символов: буквы, цифры и специальные символы в одном пароле",
    "lab.password.tip2":
      "Никогда не используйте один и тот же пароль для разных сайтов",
    "lab.password.tip3": "По возможности включайте двухфакторную аутентификацию",
    "lab.focus.title": "План обучения (для разработчиков)",
    "lab.focus.help":
      "Введите количество свободных часов в неделю и выберите направление, чтобы получить простой план распределения времени.",
    "lab.focus.labelHours": "Свободные часы в неделю",
    "lab.focus.labelGoal": "Цель обучения",
    "lab.focus.goal.frontend": "Frontend (React, UI)",
    "lab.focus.goal.backend": "Backend (Node.js, API)",
    "lab.focus.goal.security": "Кибербезопасность",
    "lab.focus.goal.fullstack": "Fullstack (всё вместе)",
    "lab.focus.button": "Сформировать план",
    "lab.cyber.title": "Хотите начать с кибербезопасности?",
    "lab.cyber.text":
      "CyberSafeUZ — интерактивная платформа по кибербезопасности с задачами, тестами и теорией. Отличная точка входа в сферу.",
    "lab.cyber.cta": "Открыть CyberSafeUZ",
    "contact.kicker": "Контакты",
    "contact.title": "Давайте создадим сильную систему вместе",
    "contact.subtitle":
      "У вас есть идея? Веб‑сайт, Telegram‑бот, мобильное приложение или сложная админ‑панель — я возьму на себя всю техническую часть.",
    "contact.form.title": "Краткий бриф",
    "contact.form.hint":
      "Заполните поля ниже — я свяжусь с вами в ближайшее время и помогу сформировать техническое задание.",
    "contact.form.name": "Ваше имя",
    "contact.form.telegram": "Telegram username",
    "contact.form.type": "Тип проекта",
    "contact.form.type.web": "Веб‑сайт / Веб‑приложение",
    "contact.form.type.bot": "Telegram‑бот",
    "contact.form.type.mobile": "Мобильное приложение",
    "contact.form.type.system": "Полная система управления (CRM, ERP и др.)",
    "contact.form.message": "Краткое описание",
    "contact.form.submit": "Сформировать бриф",
    "contact.direct.title": "Прямые контакты",
    "contact.direct.extra":
      "Замените контакты на свои реальные email, Telegram и GitHub, когда будете разворачивать сайт.",
    "footer.text": "Все права защищены.",
    "footer.made":
      "Портфолио создано с помощью HTML, CSS, JavaScript и современных анимаций.",
  },
  en: {
    "loader.text": "Booting up your experience...",
    "header.role": "Fullstack Developer",
    "nav.home": "Home",
    "nav.about": "About",
    "nav.projects": "Projects",
    "nav.stack": "Stack & Services",
    "nav.lab": "Useful page",
    "nav.contact": "Contact",
    "hero.kicker": "Fullstack · Web · Telegram bots · Mobile apps",
    "hero.title.line1": "Modern, secure",
    "hero.title.line2": "and efficient solutions",
    "hero.subtitle":
      "I build reliable systems with React, TypeScript, Node.js, Express, MongoDB, MySQL and Firebase — tailored for businesses and educational platforms.",
    "hero.cta.primary": "View projects",
    "hero.cta.secondary": "Get in touch",
    "hero.meta.location.label": "Based in",
    "hero.meta.location.value": "Surxondaryo, Uzbekistan",
    "hero.meta.experience.label": "Experience",
    "hero.meta.experience.value": "Hands-on fullstack projects",
    "hero.meta.focus.label": "Focus",
    "hero.meta.focus.value": "Cybersecurity & education systems",
    "hero.cyberSafe": "CyberSafeUZ platform",
    "hero.tag": "Building real-world production systems",
    "hero.stats.projects": "Production systems",
    "hero.stats.domains": "Domains: web, bots, mobile",
    "hero.stats.support": "Ongoing support",
    "about.kicker": "About",
    "about.title": "Fullstack developer & systems builder",
    "about.subtitle":
      "I’m Ko‘charov Anvar, born in June 2004 in Surxondaryo, Uzbekistan. I design and build automated, secure and user-friendly systems for businesses and educational centers.",
    "about.focus.title": "What I build",
    "about.focus.web": "Modern, secure and fast web sites and web applications",
    "about.focus.bot": "Telegram bots (automated services and flows)",
    "about.focus.mobile": "Mobile apps (cross‑platform and web‑based)",
    "about.focus.admin":
      "Admin panels, reporting dashboards and monitoring systems for organizations",
    "about.stack.title": "Tech stack",
    "about.security.title": "Cybersecurity & education",
    "about.security.text":
      "I create cybersecurity learning platforms like CyberSafeUZ with interactive tasks, tests, rankings and progress tracking.",
    "about.security.cta": "Open CyberSafeUZ platform",
    "projects.kicker": "Projects",
    "projects.title": "Practical systems for real clients",
    "projects.subtitle": "A selection of systems I’ve designed and built.",
    "projects.items.cyber.title": "Cybersecurity learning platform",
    "projects.items.cyber.desc":
      "A multi‑feature learning platform built with React + Firebase: interactive lessons, step‑by‑step tasks, tests and progress tracking.",
    "projects.items.cyber.link": "Open CyberSafeUZ",
    "projects.items.test.title": "Online test system",
    "projects.items.test.desc":
      "Interactive tests with statistics and real‑time results for learning centers and platforms.",
    "projects.items.portfolio.title": "Portfolio website",
    "projects.items.portfolio.desc":
      "A modern, animated and fully responsive portfolio site crafted for a frontend developer.",
    "projects.items.eedu.title": "E‑edu",
    "projects.items.eedu.desc":
      "Online education center management system: students, groups, payments, results and reports.",
    "projects.items.santex.title": "Santex.uz",
    "projects.items.santex.desc":
      "Online management system for a plumbing store: sales, expenses, revenue, warehouse and online orders.",
    "projects.items.suvoq.title": "Suvoqava Saraosiyo",
    "projects.items.suvoq.desc":
      "Automation system for a water utility organization: payments, income, consumers, electronic reports and infographics.",
    "stack.kicker": "Stack & services",
    "stack.title": "How I can help your project",
    "stack.subtitle":
      "I help automate businesses and education through web systems, bots and mobile apps.",
    "stack.services.architecture.title": "Architecture & design",
    "stack.services.architecture.item1":
      "System architecture planning (microservices, modular monoliths)",
    "stack.services.architecture.item2":
      "Database design for MongoDB, MySQL and Firebase based systems",
    "stack.services.architecture.item3": "REST API design and documentation",
    "stack.services.dev.title": "Development",
    "stack.services.dev.item1":
      "Frontend with React, TypeScript and modern UI patterns, fully responsive",
    "stack.services.dev.item2": "Backend with Node.js and Express, secure authentication",
    "stack.services.dev.item3": "Telegram bots and integrations (payments, webhooks, CRM)",
    "stack.services.care.title": "Care & support",
    "stack.services.care.item1": "Dashboards, reports and visual analytics",
    "stack.services.care.item2": "Optimization, security and backups",
    "stack.services.care.item3": "Long‑term technical support and improvements",
    "stack.highlight.title": "Why work with me",
    "stack.highlight.item1":
      "Experience building systems used by real organizations and businesses",
    "stack.highlight.item2": "Security‑driven mindset with focus on data protection",
    "stack.highlight.item3": "End‑to‑end work: from idea to launch and beyond",
    "stack.highlight.item4":
      "Written communication possible in Uzbek, Russian, English, Kazakh and German",
    "lab.kicker": "Useful page",
    "lab.title": "Mini‑lab for security and learning",
    "lab.subtitle":
      "This section is here to be genuinely useful: quick calculators and security checks you can use right away.",
    "lab.password.title": "Password strength checker",
    "lab.password.help":
      "Don’t type your real password — use a similar pattern instead. The checker shows how strong your password would be.",
    "lab.password.label": "Sample password",
    "lab.password.tip1":
      "Use at least 12 characters mixing lowercase, UPPERCASE, digits and symbols",
    "lab.password.tip2":
      "Never reuse the exact same password across different services",
    "lab.password.tip3": "Turn on two‑factor authentication wherever possible",
    "lab.focus.title": "Study plan generator (for developers)",
    "lab.focus.help":
      "Enter your free weekly hours and target to see a simple time distribution plan.",
    "lab.focus.labelHours": "Free hours per week",
    "lab.focus.labelGoal": "Main focus",
    "lab.focus.goal.frontend": "Frontend (React, UI)",
    "lab.focus.goal.backend": "Backend (Node.js, APIs)",
    "lab.focus.goal.security": "Cybersecurity",
    "lab.focus.goal.fullstack": "Fullstack (everything)",
    "lab.focus.button": "Generate plan",
    "lab.cyber.title": "Want to start with cybersecurity?",
    "lab.cyber.text":
      "CyberSafeUZ is an interactive cybersecurity platform with tasks, quizzes and theory — a solid starting point for your journey.",
    "lab.cyber.cta": "Open CyberSafeUZ",
    "contact.kicker": "Contact",
    "contact.title": "Let’s build something strong together",
    "contact.subtitle":
      "Have an idea? Whether it’s a website, Telegram bot, mobile app or complex admin panel — I’ll handle the technical side so you can focus on your business.",
    "contact.form.title": "Quick brief",
    "contact.form.hint":
      "Fill this short form and I’ll get back to you with next steps and ideas.",
    "contact.form.name": "Your name",
    "contact.form.telegram": "Telegram username",
    "contact.form.type": "Project type",
    "contact.form.type.web": "Website / Web app",
    "contact.form.type.bot": "Telegram bot",
    "contact.form.type.mobile": "Mobile app",
    "contact.form.type.system": "Full management system (CRM, ERP etc.)",
    "contact.form.message": "Short description",
    "contact.form.submit": "Create brief",
    "contact.direct.title": "Direct contacts",
    "contact.direct.extra":
      "Replace these contacts with your real email, Telegram and GitHub when deploying.",
    "footer.text": "All rights reserved.",
    "footer.made":
      "Portfolio crafted with HTML, CSS, JavaScript and smooth animations.",
  },
  kz: {
    "loader.text": "Жүйе жүктелуде...",
    "header.role": "Fullstack әзірлеуші",
    "nav.home": "Басты бет",
    "nav.about": "Мен туралы",
    "nav.projects": "Жобалар",
    "nav.stack": "Стек және қызметтер",
    "nav.lab": "Пайдалы бет",
    "nav.contact": "Байланыс",
    "hero.kicker": "Fullstack · Web · Telegram боттар · Мобильді қосымшалар",
    "hero.title.line1": "Заманауи, қауіпсіз",
    "hero.title.line2": "және тиімді шешімдер",
    "hero.subtitle":
      "React, TypeScript, Node.js, Express, MongoDB, MySQL және Firebase көмегімен бизнеске және оқу орталықтарына арналған сенімді жүйелер жасаймын.",
    "hero.cta.primary": "Жобаларды көру",
    "hero.cta.secondary": "Хабарласу",
    "hero.meta.location.label": "Аймақ",
    "hero.meta.location.value": "Сурхандария, Өзбекстан",
    "hero.meta.experience.label": "Тәжірибе",
    "hero.meta.experience.value": "Практикалық fullstack жобалар",
    "hero.meta.focus.label": "Багыты",
    "hero.meta.focus.value": "Киберқауіпсіздік және білім беру жүйелері",
    "hero.cyberSafe": "CyberSafeUZ платформасы",
    "hero.tag": "Нақты жұмыс істейтін жүйелер авторы",
    "hero.stats.projects": "Жұмыс істейтін жүйелер",
    "hero.stats.domains": "Бағыттар: web, бот, мобильді",
    "hero.stats.support": "Қолдау",
    "about.kicker": "Мен туралы",
    "about.title": "Fullstack әзірлеуші және жүйе авторы",
    "about.subtitle":
      "Мен Көчаров Анвармын. 2004 жылдың маусымында Сурхандария облысында дүниеге келдім. Бизнес пен оқу орталықтары үшін автоматтандырылған, қауіпсіз және ыңғайлы жүйелер жасаймын.",
    "about.focus.title": "Не жасаймын?",
    "about.focus.web": "Заманауи, қауіпсіз және жылдам веб‑сайттар мен веб‑қосымшалар",
    "about.focus.bot": "Telegram боттар (қызметтер мен процестерді автоматтандыру)",
    "about.focus.mobile": "Мобильді қосымшалар (кроссплатформалық және web‑based)",
    "about.focus.admin":
      "Админ панельдер, есептер және мониторинг жүйелері (дашбордтар, графиктер)",
    "about.stack.title": "Технологиялық стегім",
    "about.security.title": "Киберқауіпсіздік және оқыту",
    "about.security.text":
      "CyberSafeUZ сияқты киберқауіпсіздік бойынша интерактивті платформалар жасаймын: тапсырмалар, тесттер, рейтингтер және прогресті бақылау.",
    "about.security.cta": "CyberSafeUZ платформасын ашу",
    "projects.kicker": "Жобалар",
    "projects.title": "Нақты бизнеске арналған жүйелер",
    "projects.subtitle": "Төменде мен жасаған кейбір практикалық жобалар көрсетілген.",
    "projects.items.cyber.title": "Киберқауіпсіздік оқу платформасы",
    "projects.items.cyber.desc":
      "React + Firebase негізінде құрылған көпфункционалды оқу жүйесі. Интерактивті сабақтар, тапсырмалар және тесттер.",
    "projects.items.cyber.link": "CyberSafeUZ сайты",
    "projects.items.test.title": "Тест жүйесі",
    "projects.items.test.desc":
      "Интерактивті тесттер, статистика және нақты уақыттағы нәтижелермен оқу орталықтары үшін жасалған жүйе.",
    "projects.items.portfolio.title": "Портфолио сайты",
    "projects.items.portfolio.desc":
      "Frontend әзірлеушіге арналған заманауи, анимациясы бар, адаптивті портфолио сайты.",
    "projects.items.eedu.title": "E‑edu",
    "projects.items.eedu.desc":
      "Онлайн оқу орталығын толық басқару жүйесі: студенттер, топтар, төлемдер және есептер.",
    "projects.items.santex.title": "Santex.uz",
    "projects.items.santex.desc":
      "Сантехника дүкенін онлайн басқару: сатулар, шығындар, табыс, қойма және онлайн тапсырыстар.",
    "projects.items.suvoq.title": "Suvoqava Сараосиё",
    "projects.items.suvoq.desc":
      "Коммуналдық ұйым жұмысын автоматтандыру: төлемдер, түсімдер, тұтынушылар саны және электронды есептер.",
    "stack.kicker": "Стек және қызметтер",
    "stack.title": "Жобаңызға қалай көмектесе аламын?",
    "stack.subtitle":
      "Веб‑жүйелер, боттар және мобильді қосымшалар арқылы бизнесіңізді автоматтандыруға көмектесемін.",
    "stack.services.architecture.title": "Архитектура және жобалау",
    "stack.services.architecture.item1":
      "Жүйе архитектурасын жоспарлау (микросервистер, модульдік монолит)",
    "stack.services.architecture.item2":
      "Деректер базасын жобалау (MongoDB, MySQL, Firebase)",
    "stack.services.architecture.item3": "REST API дизайны мен құжаттамасы",
    "stack.services.dev.title": "Даму",
    "stack.services.dev.item1":
      "React, TypeScript және заманауи UI көмегімен адаптивті фронтенд",
    "stack.services.dev.item2": "Node.js және Express негізінде қауіпсіз backend",
    "stack.services.dev.item3": "Telegram боттар және интеграциялар (төлем, webhook)",
    "stack.services.care.title": "Қолдау және мониторинг",
    "stack.services.care.item1": "Есептер, дашбордтар және визуалды аналитика",
    "stack.services.care.item2": "Оптимизация, қауіпсіздік және backup",
    "stack.services.care.item3": "Ұзақ мерзімді техникалық қолдау",
    "stack.highlight.title": "Неліктен дәл мен?",
    "stack.highlight.item1":
      "Нақты ұйымдар мен бизнес үшін жасалған жұмысшы жүйелер тәжірибесі",
    "stack.highlight.item2": "Киберқауіпсіздік қағидаларына негізделген шешімдер",
    "stack.highlight.item3": "Толық цикл: идеядан іске қосуға дейін және одан әрі қолдау",
    "stack.highlight.item4":
      "Қазақ, өзбек, орыс, ағылшын және неміс тілдерінде жазбаша байланыс мүмкіндігі",
    "lab.kicker": "Пайдалы бет",
    "lab.title": "Киберқауіпсіздік және оқу үшін мини‑зертхана",
    "lab.subtitle":
      "Бұл бөлім тек портфолио емес, қолданушыға да пайда әкелу үшін жасалған. Мұнда калькуляторлар және қауіпсіздік бойынша қысқа кеңестер бар.",
    "lab.password.title": "Құпия сөздің күшін тексеру",
    "lab.password.help":
      "Нақты құпия сөзіңізді енгізбеңіз, тек соған ұқсас мысал жазыңыз. Тексергіш оның қаншалықты мықты екенін көрсетеді.",
    "lab.password.label": "Құпия сөз үлгісі",
    "lab.password.tip1":
      "Кем дегенде 12 таңба болсын (әріптер, сандар және арнайы символдар)",
    "lab.password.tip2":
      "Бір құпия сөзді бірнеше сайтта ешқашан пайдаланбаңыз",
    "lab.password.tip3": "Мүмкін болса, екі факторлы аутентификацияны қосыңыз",
    "lab.focus.title": "Оқу жоспары (әзірлеушілер үшін)",
    "lab.focus.help":
      "Апталық бос уақытыңызды енгізіп, бағытты таңдаңыз — жүйе сағаттарды қалай бөлуді ұсынады.",
    "lab.focus.labelHours": "Апталық бос сағат",
    "lab.focus.labelGoal": "Мақсат",
    "lab.focus.goal.frontend": "Frontend (React, UI)",
    "lab.focus.goal.backend": "Backend (Node.js, API)",
    "lab.focus.goal.security": "Киберқауіпсіздік",
    "lab.focus.goal.fullstack": "Fullstack (бәрі бірге)",
    "lab.focus.button": "Жоспар құру",
    "lab.cyber.title": "Киберқауіпсіздіктен бастағыңыз келе ме?",
    "lab.cyber.text":
      "CyberSafeUZ — киберқауіпсіздік бойынша интерактивті платформа. Мұнда тапсырмалар, тесттер және теория бар.",
    "lab.cyber.cta": "CyberSafeUZ сайтына өту",
    "contact.kicker": "Байланыс",
    "contact.title": "Күшті жүйені бірге жасайық",
    "contact.subtitle":
      "Идеяңыз бар ма? Веб‑сайт, Telegram бот, мобильді қосымша немесе күрделі админ панель болсын — техникалық бөлігін мен қолға аламын.",
    "contact.form.title": "Қысқа бриф",
    "contact.form.hint":
      "Төмендегі өрістерді толтырыңыз, мен жақын арада сізбен хабарласамын.",
    "contact.form.name": "Атыңыз",
    "contact.form.telegram": "Telegram логин",
    "contact.form.type": "Жоба түрі",
    "contact.form.type.web": "Веб‑сайт / Веб‑қосымша",
    "contact.form.type.bot": "Telegram бот",
    "contact.form.type.mobile": "Мобильді қосымша",
    "contact.form.type.system": "Толық басқару жүйесі (CRM, ERP және т.б.)",
    "contact.form.message": "Қысқаша сипаттама",
    "contact.form.submit": "Бриф құру",
    "contact.direct.title": "Тікелей байланыс",
    "contact.direct.extra":
      "Сайтты іске қосқанда бұл жерге өз email, Telegram және GitHub деректеріңізді жазыңыз.",
    "footer.text": "Барлық құқықтар қорғалған.",
    "footer.made":
      "Портфолио HTML, CSS, JavaScript және заманауи анимациялар көмегімен жасалған.",
  },
  de: {
    "loader.text": "Erlebnis wird vorbereitet...",
    "header.role": "Fullstack‑Entwickler",
    "nav.home": "Start",
    "nav.about": "Über mich",
    "nav.projects": "Projekte",
    "nav.stack": "Stack & Services",
    "nav.lab": "Nützliche Seite",
    "nav.contact": "Kontakt",
    "hero.kicker": "Fullstack · Web · Telegram‑Bots · Mobile Apps",
    "hero.title.line1": "Moderne, sichere",
    "hero.title.line2": "und effiziente Lösungen",
    "hero.subtitle":
      "Ich entwickle zuverlässige Systeme mit React, TypeScript, Node.js, Express, MongoDB, MySQL und Firebase – für Unternehmen und Bildungsplattformen.",
    "hero.cta.primary": "Projekte ansehen",
    "hero.cta.secondary": "Kontakt aufnehmen",
    "hero.meta.location.label": "Standort",
    "hero.meta.location.value": "Region Surxondaryo, Usbekistan",
    "hero.meta.experience.label": "Erfahrung",
    "hero.meta.experience.value": "Praxisnahe Fullstack‑Projekte",
    "hero.meta.focus.label": "Fokus",
    "hero.meta.focus.value": "Cybersecurity & Bildungssysteme",
    "hero.cyberSafe": "CyberSafeUZ‑Plattform",
    "hero.tag": "Entwickler realer Produktionssysteme",
    "hero.stats.projects": "Produktivsysteme",
    "hero.stats.domains": "Bereiche: Web, Bots, Mobile",
    "hero.stats.support": "Support",
    "about.kicker": "Über mich",
    "about.title": "Fullstack‑Entwickler und Systemarchitekt",
    "about.subtitle":
      "Ich bin Ko‘charov Anvar, geboren im Juni 2004 in der Region Surxondaryo. Ich entwickle automatisierte, sichere und benutzerfreundliche Systeme für Unternehmen und Bildungszentren.",
    "about.focus.title": "Was ich baue",
    "about.focus.web": "Moderne, sichere und performante Websites und Web‑Apps",
    "about.focus.bot": "Telegram‑Bots (automatisierte Abläufe und Services)",
    "about.focus.mobile": "Mobile Apps (Cross‑Platform und Web‑basiert)",
    "about.focus.admin":
      "Admin‑Oberflächen, Dashboards, Berichte und Monitoring‑Systeme",
    "about.stack.title": "Technologie‑Stack",
    "about.security.title": "Cybersecurity & Education",
    "about.security.text":
      "Ich entwickle Lernplattformen wie CyberSafeUZ mit interaktiven Aufgaben, Tests, Ranglisten und Fortschrittsverfolgung.",
    "about.security.cta": "CyberSafeUZ öffnen",
    "projects.kicker": "Projekte",
    "projects.title": "Praktische Lösungen für echte Kunden",
    "projects.subtitle":
      "Eine Auswahl von Systemen, die ich konzipiert und umgesetzt habe.",
    "projects.items.cyber.title": "Lernplattform für Cybersecurity",
    "projects.items.cyber.desc":
      "Funktionsreiche Lernplattform auf Basis von React + Firebase mit interaktiven Lektionen, Aufgaben und Tests.",
    "projects.items.cyber.link": "Zu CyberSafeUZ",
    "projects.items.test.title": "Online‑Testsystem",
    "projects.items.test.desc":
      "Interaktive Tests, Statistiken und Ergebnisse in Echtzeit für Bildungszentren.",
    "projects.items.portfolio.title": "Portfolio‑Website",
    "projects.items.portfolio.desc":
      "Moderne, animierte und responsive Portfolio‑Site für einen Frontend‑Entwickler.",
    "projects.items.eedu.title": "E‑edu",
    "projects.items.eedu.desc":
      "Verwaltungssystem für Online‑Bildungszentren: Schüler, Gruppen, Zahlungen, Ergebnisse und Reports.",
    "projects.items.santex.title": "Santex.uz",
    "projects.items.santex.desc":
      "Online‑Verwaltungssystem für ein Sanitärgeschäft: Verkäufe, Ausgaben, Einnahmen, Lager und Online‑Bestellungen.",
    "projects.items.suvoq.title": "Suvoqava Saraosiyo",
    "projects.items.suvoq.desc":
      "Automatisierung eines Versorgungsbetriebs: Zahlungen, Einnahmen, Anzahl der Verbraucher sowie elektronische Berichte und Infografiken.",
    "stack.kicker": "Stack & Services",
    "stack.title": "Wie ich Ihr Projekt unterstützen kann",
    "stack.subtitle":
      "Ich helfe, Unternehmen und Bildungseinrichtungen durch Web‑Systeme, Bots und Mobile Apps zu digitalisieren.",
    "stack.services.architecture.title": "Architektur & Design",
    "stack.services.architecture.item1":
      "Planung der Systemarchitektur (Microservices, modularer Monolith)",
    "stack.services.architecture.item2":
      "Datenbankdesign für MongoDB, MySQL und Firebase",
    "stack.services.architecture.item3": "Design von REST‑APIs und Dokumentation",
    "stack.services.dev.title": "Entwicklung",
    "stack.services.dev.item1":
      "Frontend mit React, TypeScript und modernem UI, vollständig responsive",
    "stack.services.dev.item2":
      "Backend mit Node.js und Express, sichere Authentifizierung",
    "stack.services.dev.item3":
      "Telegram‑Bots und Integrationen (Bezahlung, Webhooks, CRM)",
    "stack.services.care.title": "Betrieb & Support",
    "stack.services.care.item1":
      "Dashboards, Reporting und visuelle Analytik",
    "stack.services.care.item2": "Optimierung, Security und Backups",
    "stack.services.care.item3":
      "Langfristiger technischer Support und Weiterentwicklung",
    "stack.highlight.title": "Warum mit mir arbeiten?",
    "stack.highlight.item1":
      "Erfahrung mit Systemen, die in echten Organisationen produktiv genutzt werden",
    "stack.highlight.item2":
      "Security‑Fokus und verantwortungsvoller Umgang mit Daten",
    "stack.highlight.item3":
      "End‑to‑End‑Verantwortung: von der Idee bis zum Launch und Betrieb",
    "stack.highlight.item4":
      "Schriftliche Kommunikation möglich auf Usbekisch, Russisch, Englisch, Kasachisch und Deutsch",
    "lab.kicker": "Nützliche Seite",
    "lab.title": "Mini‑Lab für Sicherheit und Learning",
    "lab.subtitle":
      "Dieser Bereich soll wirklich nützlich sein: kleine Tools, Checks und Tipps rund um Sicherheit und Lernen.",
    "lab.password.title": "Passwort‑Stärke prüfen",
    "lab.password.help":
      "Geben Sie nicht Ihr echtes Passwort ein, sondern nur ein ähnliches Muster. Der Checker zeigt, wie stark es wäre.",
    "lab.password.label": "Beispiel‑Passwort",
    "lab.password.tip1":
      "Mindestens 12 Zeichen mit Groß‑/Kleinbuchstaben, Ziffern und Sonderzeichen",
    "lab.password.tip2":
      "Verwenden Sie Passwörter niemals mehrfach auf unterschiedlichen Diensten",
    "lab.password.tip3":
      "Aktivieren Sie Zwei‑Faktor‑Authentifizierung, wo immer es möglich ist",
    "lab.focus.title": "Lernplan‑Generator (für Developer)",
    "lab.focus.help":
      "Tragen Sie Ihre freien Wochenstunden ein und wählen Sie einen Fokus – der Plan verteilt die Zeit sinnvoll.",
    "lab.focus.labelHours": "Freie Stunden pro Woche",
    "lab.focus.labelGoal": "Lernfokus",
    "lab.focus.goal.frontend": "Frontend (React, UI)",
    "lab.focus.goal.backend": "Backend (Node.js, APIs)",
    "lab.focus.goal.security": "Cybersecurity",
    "lab.focus.goal.fullstack": "Fullstack (alles kombiniert)",
    "lab.focus.button": "Plan generieren",
    "lab.cyber.title": "Mit Cybersecurity starten?",
    "lab.cyber.text":
      "CyberSafeUZ ist eine interaktive Plattform für Cybersecurity mit Aufgaben, Tests und Theorie – ein idealer Einstieg.",
    "lab.cyber.cta": "CyberSafeUZ öffnen",
    "contact.kicker": "Kontakt",
    "contact.title": "Lassen Sie uns ein starkes System bauen",
    "contact.subtitle":
      "Sie haben eine Idee? Website, Telegram‑Bot, Mobile App oder ein komplexes Admin‑Panel – ich kümmere mich um die technische Umsetzung.",
    "contact.form.title": "Kurzbriefing",
    "contact.form.hint":
      "Füllen Sie das Formular aus und ich melde mich mit Vorschlägen und nächsten Schritten.",
    "contact.form.name": "Ihr Name",
    "contact.form.telegram": "Telegram‑Username",
    "contact.form.type": "Projekttyp",
    "contact.form.type.web": "Website / Web‑App",
    "contact.form.type.bot": "Telegram‑Bot",
    "contact.form.type.mobile": "Mobile‑App",
    "contact.form.type.system": "Vollständiges Management‑System (CRM, ERP usw.)",
    "contact.form.message": "Kurzbeschreibung",
    "contact.form.submit": "Briefing erstellen",
    "contact.direct.title": "Direktkontakt",
    "contact.direct.extra":
      "Ersetzen Sie die Kontaktangaben später durch Ihre echten E‑Mail‑, Telegram‑ und GitHub‑Daten.",
    "footer.text": "Alle Rechte vorbehalten.",
    "footer.made":
      "Portfolio erstellt mit HTML, CSS, JavaScript und sanften Animationen.",
  },
};

function getInitialTheme() {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.THEME);
    if (stored === THEMES.LIGHT || stored === THEMES.DARK) return stored;
  } catch {
    // ignore
  }
  if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
    return THEMES.LIGHT;
  }
  return THEMES.DARK;
}

function getInitialLang() {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.LANG);
    if (stored && TRANSLATIONS[stored]) return stored;
  } catch {
    // ignore
  }
  return DEFAULT_LANG;
}

function applyTheme(theme) {
  const root = document.documentElement;
  if (theme === THEMES.LIGHT) {
    root.classList.add("theme-light");
  } else {
    root.classList.remove("theme-light");
  }

  try {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  } catch {
    // ignore
  }
}

function applyLang(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS[DEFAULT_LANG];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const value = dict[key];
    if (typeof value === "string") {
      el.textContent = value;
    }
  });

  try {
    localStorage.setItem(STORAGE_KEYS.LANG, lang);
  } catch {
    // ignore
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
}

function handlePasswordStrength() {
  const input = document.getElementById("password-input");
  const bar = document.getElementById("password-meter-fill");
  const label = document.getElementById("password-meter-label");
  if (!input || !bar || !label) return;

  input.addEventListener("input", () => {
    const value = input.value || "";
    let score = 0;
    if (value.length >= 8) score += 1;
    if (value.length >= 12) score += 1;
    if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score += 1;
    if (/\d/.test(value)) score += 1;
    if (/[^A-Za-z0-9]/.test(value)) score += 1;

    const percent = Math.min(100, (score / 5) * 100);
    bar.style.width = percent + "%";

    if (!value) {
      label.textContent = "";
      return;
    }

    if (score <= 2) {
      label.textContent = "Juda zaif / Very weak";
    } else if (score === 3) {
      label.textContent = "O‘rtacha / Medium";
    } else if (score === 4) {
      label.textContent = "Yaxshi / Good";
    } else {
      label.textContent = "Juda kuchli / Very strong";
    }
  });
}

function handleStudyPlan() {
  const hoursInput = document.getElementById("hours-input");
  const goalSelect = document.getElementById("goal-select");
  const planBtn = document.getElementById("plan-generate-btn");
  const planEl = document.getElementById("lab-plan");
  if (!hoursInput || !goalSelect || !planBtn || !planEl) return;

  function generate() {
    const hours = Math.max(1, Math.min(80, Number(hoursInput.value) || 0));
    const goal = goalSelect.value;

    let distribution;
    if (goal === "frontend") {
      distribution = {
        theory: 0.2,
        practice: 0.55,
        projects: 0.25,
      };
    } else if (goal === "backend") {
      distribution = {
        theory: 0.25,
        practice: 0.5,
        projects: 0.25,
      };
    } else if (goal === "security") {
      distribution = {
        theory: 0.3,
        practice: 0.4,
        projects: 0.3,
      };
    } else {
      distribution = {
        theory: 0.25,
        practice: 0.45,
        projects: 0.3,
      };
    }

    const theoryH = Math.round(hours * distribution.theory);
    const practiceH = Math.round(hours * distribution.practice);
    const projectH = Math.max(1, hours - theoryH - practiceH);

    planEl.innerHTML = `
      <strong>${hours} soat / week</strong><br />
      • Nazariya (docs, video): <strong>${theoryH} soat</strong><br />
      • Amaliy mashqlar (LeetCode, mini‑tasks): <strong>${practiceH} soat</strong><br />
      • Shaxsiy loyiha / portfolio: <strong>${projectH} soat</strong>
    `;
  }

  planBtn.addEventListener("click", generate);
  generate();
}

function handleContactForm() {
  const form = document.getElementById("contact-form");
  const note = document.getElementById("contact-note");
  if (!form || !note) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get("name")?.toString().trim();
    const telegram = data.get("telegram")?.toString().trim();
    const projectType = data.get("projectType")?.toString().trim();
    const message = data.get("message")?.toString().trim();

    const brief = [
      `Ism: ${name || "-"}`,
      `Telegram: ${telegram || "-"}`,
      `Loyiha turi: ${projectType || "-"}`,
      `Izoh: ${message || "-"}`,
    ].join("\n");

    navigator.clipboard
      .writeText(brief)
      .then(() => {
        note.textContent =
          "Brief nusxalandi. Endi shu ma’lumotni Telegram orqali menga yuborishingiz mumkin.";
        note.className = "contact-note success";
      })
      .catch(() => {
        note.textContent =
          "Brief tayyorlandi. Agar clipboard ishlamasa, formadagi ma’lumotlarni qo‘lda nusxalab yuboring.";
        note.className = "contact-note error";
      });
  });
}

function handleScrollNav() {
  const links = document.querySelectorAll(".nav-link[href^='#']");
  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const id = link.getAttribute("href").slice(1);
      const section = document.getElementById(id);
      if (!section) return;
      const headerOffset = 70;
      const rect = section.getBoundingClientRect();
      const offset = rect.top + window.scrollY - headerOffset;
      window.scrollTo({ top: offset, behavior: "smooth" });
      const navLinks = document.getElementById("nav-links");
      navLinks?.classList.remove("open");
    });
  });

  const sections = document.querySelectorAll("section[id]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          document.querySelectorAll(".nav-link").forEach((link) => {
            const href = link.getAttribute("href");
            link.classList.toggle("active", href === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-55% 0px -40% 0px", threshold: 0.1 }
  );

  sections.forEach((section) => observer.observe(section));
}

function handleNavToggle() {
  const toggle = document.getElementById("nav-toggle");
  const links = document.getElementById("nav-links");
  if (!toggle || !links) return;
  toggle.addEventListener("click", () => {
    links.classList.toggle("open");
    toggle.classList.toggle("open");
  });
}

function setupRevealAnimations() {
  const sections = document.querySelectorAll(".section");
  sections.forEach((section) => {
    section.classList.add("reveal");
  });

  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("reveal");
          entry.target.classList.add("reveal-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  sections.forEach((section) => revealObserver.observe(section));

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".hero-title span", {
      y: 20,
      opacity: 0,
      duration: 0.7,
      stagger: 0.12,
      ease: "power3.out",
      delay: 0.1,
    });

    gsap.from(".hero-subtitle", {
      y: 14,
      opacity: 0,
      duration: 0.6,
      ease: "power2.out",
      delay: 0.25,
    });

    gsap.from(".hero-actions .btn", {
      y: 18,
      opacity: 0,
      duration: 0.6,
      stagger: 0.08,
      ease: "power3.out",
      delay: 0.35,
    });

    gsap.utils.toArray(".project-card").forEach((card, i) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
        },
        y: 20,
        opacity: 0,
        duration: 0.55,
        delay: i * 0.03,
        ease: "power2.out",
      });
    });
  }
}

function init() {
  const theme = getInitialTheme();
  applyTheme(theme);
  const lang = getInitialLang();
  applyLang(lang);

  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.classList.contains("theme-light")
        ? THEMES.LIGHT
        : THEMES.DARK;
      const next = current === THEMES.LIGHT ? THEMES.DARK : THEMES.LIGHT;
      applyTheme(next);
    });
  }

  const langSwitcher = document.getElementById("lang-switcher");
  if (langSwitcher) {
    langSwitcher.addEventListener("click", (e) => {
      const btn = e.target.closest(".lang-btn");
      if (!btn) return;
      const langCode = btn.dataset.lang;
      if (TRANSLATIONS[langCode]) {
        applyLang(langCode);
      }
    });
  }

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear().toString();
  }

  handlePasswordStrength();
  handleStudyPlan();
  handleContactForm();
  handleScrollNav();
  handleNavToggle();
  setupRevealAnimations();

  const loader = document.getElementById("page-loader");
  const app = document.getElementById("app");
  if (loader && app) {
    setTimeout(() => {
      loader.style.opacity = "0";
      loader.style.pointerEvents = "none";
      setTimeout(() => {
        loader.style.display = "none";
      }, 400);
    }, 800);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}




