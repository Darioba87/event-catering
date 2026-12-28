import { resolve } from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import tailwindcss from '@tailwindcss/vite'

const pages = {
  '/': { image: 'wagen', alt: 'Imbisswagen von Event Catering Münster', width: 1200, height: 683 },
  '/imbisswagen/': { name: 'Imbisswagen', image: 'imbisswagen', alt: 'Küchentheke im Imbisswagen von Pommes Män', width: 1200, height: 675 },
  '/eiswagen-softeis/': { name: 'Eiswagen & Softeis', image: 'eiswagen', alt: 'Nostalgischer Eiswagen mit Baldachin', width: 500, height: 333 },
}

function readPublicUrl(value) {
  const url = URL.parse(value ?? '')
  if (!url || url.protocol !== 'https:' || url.href !== `${url.origin}/`) {
    throw new Error('PUBLIC_SITE_URL must be an HTTPS origin, e.g. https://event-catering-muenster.de/.')
  }
  return url.href
}

function searchMetadata(siteUrl) {
  return {
    name: 'catering-search-metadata',
    apply: 'build',
    transformIndexHtml(html, context) {
      if (!siteUrl) return html

      const path = context.path.replace(/index\.html$/, '')
      const page = pages[path]
      if (!page) return html
      const canonical = new URL(path, siteUrl).href
      const imageUrl = new URL(`bilder/${page.image}.webp`, siteUrl).href

      const business = {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        '@id': `${siteUrl}#event-catering-muenster`,
        name: 'Event Catering Münster',
        description: 'Mobiles Catering mit Imbisswagen, nostalgischem Eiswagen und Softeis in Münster und im Münsterland.',
        url: siteUrl,
        image: imageUrl,
        telephone: '+492516207068',
        email: 'info@event-catering-muenster.de',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Ostenbree 1',
          postalCode: '48157',
          addressLocality: 'Münster',
          addressCountry: 'DE',
        },
        areaServed: ['Münster', 'Münsterland'],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Mobiles Catering',
          itemListElement: Object.entries(pages)
            .filter(([, service]) => service.name)
            .map(([url, { name }]) => ({
              '@type': 'Offer',
              itemOffered: { '@type': 'Service', name, url: new URL(url, siteUrl).href },
            })),
        },
      }

      return {
        html: html.replace('<meta name="robots" content="noindex">', '<meta name="robots" content="max-image-preview:large">'),
        tags: [
          { tag: 'link', attrs: { rel: 'canonical', href: canonical } },
          { tag: 'meta', attrs: { property: 'og:url', content: canonical } },
          { tag: 'meta', attrs: { property: 'og:image', content: imageUrl } },
          { tag: 'meta', attrs: { property: 'og:image:alt', content: page.alt } },
          { tag: 'meta', attrs: { property: 'og:image:width', content: String(page.width) } },
          { tag: 'meta', attrs: { property: 'og:image:height', content: String(page.height) } },
          { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
          ...(path === '/' ? [{ tag: 'script', attrs: { type: 'application/ld+json' }, children: JSON.stringify(business) }] : []),
        ].map((tag) => ({ ...tag, injectTo: 'head' })),
      }
    },
    generateBundle() {
      const sitemapNotice = siteUrl ? `\nSitemap: ${siteUrl}sitemap.xml\n` : ''
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nDisallow:\n${sitemapNotice}`,
      })

      if (siteUrl) {
        const urls = Object.keys(pages).map((path) => `  <url><loc>${new URL(path, siteUrl).href}</loc></url>`).join('\n')
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
        })
      }
    },
  }
}

export default defineConfig(({ command, mode }) => {
  const publish = command === 'build' && mode === 'publish'
  const siteUrl = publish ? readPublicUrl(loadEnv(mode, process.cwd(), 'PUBLIC_').PUBLIC_SITE_URL) : undefined

  const input = Object.keys(pages).map((path) => resolve(import.meta.dirname, `.${path}index.html`))

  return {
    build: { rolldownOptions: { input } },
    plugins: [tailwindcss(), searchMetadata(siteUrl)],
  }
})
