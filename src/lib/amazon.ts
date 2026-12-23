import { AMAZON } from '../site.config';

/**
 * Build an Amazon link with the Associates tag.
 * - With an ASIN (the 10-character product ID from the Amazon page), links to that product.
 * - Without one, links to an Amazon search, which is allowed and still earns.
 * Never add prices here: Amazon only allows prices that come from its own API.
 */
export function amazonUrl({ asin, search }: { asin?: string; search?: string }): string {
  const tag = encodeURIComponent(AMAZON.tag);
  if (asin && /^[A-Z0-9]{10}$/.test(asin)) {
    return `https://${AMAZON.domain}/dp/${asin}?tag=${tag}`;
  }
  const q = encodeURIComponent(search ?? '');
  return `https://${AMAZON.domain}/s?k=${q}&tag=${tag}`;
}

/** Link attributes Google and Amazon expect on paid links. */
export const affiliateRel = 'sponsored nofollow noopener';
