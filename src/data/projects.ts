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
}

export const projects: Project[] = [
  {
    id: 'pauladocce',
    slug: { cs: 'pauladocce', en: 'pauladocce' },
    name: { cs: 'Kadeřnictví Paula Docce', en: 'Paula Docce hair salon' },
    summary: {
      cs: 'Nový web pro malé kadeřnictví v Boskovicích. Nahradil starý web na Joomle.',
      en: 'A new website for a small hair salon in Boskovice, replacing an old Joomla site.',
    },
    url: 'https://pauladocce.cz',
    sections: {
      cs: [
        {
          title: 'Zadání',
          text: 'Kadeřnictví Paula Docce v Boskovicích mělo starý web na Joomle, který nebyl dobrý. [Doplňte, co konkrétně nefungovalo: například pomalé načítání, nepřehlednost nebo špatné zobrazení v mobilu.] Salon potřeboval web, který působí stejně jako on sám: malý, útulný a osobní.',
        },
        {
          title: 'Co jsem udělal',
          text: 'Postavil jsem nový web od základu. Je to jedna přehledná stránka: o salonu, ceník, galerie účesů, recenze z Google a kontakt s mapou. Zákazník hned vidí, kdo se o něj postará, co salon nabízí a jak se objednat. Vzhled je minimalistický a teplý, aby odpovídal atmosféře salonu.',
        },
        {
          title: 'Výsledek',
          text: '[Co se po spuštění změnilo. Například rychlost načítání, počet telefonátů nebo reakce majitelky. Uveďte jen to, co víte jistě.]',
        },
        {
          title: 'Použité technologie',
          text: '[Doplňte technologie, na kterých web běží.]',
        },
      ],
      en: [
        {
          title: 'The brief',
          text: 'Paula Docce hair salon in Boskovice had an old website built on Joomla, and it was not good. [Say what exactly did not work, for example slow loading, a confusing structure or a poor mobile layout.] The salon needed a site that feels like the salon itself: small, cosy and personal.',
        },
        {
          title: 'What I did',
          text: 'I built a new website from scratch. It is one clear page: about the salon, prices, a gallery of hairstyles, Google reviews and contact details with a map. Visitors see right away who will look after them, what the salon offers and how to book. The look is minimal and warm, to match the feel of the salon.',
        },
        {
          title: 'Result',
          text: '[What changed after launch. For example loading speed, number of phone calls or the owner\'s reaction. Only include what you know for sure.]',
        },
        {
          title: 'Built with',
          text: '[Add the technology the site runs on.]',
        },
      ],
    },
  },
];

/** Path of a project page for a language, without leading slash. */
export const projectPath = (lang: Lang, project: Project): string =>
  lang === 'cs' ? `projekty/${project.slug.cs}/` : `en/projects/${project.slug.en}/`;
