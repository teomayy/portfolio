import {
	backend,
	carrent,
	creator,
	css,
	dictionary,
	docker,
	figma,
	git,
	html,
	javascript,
	jobit,
	meta,
	mobile,
	mongodb,
	luckyexchange,
	luckyexchangeBot,
	luckyexchangeExchange,
	luckyexchangeLogo,
	msesChat,
	msesSite,
	nodejs,
	offense,
	reactjs,
	redux,
	sanminimum,
	starbucks,
	tailwind,
	tesla,
	threejs,
	typescript,
	web,
} from '../assets'

export const navLinks = [
	{
		id: 'about',
		title: 'About',
	},
	{
		id: 'work',
		title: 'Work',
	},
	{
		id: 'contact',
		title: 'Contact',
	},
]

const services = [
	{
		title: 'Backend Developer',
		icon: backend,
	},
	{
		title: 'Web3 / Blockchain',
		icon: web,
	},
	{
		title: 'Mobile Developer',
		icon: mobile,
	},
	{
		title: 'Full Stack Developer',
		icon: creator,
	},
]

const technologies = [
	{
		name: 'JavaScript',
		icon: javascript,
	},
	{
		name: 'TypeScript',
		icon: typescript,
	},
	{
		name: 'React JS',
		icon: reactjs,
	},
	{
		name: 'Redux Toolkit',
		icon: redux,
	},
	{
		name: 'Node JS',
		icon: nodejs,
	},
	{
		name: 'Tailwind CSS',
		icon: tailwind,
	},
	{
		name: 'MongoDB',
		icon: mongodb,
	},
	{
		name: 'Three JS',
		icon: threejs,
	},
	{
		name: 'git',
		icon: git,
	},
	{
		name: 'docker',
		icon: docker,
	},
	{
		name: 'HTML 5',
		icon: html,
	},
	{
		name: 'CSS 3',
		icon: css,
	},
	{
		name: 'figma',
		icon: figma,
	},
]

const experiences = [
	{
		title: 'Full Stack Developer',
		company_name: 'LuckyExchange, Remote',
		icon: luckyexchangeLogo,
		iconBg: '#1a1a2e',
		date: 'March 2025 - Present',
		points: [
			'Designed and implemented DDD/Clean Architecture with domain entities, use cases, repositories, and adapters across 50+ modules.',
			'Built APP_MODE split architecture (api/worker) separating HTTP API from background processing for independent scaling.',
			'Integrated RabbitMQ for async payout processing with dedicated exchanges, queues, and fire-and-forget consumer pattern.',
			'Implemented dual RPC client architecture for BTC/LTC nodes, isolating payout from deposit monitoring.',
			'Optimized PostgreSQL performance with PgBouncer connection pooling and strategic indexing (311x improvement, from 2.5s to 8ms).',
			'Integrated 5 blockchain nodes (Bitcoin Core, Litecoin Core, Ethereum, TRON, BSC) via RPC for automated crypto payouts and deposit monitoring.',
		],
		points_ru: [
			'Спроектировал и реализовал DDD/Clean Architecture с доменными сущностями, юзкейсами, репозиториями и адаптерами в 50+ модулях.',
			'Построил архитектуру разделения APP_MODE (api/worker), отделяя HTTP API от фоновой обработки для независимого масштабирования.',
			'Интегрировал RabbitMQ для асинхронной обработки выплат с выделенными обменниками, очередями и паттерном fire-and-forget.',
			'Реализовал архитектуру двойного RPC-клиента для узлов BTC/LTC, изолируя выплаты от мониторинга депозитов.',
			'Оптимизировал производительность PostgreSQL с пулингом соединений PgBouncer и стратегическим индексированием (улучшение в 311 раз, с 2.5с до 8мс).',
			'Интегрировал 5 блокчейн-узлов (Bitcoin Core, Litecoin Core, Ethereum, TRON, BSC) через RPC для автоматических криптовыплат и мониторинга депозитов.',
		],
		points_uz: [
			'50+ modullarda domen obyektlari, foydalanish holatlari, repozitoriylar va adapterlar bilan DDD/Clean Architecture loyihalash va amalga oshirish.',
			'HTTP API ni fon ishlovidan ajratib, mustaqil masshtablash uchun APP_MODE (api/worker) arxitekturasini qurish.',
			'Ajratilgan almashinuvlar, navbatlar va fire-and-forget consumer pattern bilan asinxron to\'lov qayta ishlash uchun RabbitMQ integratsiyasi.',
			'BTC/LTC tugunlari uchun ikki tomonlama RPC mijoz arxitekturasini amalga oshirish, to\'lovlarni depozit monitoringidan ajratish.',
			'PgBouncer ulanish puling va strategik indekslash bilan PostgreSQL unumdorligini optimallashtirish (311 baravar yaxshilanish, 2.5s dan 8ms gacha).',
			'Avtomatlashtirilgan kripto to\'lovlar va depozit monitoringi uchun RPC orqali 5 ta blokcheyn tugunini (Bitcoin Core, Litecoin Core, Ethereum, TRON, BSC) integratsiya qilish.',
		],
	},
	{
		title: 'Full Stack Developer',
		company_name: 'Uzbekistan Railways JSC, Tashkent',
		icon: tesla,
		iconBg: '#0a3d62',
		date: 'October 2023 - February 2025',
		points: [
			'Railway Lab: Developed internal automation system for managing analysis, accounting, and certification of imported products.',
			'Offense: Built full-stack penalty tracking system with NestJS backend and Next.js frontend, integrated Payme and Click payment APIs.',
			'Sanminimum: Built Next.js web app + NestJS API for medical certificate issuance, tracking, and verification with automated SMS notifications.',
			'Implemented JWT authentication, RBAC, and optimized API integration across all projects.',
		],
		points_ru: [
			'Railway Lab: Разработал внутреннюю систему автоматизации для управления анализом, учётом и сертификацией импортных продуктов.',
			'Offense: Создал полнофункциональную систему отслеживания штрафов с бэкендом на NestJS и фронтендом на Next.js, интегрировал платёжные API Payme и Click.',
			'Sanminimum: Создал веб-приложение на Next.js + API на NestJS для выдачи, отслеживания и проверки медицинских сертификатов с автоматическими SMS-уведомлениями.',
			'Реализовал JWT-аутентификацию, RBAC и оптимизировал интеграцию API во всех проектах.',
		],
		points_uz: [
			'Railway Lab: Import mahsulotlarini tahlil qilish, hisobga olish va sertifikatlashni boshqarish uchun ichki avtomatlashtirish tizimini ishlab chiqish.',
			'Offense: NestJS backend va Next.js frontend bilan to\'liq funksional jarima kuzatuv tizimini qurish, Payme va Click to\'lov API larini integratsiya qilish.',
			'Sanminimum: Avtomatlashtirilgan SMS xabarnomalar bilan tibbiy sertifikat berish, kuzatish va tekshirish uchun Next.js veb-ilova + NestJS API yaratish.',
			'Barcha loyihalarda JWT autentifikatsiya, RBAC va API integratsiyasini optimallashtirish.',
		],
	},
	{
		title: 'Frontend Developer',
		company_name: 'Contract Based, Cairo, Egypt',
		icon: tesla,
		iconBg: '#1e3a5f',
		date: 'August 2024 - November 2024',
		points: [
			'Developed tushuncha.uz — Arabic-Uzbek online dictionary with Next.js, optimized for fast lookups using static JSON data.',
			'Built Masobiyh — cross-platform mobile dictionary app with React Native (Expo), deployed to AppStore.',
		],
		points_ru: [
			'Разработал tushuncha.uz — арабско-узбекский онлайн-словарь на Next.js, оптимизированный для быстрого поиска с использованием статических JSON данных.',
			'Создал Masobiyh — кроссплатформенное мобильное приложение-словарь на React Native (Expo), опубликованное в AppStore.',
		],
		points_uz: [
			'tushuncha.uz — statik JSON ma\'lumotlaridan foydalangan holda tezkor qidiruv uchun optimallashtirilgan arabcha-o\'zbekcha onlayn lug\'atni Next.js da ishlab chiqish.',
			'Masobiyh — React Native (Expo) bilan krossplatforma mobil lug\'at ilovasini yaratish, AppStore ga joylashtirish.',
		],
	},
	{
		title: 'Junior Web Developer',
		company_name: 'Tashkent Metro, Tashkent',
		icon: meta,
		iconBg: '#0d7377',
		date: 'June 2023 - October 2023',
		points: [
			"Built Tashkent Metro route finder with Dijkstra's algorithm and interactive map using D3.js.",
			'Implemented zooming, panning, and animated route visualization.',
			'Collaborated with metro engineers to integrate station data and line structures.',
		],
		points_ru: [
			'Создал поиск маршрутов Ташкентского метро с алгоритмом Дейкстры и интерактивной картой на D3.js.',
			'Реализовал масштабирование, панорамирование и анимированную визуализацию маршрутов.',
			'Сотрудничал с инженерами метро для интеграции данных о станциях и структуре линий.',
		],
		points_uz: [
			'D3.js yordamida Dijkstra algoritmi va interaktiv xarita bilan Toshkent Metro yo\'nalish topuvchisini yaratish.',
			'Masshtablash, panoramalash va animatsiyalashtirilgan yo\'nalish vizualizatsiyasini amalga oshirish.',
			'Stansiya ma\'lumotlari va chiziq tuzilmalarini integratsiya qilish uchun metro muhandislari bilan hamkorlik qilish.',
		],
	},
]

const testimonials = []

const projects = [
	{
		name: 'LuckyExchange',
		slug: 'luckyexchange',
		description:
			'Full-featured cryptocurrency exchange platform supporting BTC, LTC, USDT, ETH, and TRX with real-time monitoring, automated payouts, and multi-wallet management.',
		description_ru:
			'Полнофункциональная криптовалютная биржа с поддержкой BTC, LTC, USDT, ETH и TRX с мониторингом в реальном времени, автоматическими выплатами и управлением мультикошельками.',
		description_uz:
			'BTC, LTC, USDT, ETH va TRX ni qo\'llab-quvvatlaydigan, real vaqt monitoringi, avtomatlashtirilgan to\'lovlar va multi-hamyon boshqaruvi bilan to\'liq funksional kriptovalyuta birjasi.',
		fullDescription:
			'Cryptocurrency exchange platform supporting BTC, LTC, USDT, ETH, and TRX with fiat on/off ramps, merchant API, and automated payout system processing thousands of orders daily. Built with DDD/Clean Architecture across 50+ modules.',
		fullDescription_ru:
			'Криптовалютная биржа с поддержкой BTC, LTC, USDT, ETH и TRX с фиатными входами/выходами, мерчант API и автоматической системой выплат, обрабатывающей тысячи заказов ежедневно. Построена с DDD/Clean Architecture на 50+ модулях.',
		fullDescription_uz:
			'BTC, LTC, USDT, ETH va TRX ni qo\'llab-quvvatlaydigan, fiat kirish/chiqish, merchant API va kunlik minglab buyurtmalarni qayta ishlaydigan avtomatlashtirilgan to\'lov tizimi bilan kriptovalyuta birja platformasi. 50+ modullar bo\'ylab DDD/Clean Architecture bilan qurilgan.',
		role: 'Full Stack & Blockchain Developer',
		responsibilities: [
			'Designed and implemented DDD/Clean Architecture with domain entities, use cases, repositories, and adapters.',
			'Built APP_MODE split architecture (api/worker) separating HTTP API from background processing.',
			'Integrated RabbitMQ for async payout processing with fire-and-forget consumer pattern.',
			'Implemented dual RPC client architecture for BTC/LTC nodes.',
			'Optimized PostgreSQL with PgBouncer connection pooling (311x improvement on critical queries).',
			'Integrated 5 blockchain nodes via RPC for automated crypto payouts and deposit monitoring.',
			'Built unified SendCryptoUseCase with idempotency checks, retry logic, and dust limit validation.',
			'Developed admin dashboard with Next.js for order management and real-time transaction tracking.',
			'Managed production infrastructure with Docker Compose, Watchtower CI/CD, Nginx, and SSL.',
		],
		responsibilities_ru: [
			'Спроектировал и реализовал DDD/Clean Architecture с доменными сущностями, юзкейсами, репозиториями и адаптерами.',
			'Построил архитектуру разделения APP_MODE (api/worker), отделяя HTTP API от фоновой обработки.',
			'Интегрировал RabbitMQ для асинхронной обработки выплат с паттерном fire-and-forget.',
			'Реализовал архитектуру двойного RPC-клиента для узлов BTC/LTC.',
			'Оптимизировал PostgreSQL с пулингом соединений PgBouncer (улучшение в 311 раз на критических запросах).',
			'Интегрировал 5 блокчейн-узлов через RPC для автоматических криптовыплат и мониторинга депозитов.',
			'Создал унифицированный SendCryptoUseCase с проверками идемпотентности, логикой повторов и валидацией dust limit.',
			'Разработал админ-панель на Next.js для управления заказами и отслеживания транзакций в реальном времени.',
			'Управлял продакшн-инфраструктурой с Docker Compose, Watchtower CI/CD, Nginx и SSL.',
		],
		responsibilities_uz: [
			'Domen obyektlari, foydalanish holatlari, repozitoriylar va adapterlar bilan DDD/Clean Architecture loyihalash va amalga oshirish.',
			'HTTP API ni fon ishlovidan ajratib APP_MODE (api/worker) arxitekturasini qurish.',
			'Fire-and-forget consumer pattern bilan asinxron to\'lov qayta ishlash uchun RabbitMQ integratsiyasi.',
			'BTC/LTC tugunlari uchun ikki tomonlama RPC mijoz arxitekturasini amalga oshirish.',
			'PgBouncer ulanish puling bilan PostgreSQL ni optimallashtirish (muhim so\'rovlarda 311 baravar yaxshilanish).',
			'Avtomatlashtirilgan kripto to\'lovlar va depozit monitoringi uchun RPC orqali 5 ta blokcheyn tugunini integratsiya qilish.',
			'Idempotentlik tekshiruvlari, qayta urinish logikasi va dust limit validatsiyasi bilan yagona SendCryptoUseCase yaratish.',
			'Buyurtmalarni boshqarish va real vaqt tranzaksiya kuzatuvi uchun Next.js da admin panelini ishlab chiqish.',
			'Docker Compose, Watchtower CI/CD, Nginx va SSL bilan production infratuzilmani boshqarish.',
		],
		tags: [
			{ name: 'NestJS', color: 'pink-text-gradient' },
			{ name: 'Next.js', color: 'blue-text-gradient' },
			{ name: 'TypeScript', color: 'blue-text-gradient' },
			{ name: 'PostgreSQL', color: 'green-text-gradient' },
			{ name: 'Prisma', color: 'purple-text-gradient' },
			{ name: 'RabbitMQ', color: 'orange-text-gradient' },
			{ name: 'Docker', color: 'blue-text-gradient' },
			{ name: 'Blockchain', color: 'orange-text-gradient' },
		],
		image: luckyexchange,
		screenshots: [luckyexchange, luckyexchangeExchange, luckyexchangeBot],
		source_code_link: 'https://github.com/teomayy',
		live_link: 'https://luckyconnect.io/',
	},
	{
		name: 'Railway Lab System',
		slug: 'railway-lab',
		description:
			'Internal automation and monitoring system for managing analysis, accounting, and certification of imported products.',
		description_ru:
			'Внутренняя система автоматизации и мониторинга для управления анализом, учётом и сертификацией импортных продуктов.',
		description_uz:
			'Import mahsulotlarini tahlil qilish, hisobga olish va sertifikatlashni boshqarish uchun ichki avtomatlashtirish va monitoring tizimi.',
		fullDescription:
			'Developed an internal automation and monitoring system for Uzbekistan Railways JSC to manage analysis, accounting, and certification of imported products. The system includes real-time dashboards, data tables, filters, and product tracking.',
		fullDescription_ru:
			'Разработана внутренняя система автоматизации и мониторинга для АО «Узбекистон темир йўллари» для управления анализом, учётом и сертификацией импортных продуктов. Система включает дашборды в реальном времени, таблицы данных, фильтры и отслеживание продукции.',
		fullDescription_uz:
			'O\'zbekiston temir yo\'llari AJ uchun import mahsulotlarini tahlil qilish, hisobga olish va sertifikatlashni boshqarish uchun ichki avtomatlashtirish va monitoring tizimi ishlab chiqildi. Tizim real vaqt dashboardlari, ma\'lumotlar jadvallari, filtrlar va mahsulotni kuzatishni o\'z ichiga oladi.',
		role: 'Full Stack Developer',
		responsibilities: [
			'Built the entire frontend with React.js including real-time dashboards, data tables, and filters.',
			'Developed NestJS backend with PostgreSQL database and Prisma ORM.',
			'Integrated role-based access control (RBAC) for different user levels.',
			'Optimized API integration, reducing response times.',
			'Deployed on VPS with Nginx reverse proxy.',
		],
		responsibilities_ru: [
			'Создал весь фронтенд на React.js, включая дашборды в реальном времени, таблицы данных и фильтры.',
			'Разработал бэкенд на NestJS с базой данных PostgreSQL и Prisma ORM.',
			'Интегрировал ролевое управление доступом (RBAC) для различных уровней пользователей.',
			'Оптимизировал интеграцию API, сократив время отклика.',
			'Развернул на VPS с обратным прокси Nginx.',
		],
		responsibilities_uz: [
			'Real vaqt dashboardlari, ma\'lumotlar jadvallari va filtrlar bilan React.js da butun frontendni yaratish.',
			'PostgreSQL ma\'lumotlar bazasi va Prisma ORM bilan NestJS backendini ishlab chiqish.',
			'Turli foydalanuvchi darajalari uchun rolga asoslangan kirish nazoratini (RBAC) integratsiya qilish.',
			'API integratsiyasini optimallashtirish, javob vaqtlarini qisqartirish.',
			'Nginx teskari proksi bilan VPS ga joylashtirish.',
		],
		tags: [
			{ name: 'React.js', color: 'blue-text-gradient' },
			{ name: 'NestJS', color: 'pink-text-gradient' },
			{ name: 'PostgreSQL', color: 'green-text-gradient' },
			{ name: 'Prisma', color: 'purple-text-gradient' },
			{ name: 'Nginx', color: 'green-text-gradient' },
		],
		image: jobit,
		source_code_link: null,
		live_link: null,
	},
	{
		name: 'Offense',
		slug: 'offense',
		description:
			'Employee penalty tracking system with payment integration for direct fine payments.',
		description_ru:
			'Система отслеживания штрафов сотрудников с интеграцией оплаты для прямых платежей по штрафам.',
		description_uz:
			'Xodimlar jarimalarini kuzatish tizimi, to\'g\'ridan-to\'g\'ri jarima to\'lovlari uchun to\'lov integratsiyasi bilan.',
		fullDescription:
			'Full-stack penalty tracking system for Uzbekistan Railways JSC. Employees can view penalties, pay fines directly through Payme and Click payment gateways, and receive automated email notifications.',
		fullDescription_ru:
			'Полнофункциональная система отслеживания штрафов для АО «Узбекистон темир йўллари». Сотрудники могут просматривать штрафы, оплачивать их напрямую через платёжные шлюзы Payme и Click, а также получать автоматические уведомления по электронной почте.',
		fullDescription_uz:
			'O\'zbekiston temir yo\'llari AJ uchun to\'liq funksional jarima kuzatuv tizimi. Xodimlar jarimalarni ko\'rishlari, Payme va Click to\'lov shlyuzlari orqali to\'g\'ridan-to\'g\'ri to\'lashlari va avtomatlashtirilgan email xabarnomalarini olishlari mumkin.',
		role: 'Full Stack Developer',
		responsibilities: [
			'Built full-stack application with NestJS backend and Next.js frontend.',
			'Integrated Payme and Click payment APIs for direct fine payments with real-time transaction verification.',
			'Implemented JWT authentication and role-based access control.',
			'Built automated email notifications via Eskiz API.',
			'Deployed on VPS with Nginx reverse proxy.',
		],
		responsibilities_ru: [
			'Создал полнофункциональное приложение с бэкендом на NestJS и фронтендом на Next.js.',
			'Интегрировал платёжные API Payme и Click для прямой оплаты штрафов с верификацией транзакций в реальном времени.',
			'Реализовал JWT-аутентификацию и ролевое управление доступом.',
			'Создал автоматические email-уведомления через Eskiz API.',
			'Развернул на VPS с обратным прокси Nginx.',
		],
		responsibilities_uz: [
			'NestJS backend va Next.js frontend bilan to\'liq funksional ilovani yaratish.',
			'Real vaqt tranzaksiya tekshiruvi bilan to\'g\'ridan-to\'g\'ri jarima to\'lovlari uchun Payme va Click to\'lov API larini integratsiya qilish.',
			'JWT autentifikatsiya va rolga asoslangan kirish nazoratini amalga oshirish.',
			'Eskiz API orqali avtomatlashtirilgan email xabarnomalarini yaratish.',
			'Nginx teskari proksi bilan VPS ga joylashtirish.',
		],
		tags: [
			{ name: 'NestJS', color: 'pink-text-gradient' },
			{ name: 'Next.js', color: 'blue-text-gradient' },
			{ name: 'PostgreSQL', color: 'green-text-gradient' },
			{ name: 'Payme/Click', color: 'orange-text-gradient' },
		],
		image: offense,
		source_code_link: null,
		live_link: 'https://mses-jarima.uz/',
	},
	{
		name: 'Sanminimum',
		slug: 'sanminimum',
		description:
			'Medical certificate management system for issuance, tracking, and verification with automated SMS notifications.',
		description_ru:
			'Система управления медицинскими сертификатами для выдачи, отслеживания и проверки с автоматическими SMS-уведомлениями.',
		description_uz:
			'Avtomatlashtirilgan SMS xabarnomalar bilan tibbiy sertifikatlarni berish, kuzatish va tekshirish uchun boshqaruv tizimi.',
		fullDescription:
			'Medical certificate management system built for the Central Sanitary Station. Handles certificate issuance, tracking expiration dates, verification, and automated SMS reminders for renewals.',
		fullDescription_ru:
			'Система управления медицинскими сертификатами, созданная для Центральной санитарной станции. Обрабатывает выдачу сертификатов, отслеживание сроков годности, верификацию и автоматические SMS-напоминания о продлении.',
		fullDescription_uz:
			'Markaziy sanitariya stansiyasi uchun qurilgan tibbiy sertifikatlarni boshqarish tizimi. Sertifikat berish, amal qilish muddatlarini kuzatish, tekshirish va yangilash uchun avtomatlashtirilgan SMS eslatmalarni boshqaradi.',
		role: 'Full Stack Developer',
		responsibilities: [
			'Built Next.js web app + NestJS API for medical certificate issuance and tracking.',
			'Implemented automated SMS notifications for certificate expiration.',
			'Built role-based access for doctors and admins.',
			'Designed PostgreSQL database schema with Prisma ORM.',
		],
		responsibilities_ru: [
			'Создал веб-приложение на Next.js + API на NestJS для выдачи и отслеживания медицинских сертификатов.',
			'Реализовал автоматические SMS-уведомления об истечении срока действия сертификатов.',
			'Создал ролевой доступ для врачей и администраторов.',
			'Спроектировал схему базы данных PostgreSQL с Prisma ORM.',
		],
		responsibilities_uz: [
			'Tibbiy sertifikatlarni berish va kuzatish uchun Next.js veb-ilova + NestJS API yaratish.',
			'Sertifikat muddati tugashi haqida avtomatlashtirilgan SMS xabarnomalarini amalga oshirish.',
			'Shifokorlar va adminlar uchun rolga asoslangan kirishni yaratish.',
			'Prisma ORM bilan PostgreSQL ma\'lumotlar bazasi sxemasini loyihalash.',
		],
		tags: [
			{ name: 'Next.js', color: 'blue-text-gradient' },
			{ name: 'NestJS', color: 'pink-text-gradient' },
			{ name: 'PostgreSQL', color: 'green-text-gradient' },
			{ name: 'Prisma', color: 'purple-text-gradient' },
		],
		image: sanminimum,
		source_code_link: null,
		live_link: 'https://mses-sanminimum.uz/',
	},
	{
		name: 'Tushuncha.uz',
		slug: 'tushuncha',
		description:
			'Arabic-Uzbek online dictionary optimized for fast lookups using static JSON data.',
		description_ru:
			'Арабско-узбекский онлайн-словарь, оптимизированный для быстрого поиска с использованием статических JSON данных.',
		description_uz:
			'Statik JSON ma\'lumotlaridan foydalangan holda tezkor qidiruv uchun optimallashtirilgan arabcha-o\'zbekcha onlayn lug\'at.',
		fullDescription:
			'Arabic-Uzbek online dictionary built with Next.js. Optimized for fast lookups using pre-processed static JSON data with server-side rendering for SEO.',
		fullDescription_ru:
			'Арабско-узбекский онлайн-словарь, созданный на Next.js. Оптимизирован для быстрого поиска с использованием предобработанных статических JSON данных с серверным рендерингом для SEO.',
		fullDescription_uz:
			'Next.js da qurilgan arabcha-o\'zbekcha onlayn lug\'at. SEO uchun server tomonida renderlash bilan oldindan qayta ishlangan statik JSON ma\'lumotlaridan foydalangan holda tezkor qidiruv uchun optimallashtirilgan.',
		role: 'Frontend Developer',
		responsibilities: [
			'Developed Next.js web application with static generation for fast page loads.',
			'Implemented search with fuzzy matching and transliteration support.',
			'Optimized for mobile devices with responsive design.',
			'Deployed and maintained on Vercel.',
		],
		responsibilities_ru: [
			'Разработал веб-приложение на Next.js со статической генерацией для быстрой загрузки страниц.',
			'Реализовал поиск с нечётким сопоставлением и поддержкой транслитерации.',
			'Оптимизировал для мобильных устройств с адаптивным дизайном.',
			'Развернул и поддерживал на Vercel.',
		],
		responsibilities_uz: [
			'Tez sahifa yuklash uchun statik generatsiya bilan Next.js veb-ilovasini ishlab chiqish.',
			'Taxminiy moslik va transliteratsiya qo\'llab-quvvatlashi bilan qidiruvni amalga oshirish.',
			'Moslashuvchan dizayn bilan mobil qurilmalar uchun optimallashtirish.',
			'Vercel da joylashtirish va qo\'llab-quvvatlash.',
		],
		tags: [
			{ name: 'Next.js', color: 'blue-text-gradient' },
			{ name: 'TypeScript', color: 'blue-text-gradient' },
			{ name: 'Vercel', color: 'green-text-gradient' },
		],
		image: dictionary,
		source_code_link: null,
		live_link: 'https://tushuncha.uz/',
	},
	{
		name: 'Tashkent Metro',
		slug: 'tashkent-metro',
		description:
			'Interactive route finder with Dijkstra\'s algorithm and animated map visualization using D3.js.',
		description_ru:
			'Интерактивный поиск маршрутов с алгоритмом Дейкстры и анимированной визуализацией карты на D3.js.',
		description_uz:
			'D3.js yordamida Dijkstra algoritmi va animatsiyalashtirilgan xarita vizualizatsiyasi bilan interaktiv yo\'nalish topuvchi.',
		fullDescription:
			'Interactive route finder for Tashkent Metro system. Uses Dijkstra\'s algorithm for optimal path calculation with an interactive map built with D3.js featuring zooming, panning, and animated route visualization.',
		fullDescription_ru:
			'Интерактивный поиск маршрутов для Ташкентского метро. Использует алгоритм Дейкстры для расчёта оптимального пути с интерактивной картой на D3.js с масштабированием, панорамированием и анимированной визуализацией маршрутов.',
		fullDescription_uz:
			'Toshkent Metro tizimi uchun interaktiv yo\'nalish topuvchi. D3.js bilan qurilgan interaktiv xaritada masshtablash, panoramalash va animatsiyalashtirilgan yo\'nalish vizualizatsiyasi bilan optimal yo\'l hisoblash uchun Dijkstra algoritmidan foydalanadi.',
		role: 'Junior Web Developer',
		responsibilities: [
			"Implemented Dijkstra's algorithm for shortest path calculation between stations.",
			'Built interactive SVG map with D3.js with zooming, panning, and animations.',
			'Integrated real station data and line structures from metro engineers.',
			'Deployed on Vercel with React frontend.',
		],
		responsibilities_ru: [
			'Реализовал алгоритм Дейкстры для расчёта кратчайшего пути между станциями.',
			'Создал интерактивную SVG-карту на D3.js с масштабированием, панорамированием и анимациями.',
			'Интегрировал реальные данные станций и структуры линий от инженеров метро.',
			'Развернул на Vercel с фронтендом на React.',
		],
		responsibilities_uz: [
			'Stansiyalar orasidagi eng qisqa yo\'lni hisoblash uchun Dijkstra algoritmini amalga oshirish.',
			'D3.js bilan masshtablash, panoramalash va animatsiyalar bilan interaktiv SVG xaritani yaratish.',
			'Metro muhandislaridan real stansiya ma\'lumotlari va chiziq tuzilmalarini integratsiya qilish.',
			'React frontend bilan Vercel da joylashtirish.',
		],
		tags: [
			{ name: 'React', color: 'blue-text-gradient' },
			{ name: 'D3.js', color: 'pink-text-gradient' },
			{ name: 'Vercel', color: 'green-text-gradient' },
		],
		image: carrent,
		source_code_link: 'https://github.com/teomayy',
		live_link: 'https://tashkent-metro.vercel.app/',
	},
]

export { experiences, projects, services, technologies, testimonials }
