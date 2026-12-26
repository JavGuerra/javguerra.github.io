import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { getImage } from 'astro:assets';
import { render, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';
import { getPostSlug } from '@/scripts/urlUtils';
import siteConfig from '@/siteConfig.json';

/* Solo se usa con enclosure
function getMimeType(src: string) {
  const ext = src.split('?')[0].split('.').pop();
  return ext === 'svg' ? 'image/svg+xml' : ext === 'jpg' ? 'image/jpeg' : `image/${ext}`;
}
*/

export async function getRssItems(posts: CollectionEntry<'posts'>[], site: URL) {
  const container = await AstroContainer.create();

  return Promise.all(
    posts.map(async (post) => {
      const { Content } = await render(post);
      const body = await container.renderToString(Content);
      const { image, alt } = post.data.coverImage;
      const cover = await getImage({ src: image as ImageMetadata });
      const tags = post.data.tags.map((t) => `<em>#${t}</em>`).join(', ');

      const html =
        `<p><img src="${cover.src}" alt="${alt.replaceAll('"', '&quot;')}" /></p>` +
        (tags ? `<p><strong>Etiquetas:</strong> ${tags}</p><hr />` : '') +
        body;

      return {
        link: new URL(`/blog/${getPostSlug(post)}`, site).href,
        title: post.data.title,
        description: post.data.description,
        // Convierte las rutas internas en absolutas
        content: html.replace(/(src|href)="\/(?!\/)/g, `$1="${site.origin}/`),
        author: post.data.author || siteConfig.autor,
        pubDate: post.data.pubDate,
        categories: post.data.tags,
        /* Desactivado: duplicaba la portada en algunos lectores
        enclosure: {
          url: new URL(cover.src, site).href,
          length: 0, // tamaño desconocido al generar el feed
          type: getMimeType(cover.src),
        },
        */
      };
    }),
  );
}