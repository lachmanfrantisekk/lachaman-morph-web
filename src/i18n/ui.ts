/**
 * All visible text of the site, in Czech (default) and English.
 * Text in [square brackets] is a placeholder to be replaced with real content.
 */
export const languages = ['cs', 'en'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'cs';

export const contactEmail = 'hello@frantiseklachman.com';
export const githubUrl = 'https://github.com/lachmanfrantisekk';

/** Path of the home page for a language, without leading slash. */
export const homePath = (lang: Lang): string => (lang === 'cs' ? '' : 'en/');

const cs = {
  htmlLang: 'cs',
  ogLocale: 'cs_CZ',
  siteName: 'František Lachman',
  meta: {
    title: 'František Lachman: webdesigner a vývojář',
    description:
      'Navrhuji a stavím weby a webové aplikace pro firmy a živnostníky. Česky i anglicky.',
    notFoundTitle: 'Stránka nenalezena: František Lachman',
  },
  a11y: {
    skip: 'Přeskočit na obsah',
    nav: 'Hlavní navigace',
    theme: 'Přepnout světlý a tmavý režim',
    language: 'Jazyk',
  },
  nav: {
    services: 'Služby',
    projects: 'Projekty',
    about: 'O mně',
    contact: 'Kontakt',
  },
  hero: {
    role: 'Webdesigner a vývojář',
    title: 'Jsem František. Navrhuji a stavím weby.',
    text: 'Pomůžu vám s novým webem, webovou aplikací nebo s úpravou toho stávajícího. Pracuji česky i anglicky.',
    ctaContact: 'Napsat mi',
    ctaProjects: 'Moje projekty',
  },
  services: {
    title: 'Co dělám',
    items: [
      { name: 'Nový web', text: 'pro firmu, živnost nebo vás osobně' },
      { name: 'Webová aplikace', text: 'nástroj na míru pro vaši práci' },
      { name: 'Úprava stávajícího webu', text: 'oprava, zrychlení nebo redesign' },
    ],
  },
  projects: {
    title: 'Projekty',
    preview: 'náhled',
  },
  process: {
    title: 'Jak pracuji',
    gives: 'Dostanete:',
    items: [
      {
        name: 'Úvodní rozhovor',
        text: 'Zjistíme, co potřebujete, a jestli si sedneme. Je to nezávazné.',
        gives: 'Shrnutí zadání a návrh dalšího postupu.',
      },
      {
        name: 'Návrh',
        text: 'Nejdřív ukážu strukturu a vzhled, teprve potom začnu programovat.',
        gives: 'Návrh vzhledu ke schválení.',
      },
      {
        name: 'Stavba',
        text: 'Průběžně vám ukazuji, co je hotové, ať se nic nedozvíte až na konci.',
        gives: 'Odkaz na rozpracovaný web, který si můžete proklikat.',
      },
      {
        name: 'Spuštění a péče',
        text: 'Web nasadím a po spuštění zůstanu po ruce na drobné úpravy.',
        gives: 'Hotový web na vaší vlastní doméně.',
      },
    ],
  },
  about: {
    title: 'O mně',
    photo: 'foto',
    facts: [
      { label: 'Jazyky', value: 'česky, anglicky' },
      { label: 'Technologie', value: 'Astro, TypeScript, Cloudflare' },
      { label: 'Odpovídám', value: '[například: do 2 pracovních dnů]' },
    ],
    text: '[Dvě nebo tři věty vlastními slovy: co vás k webům přivedlo, co vás na nich baví a s jakými lidmi pracujete nejraději.]',
  },
  contact: {
    title: 'Kontakt',
    lead: 'Popište, co potřebujete, a já se vám ozvu.',
    availability: '[Například: Nové projekty přijímám od ledna.]',
    copy: 'Zkopírovat',
    copied: 'Zkopírováno',
    vcard: 'Uložit kontakt',
    time: 'U mě je teď',
    topicPrefix: 'Mám zájem o službu: ',
  },
  form: {
    name: 'Jméno',
    email: 'E-mail',
    message: 'Zpráva',
    send: 'Odeslat',
    sending: 'Odesílám…',
    ok: 'Díky, zpráva je odeslána. Ozvu se vám.',
    error: 'Odeslání se nepovedlo. Napište mi prosím přímo na',
  },
  project: {
    back: 'Všechny projekty',
    visit: 'Otevřít web',
    sections: [
      {
        title: 'Zadání',
        text: '[Pro koho projekt vznikl a jaký problém řešil.]',
      },
      {
        title: 'Co jsem udělal',
        text: '[Co přesně jste navrhl a postavil, a proč právě takhle.]',
      },
      {
        title: 'Výsledek',
        text: '[Co se díky projektu změnilo. Pokud máte čísla, uveďte je.]',
      },
      {
        title: 'Použité technologie',
        text: '[Například: Astro, Cloudflare Workers.]',
      },
    ],
  },
  notFound: {
    title: 'Tuhle stránku jsem nenašel.',
    text: 'Možná se změnil odkaz. Zkuste se vrátit na úvodní stránku.',
    back: 'Na úvodní stránku',
  },
  footer: {
    rights: 'František Lachman',
    top: 'Nahoru',
  },
};

type Dict = typeof cs;

const en: Dict = {
  htmlLang: 'en',
  ogLocale: 'en_US',
  siteName: 'František Lachman',
  meta: {
    title: 'František Lachman: web designer and developer',
    description:
      'I design and build websites and web applications for businesses and freelancers. In Czech and English.',
    notFoundTitle: 'Page not found: František Lachman',
  },
  a11y: {
    skip: 'Skip to content',
    nav: 'Main navigation',
    theme: 'Switch between light and dark mode',
    language: 'Language',
  },
  nav: {
    services: 'Services',
    projects: 'Projects',
    about: 'About',
    contact: 'Contact',
  },
  hero: {
    role: 'Web designer and developer',
    title: "I'm František. I design and build websites.",
    text: 'I can help you with a new website, a web application, or improving your existing one. I work in Czech and English.',
    ctaContact: 'Get in touch',
    ctaProjects: 'My projects',
  },
  services: {
    title: 'What I do',
    items: [
      { name: 'New website', text: 'for a business, a freelancer or yourself' },
      { name: 'Web application', text: 'a custom tool for the way you work' },
      { name: 'Improving an existing site', text: 'fixes, speed-ups or a redesign' },
    ],
  },
  projects: {
    title: 'Projects',
    preview: 'preview',
  },
  process: {
    title: 'How I work',
    gives: 'You get:',
    items: [
      {
        name: 'Intro conversation',
        text: 'We find out what you need and whether we are a good fit. No commitment.',
        gives: 'A short summary of the brief and the next steps.',
      },
      {
        name: 'Design',
        text: 'I show you the structure and look first, and only then start coding.',
        gives: 'A design for you to approve.',
      },
      {
        name: 'Build',
        text: 'I show you progress along the way, so nothing comes as a surprise at the end.',
        gives: 'A link to the work in progress that you can click through.',
      },
      {
        name: 'Launch and care',
        text: 'I deploy the site and stay around for small changes after launch.',
        gives: 'A finished site on your own domain.',
      },
    ],
  },
  about: {
    title: 'About me',
    photo: 'photo',
    facts: [
      { label: 'Languages', value: 'Czech, English' },
      { label: 'Tech', value: 'Astro, TypeScript, Cloudflare' },
      { label: 'Reply time', value: '[for example: within 2 working days]' },
    ],
    text: '[Two or three sentences in your own words: what got you into websites, what you enjoy about them, and who you like working with.]',
  },
  contact: {
    title: 'Contact',
    lead: 'Tell me what you need and I will get back to you.',
    availability: '[For example: I am taking on new projects from January.]',
    copy: 'Copy',
    copied: 'Copied',
    vcard: 'Save contact',
    time: 'My local time is',
    topicPrefix: "I'm interested in: ",
  },
  form: {
    name: 'Name',
    email: 'Email',
    message: 'Message',
    send: 'Send',
    sending: 'Sending…',
    ok: 'Thanks, your message has been sent. I will get back to you.',
    error: 'Sending failed. Please email me directly at',
  },
  project: {
    back: 'All projects',
    visit: 'Visit the site',
    sections: [
      {
        title: 'The brief',
        text: '[Who the project was for and what problem it solved.]',
      },
      {
        title: 'What I did',
        text: '[What exactly you designed and built, and why you did it this way.]',
      },
      {
        title: 'Result',
        text: '[What changed because of the project. Include numbers if you have them.]',
      },
      {
        title: 'Built with',
        text: '[For example: Astro, Cloudflare Workers.]',
      },
    ],
  },
  notFound: {
    title: "I couldn't find that page.",
    text: 'The link may have changed. Try going back to the home page.',
    back: 'Back to the home page',
  },
  footer: {
    rights: 'František Lachman',
    top: 'Back to top',
  },
};

export const ui: Record<Lang, Dict> = { cs, en };
