import { canonicalUrl, SITE_DESCRIPTION } from './siteConfig';
import { Children, isValidElement, useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';

const DESCRIPTION = SITE_DESCRIPTION;

/** React owns the active page metadata and removes it when that page unmounts. */
export default function PageMetadata({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  useEffect(() => {
    // Static route shells serve crawlers; React owns metadata after mounting.
    document.querySelectorAll('[data-static-metadata]').forEach(node => node.remove());
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')?.content ?? DESCRIPTION;
    const canonical = canonicalUrl(pathname);
    for (const [selector, content] of [
      ['meta[property="og:title"]', document.title], ['meta[name="twitter:title"]', document.title],
      ['meta[property="og:description"]', description], ['meta[name="twitter:description"]', description],
      ['meta[property="og:url"]', canonical],
      ['meta[name="twitter:url"]', canonical],
    ]) document.querySelector<HTMLMetaElement>(selector)?.setAttribute('content', content);
  }, [children, pathname]);
  const hasDescription = Children.toArray(children).some(child =>
    isValidElement<{ name?: string }>(child) && child.type === 'meta' && child.props.name === 'description');
  return <>{children}{!hasDescription && <meta name="description" content={DESCRIPTION} />}</>;
}
