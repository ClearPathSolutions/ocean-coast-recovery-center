/**
 * Descriptive link text for bare-URL citations in a post's References list
 * (Semrush "links with non-descriptive anchor text").
 *
 * Inside a references item (`<li id="refN">`), a link whose visible text is
 * just its own href (ignoring a trailing slash) is rewritten so the citation
 * text that precedes it becomes the link text, and the " - https://…" tail is
 * dropped:
 *
 *   <li id="ref2"><p>NIDA. Supporting research… - <a href="https://nida.nih.gov">https://nida.nih.gov</a></p></li>
 *   <li id="ref2"><p><a href="https://nida.nih.gov">NIDA. Supporting research…</a></p></li>
 *
 * With no citation text in front of it, the link text becomes the bare domain
 * (e.g. "samhsa.gov"). The <a> tag itself (href, rel, target) and the <li id>
 * are kept byte-for-byte, so in-text [n] anchors keep working. Links outside
 * references items, and reference links that already have descriptive text,
 * are not touched. String-level and conservative, like lib/clarionHtml.ts.
 */

function decode(s: string): string {
  return s
    .replace(/&#(\d+);/g, (_, n: string) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n: string) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&nbsp;/gi, " ")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&amp;/gi, "&");
}

const sameUrl = (a: string, b: string) =>
  decode(a).trim().replace(/\/+$/, "").toLowerCase() === decode(b).trim().replace(/\/+$/, "").toLowerCase();

function hrefOf(attrs: string): string | null {
  const m = attrs.match(/\shref\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+))/i);
  return m ? (m[2] ?? m[3] ?? m[4] ?? "") : null;
}

function domainOf(href: string): string {
  try {
    return new URL(decode(href)).hostname.replace(/^www\./i, "");
  } catch {
    return decode(href).replace(/^https?:\/\//i, "").replace(/^www\./i, "").split(/[/?#]/)[0];
  }
}

const textOf = (html: string) => decode(html.replace(/<[^>]*>/g, "")).replace(/\s+/g, " ").trim();

/** A trailing " - ", " – " or " — " separator, plus any whitespace. */
const TRAILING_SEP = /\s*(?:[-–—]|&ndash;|&mdash;|&#8211;|&#8212;)\s*$/i;

function fixItem(inner: string): string {
  let out = inner;
  const linkRe = /<a\b([^>]*)>([\s\S]*?)<\/a\s*>/gi;
  let m: RegExpExecArray | null;
  while ((m = linkRe.exec(out))) {
    const [whole, attrs, text] = m;
    const href = hrefOf(attrs);
    if (!href || !/^https?:/i.test(href.trim()) || /<[^>]+>/.test(text) || !sameUrl(text, href)) continue;

    // Citation text: whatever precedes the link inside its own block (after
    // the last opening <p>/<li>/<div>/<span> or the previous </a>), minus the
    // trailing " - " separator.
    const before = out.slice(0, m.index);
    const lastClose = before.toLowerCase().lastIndexOf("</a>");
    const opens = [...before.matchAll(/<(?:p|li|div|span)\b[^>]*>/gi)].map((o) => o.index! + o[0].length);
    const blockStart = Math.max(lastClose >= 0 ? lastClose + 4 : 0, ...opens);
    const lead = before.slice(blockStart);
    const citation = lead.replace(TRAILING_SEP, "").trim();
    const tag = `<a${attrs}>`;

    const replacement = textOf(citation)
      ? `${lead.match(/^\s*/)![0]}${tag}${citation}</a>`
      : `${lead.replace(TRAILING_SEP, "")}${tag}${domainOf(href)}</a>`;
    out = out.slice(0, blockStart) + replacement + out.slice(m.index + whole.length);
    linkRe.lastIndex = blockStart + replacement.length;
  }
  return out;
}

/** Apply the rewrite to every `<li id="refN">` in a post body. */
export function fixReferenceLinks(html: string): string {
  return html.replace(
    /(<li\b[^>]*\sid\s*=\s*["']?ref\d+["']?[^>]*>)([\s\S]*?)(<\/li\s*>)/gi,
    (_whole: string, open: string, inner: string, close: string) => open + fixItem(inner) + close
  );
}
