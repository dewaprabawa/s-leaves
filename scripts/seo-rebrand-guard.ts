/**
 * Freeze the indexed SEO contract during a visual rebrand.
 *
 * Design files (components, CSS, images) can change. This check fails when a
 * slug, SERP title, meta description, H1 source, canonical host, sitemap URL,
 * robots rule, or internal link label/href drifts from scripts/seo-rebrand-baseline.json.
 *
 * Refresh only after an intentional SEO edit:
 *   npm run seo:guard -- --write
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { BLOG_POSTS } from '../src/data/blog'
import { PLANNERS } from '../src/data/planners'
import { SEO_FOOTER_HEADING, SEO_FOOTER_LINKS } from '../src/data/seoFooterLinks'
import { TOURS } from '../src/data/tours'
import { buildSitemapEntries } from '../src/lib/sitemapEntries'
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  OG_DESCRIPTION,
  OG_TITLE,
  SITE_NAME,
  SITE_NAV_LINKS,
  SITE_URL,
  buildOrganizationSchema,
  buildWebsiteSchema,
} from '../src/lib/seo'
import robots from '../src/app/robots'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const baselinePath = join(root, 'scripts', 'seo-rebrand-baseline.json')

function extractLabeledHrefs(file: string): { href: string; label: string }[] {
  const source = readFileSync(join(root, file), 'utf8')
  const links: { href: string; label: string }[] = []
  for (const block of source.match(/\{[^{}]*\}/g) ?? []) {
    const href = block.match(/href:\s*["']([^"']+)["']/)
    const label = block.match(/label:\s*["']([^"']+)["']/)
    if (!href || !label) continue
    links.push({ href: href[1], label: label[1] })
  }
  return links
}

function snapshot() {
  const organization = buildOrganizationSchema()
  const website = buildWebsiteSchema()
  const robot = robots()

  const tours: Record<string, { title: string; serpTitle: string; description: string; heroAlt: string }> = {}
  for (const tour of TOURS) {
    tours[tour.slug] = {
      title: tour.title,
      serpTitle: tour.seoTitle ?? tour.title,
      description: tour.seoDescription ?? tour.shortDescription,
      heroAlt: tour.heroImage.alt,
    }
  }

  const blogs: Record<string, { title: string; serpTitle: string; description: string }> = {}
  for (const post of BLOG_POSTS) {
    blogs[post.slug] = {
      title: post.title,
      serpTitle: post.seoTitle ?? post.title,
      description: post.excerpt,
    }
  }

  const planners: Record<string, { h1: string; serpTitle: string; description: string }> = {}
  for (const planner of PLANNERS) {
    planners[planner.slug] = {
      h1: planner.h1,
      serpTitle: planner.seoTitle,
      description: planner.description,
    }
  }

  return {
    site: {
      url: SITE_URL,
      name: SITE_NAME,
      defaultTitle: DEFAULT_TITLE,
      defaultDescription: DEFAULT_DESCRIPTION,
      ogTitle: OG_TITLE,
      ogDescription: OG_DESCRIPTION,
      organizationName: organization.name,
      organizationDescription: organization.description,
      websiteDescription: website.description,
    },
    robots: {
      host: robot.host ?? null,
      sitemap: robot.sitemap ?? null,
      rules: robot.rules,
    },
    sitemapPaths: buildSitemapEntries()
      .map((entry) => entry.url.replace(SITE_URL, ''))
      .sort(),
    siteNav: SITE_NAV_LINKS.map((link) => ({ name: link.name, url: link.url })),
    seoFooter: {
      heading: SEO_FOOTER_HEADING,
      links: SEO_FOOTER_LINKS.map((link) => ({ label: link.label, href: link.href })),
    },
    headerNav: extractLabeledHrefs('src/components/HeaderNav.tsx'),
    layoutFooter: extractLabeledHrefs('src/app/(frontend)/layout.tsx'),
    tours,
    blogs,
    planners,
  }
}

function diffValues(expected: unknown, actual: unknown, path: string, out: string[]): void {
  if (Object.is(expected, actual)) return
  const expectedObject = expected !== null && typeof expected === 'object'
  const actualObject = actual !== null && typeof actual === 'object'
  if (!expectedObject || !actualObject) {
    out.push(`${path}\n  locked: ${JSON.stringify(expected)}\n  now:    ${JSON.stringify(actual)}`)
    return
  }
  if (Array.isArray(expected) || Array.isArray(actual)) {
    const left = Array.isArray(expected) ? expected : []
    const right = Array.isArray(actual) ? actual : []
    if (left.length !== right.length) {
      out.push(`${path}.length\n  locked: ${left.length}\n  now:    ${right.length}`)
    }
    const count = Math.max(left.length, right.length)
    for (let index = 0; index < count; index += 1) {
      diffValues(left[index], right[index], `${path}[${index}]`, out)
    }
    return
  }
  const left = expected as Record<string, unknown>
  const right = actual as Record<string, unknown>
  for (const key of new Set([...Object.keys(left), ...Object.keys(right)])) {
    diffValues(left[key], right[key], `${path}.${key}`, out)
  }
}

const current = snapshot()
const writing = process.argv.includes('--write')

if (writing) {
  writeFileSync(baselinePath, `${JSON.stringify(current, null, 2)}\n`)
  console.log(`Wrote SEO rebrand baseline (${Object.keys(current.tours).length} tours, ${Object.keys(current.blogs).length} articles, ${current.sitemapPaths.length} sitemap URLs).`)
  process.exit(0)
}

const locked = JSON.parse(readFileSync(baselinePath, 'utf8')) as ReturnType<typeof snapshot>
const changes: string[] = []
diffValues(locked, current, 'seo', changes)

if (changes.length === 0) {
  console.log(`SEO rebrand guard passed (${current.sitemapPaths.length} URLs unchanged).`)
  process.exit(0)
}

console.error(`SEO rebrand guard failed. ${changes.length} indexed field(s) changed.`)
console.error('A visual rebrand can change layout and CSS. These fields are what Google already ranks.')
console.error(changes.slice(0, 30).join('\n\n'))
if (changes.length > 30) console.error(`\n…and ${changes.length - 30} more.`)
console.error('\nIf this SEO edit is intentional, refresh the lock with: npm run seo:guard -- --write')
process.exit(1)
