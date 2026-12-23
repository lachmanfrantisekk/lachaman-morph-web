import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/projects/*/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

/** Photos of a project: every image in src/assets/projects/<id>/, sorted by file name. */
export function projectImages(id: string): ImageMetadata[] {
  return Object.entries(files)
    .filter(([path]) => path.split('/').at(-2) === id)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, module]) => module.default);
}
