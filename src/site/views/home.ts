// /: what the site is for, the search box, popular topics, every list by category, and the items named by the most lists.
import type { Db, ListRow } from '../db.js';
import { html, raw, type Html } from '../html.js';
import { EMPTY_ITEMS, encodeParam, serialiseItems } from '../query.js';
import { categoryName, entries, link, listEntries, popularCategories, searchBox, webSite } from './components.js';
import type { Ctx } from './context.js';
import { itemsNoindex } from './items.js';
import { layout } from './layout.js';
import { page, type ViewResult } from './result.js';
import { homeSummary } from './sentences.js';
import { shareRow } from './share.js';
import { isoDay } from '../i18n/format.js';

/** A category's lists in the index's order, as one run of names; a subcategory's label before its lists. */
function categoryLists(ctx: Ctx, lists: readonly ListRow[]): Html {
  const href = (l: ListRow): string => ctx.loc.href(`/lists/${l.slug}`);
  const out: Html[] = [];
  let parent: string | null = null;
  for (const l of lists) {
    if (l.subcategory === null) {
      parent = l.name;
      out.push(html`<li><a href="${href(l)}" translate="no">${l.name}</a></li>`);
      continue;
    }
    if (l.subcategory !== parent) {
      parent = l.subcategory;
      out.push(html`<li class="sub" translate="no">${l.subcategory}:</li>`);
    }
    out.push(html`<li><a href="${href(l)}" translate="no">${l.name}</a></li>`);
  }
  return html`<ul class="run">${out}</ul>`;
}

export { webSite } from './components.js';

/** Lists shown under "Start here". */
const START_HERE = 8;
/** Categories shown under "Popular topics": the ones with the most lists. */
const POPULAR = 6;
/** Lists whose names are offered as searches under the search box. */
const TRY = 4;
/** A topic's sign, by its category's slug: the inside of a 24 by 24 drawing in lines. */
const SIGNS: Readonly<Record<string, string>> = {
  'front-end-development': '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/>',
  'programming-languages': '<path d="m8 7-5 5 5 5M16 7l5 5-5 5"/>',
  platforms: '<path d="m12 3 9 5-9 5-9-5zM3 13l9 5 9-5"/>',
  'computer-science': '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  'back-end-development': '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/>',
  security: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/>',
  databases: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  gaming: '<rect x="2" y="7" width="20" height="10" rx="5"/><path d="M7 10v4M5 12h4M16 12h.01"/>',
};
/** The sign of a topic that has none of its own: a page of lines. */
const SIGN = '<path d="M5 4h14v16H5zM9 8h6M9 12h6M9 16h3"/>';
/** Items named by the most lists, as rows. */
const MOST_NAMED = 8;

export async function homePage(ctx: Ctx, db: Db): Promise<ViewResult> {
  const { loc } = ctx;
  const m = loc.m;
  const byCat = new Map<number, ListRow[]>();
  for (const l of [...ctx.lists].sort((a, b) => a.position - b.position)) {
    const c = l.categoryId ?? 0;
    let a = byCat.get(c);
    if (!a) byCat.set(c, (a = []));
    a.push(l);
  }
  const c = ctx.meta.counts;
  const lists = c.lists ?? 0;
  const top = await db.itemsByIds(Array.from({ length: MOST_NAMED }, (_, i) => i + 1));
  const h1 = m.home.h1;
  // ctx.lists is in the order of stars.
  const start = ctx.lists.filter((l) => l.status !== 'unparsed').slice(0, START_HERE);
  /** The three lists of a category with the most stars, named under it when it is folded. */
  const peek = (catId: number): string =>
    loc.list(ctx.lists.filter((l) => l.categoryId === catId).slice(0, 3).map((l) => l.name));
  const langs = ctx.meta.top.langs.map(
    ([slug, label, n]) => html`<li><a href="${loc.href(`/items?lang=${encodeParam(slug)}`)}"><span translate="no">${label}</span> <span class="n">${loc.n(n)}</span></a></li>`,
  );
  const topics = popularCategories(ctx, POPULAR).map(
    (cat) => html`<li><a href="${loc.href(`/lists?category=${cat.slug}`)}"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">${raw(SIGNS[cat.slug] ?? SIGN)}</svg><b>${categoryName(loc, cat)}</b><span>${loc.plural(m.count.lists, cat.listCount)}</span></a></li>`,
  );
  const tries = start.slice(0, TRY).map((l) => html`<a class="chip" translate="no" rel="nofollow" href="${loc.href(`/search?q=${encodeParam(l.name)}`)}">${l.name}</a>`);
  const twoOrMore = { ...EMPTY_ITEMS, in: 2 };
  const summary = homeSummary(ctx);
  const head = { route: 'home' as const, title: h1, headTitle: loc.t(m.meta.home.title, { site: ctx.siteName }), canonical: '/' };
  const main = html`<div class="home">
<header class="hero">
<h1>${h1}</h1>
<p class="lede">${summary.html}</p>
${searchBox(loc, null)}
${tries.length > 0 ? html`<p class="try"><span>${m.home.tryThese}</span> ${tries}</p>` : ''}
</header>
${topics.length > 0 ? html`<h2 class="label">${m.home.popularTopics}</h2>
<ul class="tiles">${topics}</ul>` : ''}
${langs.length > 0 ? html`<h2 class="label">${m.home.browseByLanguage}</h2>
<ul class="run langs-run">${langs}<li>${link(loc, '/items', m.home.allProjects, { cls: 'all' })}</li></ul>` : ''}
<h2>${m.home.startHere}</h2>
${listEntries(ctx, start, { cards: true })}
<p class="more">${link(loc, '/lists', loc.plural(m.home.allLists, lists))}</p>
<h2>${m.home.mostNamed}</h2>
${entries(ctx, top, { topics: true })}
<p class="more">${link(loc, `/items${serialiseItems(twoOrMore)}`, m.home.namedByTwo, itemsNoindex(twoOrMore) ? { rel: 'nofollow' } : {})}</p>
<h2>${m.home.byCategory}</h2>
<div class="categories">
${ctx.categories.map(
  (cat) => html`<details class="category" id="${cat.slug}"><summary><h3><a href="${loc.href(`/lists?category=${cat.slug}`)}">${categoryName(loc, cat)}</a> <span class="count">${loc.n(cat.listCount)}</span></h3><span class="peek" translate="no">${peek(cat.id)}</span></summary>
${categoryLists(ctx, byCat.get(cat.id) ?? [])}</details>`,
)}
</div>
${shareRow(ctx, head)}
</div>`;
  return page(
    layout(ctx, {
      ...head,
      description: loc.plural(m.meta.home.description, lists, { items: loc.n(c.items ?? 0) }),
      main,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          ...webSite(ctx),
          description: summary.text,
          dateModified: isoDay(ctx.dataDay),
          potentialAction: {
            '@type': 'SearchAction',
            target: { '@type': 'EntryPoint', urlTemplate: `${ctx.origin}${loc.prefix}/search?q={search_term_string}` },
            'query-input': 'required name=search_term_string',
          },
        },
      ],
    }),
  );
}
