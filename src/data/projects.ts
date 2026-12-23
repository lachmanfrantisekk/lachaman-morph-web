import type { Lang } from '../i18n/ui';

export interface ProjectSection {
  title: string;
  text: string;
}

export interface Project {
  /** Also the name of the photo folder: src/assets/projects/<id>/ */
  id: string;
  /** URL slug per language: /projekty/<cs>/ and /en/projects/<en>/ */
  slug: Record<Lang, string>;
  name: Record<Lang, string>;
  /** One sentence shown on the home page and at the top of the project page. */
  summary: Record<Lang, string>;
  /** Optional link to the live project. Shown on the project page only when set. */
  url?: string;
  /** Text of the project page. Text in [square brackets] is still a placeholder. */
  sections: Record<Lang, ProjectSection[]>;
  /** Alt text of the images in src/assets/projects/<id>/, in file-name order. */
  imageAlts?: Record<Lang, string[]>;
}

export const projects: Project[] = [
  {
    id: 'pauladocce',
    slug: { cs: 'pauladocce', en: 'pauladocce' },
    name: { cs: 'Kadeřnictví Paula Docce', en: 'Paula Docce hair salon' },
    summary: {
      cs: 'Nový web pro malé kadeřnictví v Boskovicích s vlastní administrací ceníku. Nahradil pomalý web na Joomle.',
      en: 'A new website for a small hair salon in Boskovice, with its own price list admin. It replaced a slow Joomla site.',
    },
    url: 'https://pauladocce.cz',
    imageAlts: {
      cs: [
        'Úvodní část webu: nadpis, krátký úvod a tlačítka pro objednání, na pozadí ilustrace s listy a kadeřnickými nástroji',
        'Sekce s recenzemi z Google s hodnocením 5,0',
        'Galerie s ukázkami účesů',
        'Kontakt s telefonem, e-mailem, adresou a mapou',
        'Administrace, ve které majitelka upravuje ceník',
      ],
      en: [
        'The top of the site: headline, short intro and booking buttons over an illustration of leaves and hairdressing tools',
        'Section with Google reviews and a 5.0 rating',
        'Gallery with examples of hairstyles',
        'Contact section with phone, e-mail, address and a map',
        'The admin where the owner edits the price list',
      ],
    },
    sections: {
      cs: [
        {
          title: 'Zadání',
          text: 'Kadeřnictví Paula Docce v Boskovicích mělo starý web na Joomle. Byl pomalý, nevypadal dobře a chyběl na něm ceník. Salon přitom potřeboval web, který působí stejně jako on sám: malý, útulný a osobní. A hlavně takový, na kterém zákazník rychle najde, co potřebuje.',
        },
        {
          title: 'Co jsem udělal',
          text: 'Postavil jsem nový web od základu. Je to jedna přehledná stránka: o salonu, ceník, galerie prací, recenze z Google a kontakt s mapou. Vzhled stojí na klidných zelených tónech a ilustraci z přírody, která ladí s důrazem salonu na šetrnou péči o vlasy. Ceník, který na starém webu chyběl, je teď jeho součástí. Aby ho majitelka nemusela nikomu posílat k úpravě, vytvořil jsem jí jednoduchou administraci. Upravuje v ní služby, ceny i pořadí položek a změny se projeví na webu.',
        },
        {
          title: 'Výsledek',
          text: 'Pomalý web na Joomle nahradil rychlý statický web s přehledným ceníkem. Paula si ho aktualizuje sama a zákazníci najdou na jednom místě, co salon nabízí, kolik to stojí a jak se objednat.',
        },
        {
          title: 'Použité technologie',
          text: 'Web běží na GitHub Pages, doména je u Webglobe a před webem stojí Cloudflare. Ceník se ukládá jako JSON v GitHubu a upravuje se přes vlastní administraci.',
        },
      ],
      en: [
        {
          title: 'The brief',
          text: 'Paula Docce hair salon in Boskovice had an old Joomla website. It was slow, it did not look good and it had no price list. The salon needed a site that feels like the salon itself: small, cosy and personal. And above all one where customers quickly find what they need.',
        },
        {
          title: 'What I did',
          text: 'I built a new website from scratch. It is one clear page: about the salon, prices, a gallery of work, Google reviews and contact details with a map. The look is based on calm green tones and a nature illustration that matches the salon\'s focus on gentle hair care. The price list, which the old site lacked, is now part of it. So the owner would not have to send it to anyone for changes, I built her a simple admin. In it she edits services, prices and the order of items, and the changes show up on the site.',
        },
        {
          title: 'Result',
          text: 'A fast static site with a clear price list replaced the slow Joomla one. Paula updates it herself, and customers find in one place what the salon offers, what it costs and how to book.',
        },
        {
          title: 'Built with',
          text: 'The site runs on GitHub Pages, the domain is with Webglobe and Cloudflare sits in front of the site. The price list is stored as JSON in GitHub and edited through a custom admin.',
        },
      ],
    },
  },
];

/** Path of a project page for a language, without leading slash. */
export const projectPath = (lang: Lang, project: Project): string =>
  lang === 'cs' ? `projekty/${project.slug.cs}/` : `en/projects/${project.slug.en}/`;
