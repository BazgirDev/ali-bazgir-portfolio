import type { RoadmapStage } from './Roadmap'

export const careerStages: readonly RoadmapStage[] = [
  {
    id: 'foundations', status: 'completed', icon: 'code',
    title: { en: 'Programming foundations', fa: 'مبانی برنامه‌نویسی' },
    summary: { en: 'My first steps with C, Java, and algorithms.', fa: 'اولین قدم‌ها با C، جاوا و الگوریتم‌ها.' },
    detail: { en: 'I used C and Java to practice breaking problems into smaller steps and learned the basics of object-oriented programming.', fa: 'با C و جاوا تمرین کردم که مسئله‌ها را به بخش‌های کوچک‌تر تقسیم کنم و با مبانی برنامه‌نویسی شیءگرا آشنا شدم.' },
    tools: ['C', 'Java'],
  },
  {
    id: 'web', status: 'completed', icon: 'web',
    title: { en: 'From JavaScript to web apps', fa: 'از جاوااسکریپت تا وب‌اپ' },
    summary: { en: 'I built interfaces and learned how pages connect to server routes.', fa: 'رابط کاربری ساختم و یاد گرفتم صفحات چطور با مسیرهای سرور ارتباط دارند.' },
    detail: { en: 'I started with JavaScript in the browser, then used React and Next.js to build an interface for a Persian word game.', fa: 'با جاوااسکریپت در مرورگر شروع کردم و بعد از React و Next.js برای ساخت رابط یک بازی واژهٔ فارسی استفاده کردم.' },
    tools: ['JavaScript', 'React', 'Next.js'],
    project: { to: '/projects#project-01', label: { en: 'See Vajeh', fa: 'دیدن پروژهٔ واژه' } },
  },
  {
    id: 'bots', status: 'completed', icon: 'bot',
    title: { en: 'Telegram bots and automation', fa: 'ربات‌های تلگرام و اتوماسیون' },
    summary: { en: 'A small Python bot introduced me to Telegram updates.', fa: 'یک ربات کوچک پایتون من را با دریافت پیام‌های تلگرام آشنا کرد.' },
    detail: { en: 'My first bot used long polling. Later, on Academy Alef, I worked on admission estimates, consultation requests, and admin reports.', fa: 'اولین رباتم از لانگ پولینگ استفاده می‌کرد. بعد در آکادمی الف روی تخمین قبولی، درخواست مشاوره و گزارش‌های مدیریتی کار کردم.' },
    tools: ['Python', 'Telegram', 'Node.js'],
    project: { to: '/projects#project-02', label: { en: 'See Academy Alef', fa: 'دیدن پروژهٔ آکادمی الف' } },
  },
  {
    id: 'services', status: 'completed', icon: 'server',
    title: { en: 'Serverless and backend projects', fa: 'پروژه‌های بک‌اند و سرورلس' },
    summary: { en: 'I connected forms and webhooks to a database.', fa: 'فرم‌ها و وب‌هوک‌ها را به پایگاه داده وصل کردم.' },
    detail: { en: 'For BotOrder, I saved project inquiries before sending Telegram notifications. That helped me understand what happens when one part of a request fails.', fa: 'در بات‌اوردر درخواست پروژه را پیش از ارسال اعلان تلگرام ذخیره کردم. این کار کمک کرد بفهمم اگر بخشی از یک درخواست خطا بدهد چه اتفاقی می‌افتد.' },
    tools: ['Next.js', 'Node.js', 'PostgreSQL', 'Vercel'],
    project: { to: '/projects#project-03', label: { en: 'See BotOrder.ir', fa: 'دیدن پروژهٔ بات‌اوردر' } },
  },
  {
    id: 'now', status: 'current', icon: 'book',
    title: { en: 'System design and AI tools', fa: 'طراحی سیستم و ابزارهای هوش مصنوعی' },
    summary: { en: 'I’m practicing API design and learning how to work with coding agents.', fa: 'دارم طراحی API و کار با عامل‌های کدنویسی را تمرین می‌کنم.' },
    detail: { en: 'I’m learning how to model data, handle authentication, and plan for failures. I use coding agents to explore options and review the results as I work.', fa: 'دارم مدل‌سازی داده، احراز هویت و مدیریت خطا را یاد می‌گیرم. از عامل‌های کدنویسی برای بررسی گزینه‌ها استفاده می‌کنم و نتیجه را در جریان کار مرور می‌کنم.' },
    tools: ['Next.js', 'PostgreSQL', 'API design'],
  },
  {
    id: 'ai-software', status: 'upcoming', icon: 'chip',
    title: { en: 'Explore AI software', fa: 'آشنایی با نرم‌افزار هوش مصنوعی' },
    summary: { en: 'Build small experiments with models, inference, and evaluation.', fa: 'انجام آزمایش‌های کوچک با مدل‌ها، استنتاج و ارزیابی.' },
    detail: { en: 'I want to understand how to measure model behavior and what changes when a model runs inside an application.', fa: 'می‌خواهم یاد بگیرم چطور رفتار مدل را اندازه بگیرم و اجرای آن در یک برنامه چه تفاوتی ایجاد می‌کند.' },
    tools: ['Python', 'Model evaluation'],
  },
  {
    id: 'ai-hardware', status: 'upcoming', icon: 'atom',
    title: { en: 'Explore AI hardware and physics', fa: 'آشنایی با سخت‌افزار هوش مصنوعی و فیزیک' },
    summary: { en: 'Follow my interest in where physics and computing meet.', fa: 'دنبال کردن علاقه‌ام به نقطهٔ تلاقی فیزیک و مهندسی کامپیوتر.' },
    detail: { en: 'I want to study signals, digital logic, and computer architecture to understand how hardware runs AI workloads. I’m still exploring both directions.', fa: 'می‌خواهم سیگنال‌ها، منطق دیجیتال و معماری کامپیوتر را مطالعه کنم تا بفهمم سخت‌افزار چطور محاسبات هوش مصنوعی را اجرا می‌کند. هنوز هر دو مسیر را بررسی می‌کنم.' },
    tools: ['Digital logic', 'Computer architecture'],
  },
]
