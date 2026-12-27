import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

// jackpota.blog and blogs.jackpota.com serve the same files. Page links are written as
// absolute URLs on the canonical host, so every internal link points to one version.
// Assets (anything with a file extension) and the RSS feed stay relative.
export default function absoluteLinks(host) {
  return {
    name: 'absolute-links',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        let count = 0;
        const root = decodeURIComponent(dir.pathname);
        for (const file of await readdir(root, { recursive: true })) {
          if (!file.endsWith('.html')) continue;
          const path = join(root, file);
          const html = await readFile(path, 'utf8');
          const out = html.replace(/(<a\b[^>]*?\shref=")(\/(?!\/)[^"]*)"/g, (all, pre, href) => {
            if (href.startsWith('/feed') || /\.[a-z0-9]+([?#]|$)/i.test(href)) return all;
            count++;
            return `${pre}${host}${href}"`;
          });
          if (out !== html) await writeFile(path, out);
        }
        logger.info(`${count} page links point to ${host}`);
      },
    },
  };
}
