import type { Lang } from '../i18n/ui';

export interface Project {
  id: string;
  /** URL slug per language: /projekty/<cs>/ and /en/projects/<en>/ */
  slug: Record<Lang, string>;
  name: Record<Lang, string>;
  /** One sentence shown on the home page and at the top of the project page. */
  summary: Record<Lang, string>;
  /** Optional link to the live project. Shown on the project page only when set. */
  url?: string;
}

/**
 * Replace these two placeholders with your real projects.
 * Delete the second one if you only have one project.
 */
export const projects: Project[] = [
  {
    id: 'projekt-1',
    slug: { cs: 'projekt-1', en: 'project-1' },
    name: { cs: '[Název projektu]', en: '[Project name]' },
    summary: {
      cs: '[Jedna věta o tom, co to je]',
      en: '[One sentence about what it is]',
    },
  },
  {
    id: 'projekt-2',
    slug: { cs: 'projekt-2', en: 'project-2' },
    name: { cs: '[Název projektu]', en: '[Project name]' },
    summary: {
      cs: '[Jedna věta o tom, co to je]',
      en: '[One sentence about what it is]',
    },
  },
];

/** Path of a project page for a language, without leading slash. */
export const projectPath = (lang: Lang, project: Project): string =>
  lang === 'cs' ? `projekty/${project.slug.cs}/` : `en/projects/${project.slug.en}/`;
