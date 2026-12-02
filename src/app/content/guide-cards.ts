// Grid of guide cards (home page, guides index, tool pages). Translated pages only list the guides
// that exist in their language.

import type { IconName } from '../../ui/icons';
import { el, ic, type ElNode } from '../markup';
import { guideMeta, guidesIn, type GuideMeta } from '../seo/meta';
import type { Locale } from '../../i18n/locales';

export function guideCard(g: GuideMeta, headingTag = 'h3'): ElNode {
  return el(
    'a',
    { class: ['guide-card', g.accent], to: g.path },
    el('span', { class: 'guide-card-icon' }, ic(g.icon as IconName)),
    el('span', { class: 'guide-card-text' }, el(headingTag, { class: 'guide-card-title' }, g.label), el('span', { class: 'guide-card-desc' }, g.blurb)),
  );
}

/** Cards for the given guide slugs (all guides when omitted), two to a row on wide screens. */
export function guideCards(slugs?: string[], headingTag = 'h3', locale: Locale = 'en'): ElNode {
  const list = slugs ? slugs.map((s) => guideMeta(s, locale)).filter((g): g is GuideMeta => !!g) : guidesIn(locale);
  return el('div', { class: 'guide-grid' }, list.map((g) => guideCard(g, headingTag)));
}
