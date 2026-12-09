import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { canonicalUrl } from './site/siteConfig';

export default function useCanonicalUrl() {
  const { pathname } = useLocation();
  useEffect(() => {
    const link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]') ?? document.createElement('link');
    link.rel = 'canonical'; link.href = canonicalUrl(pathname);
    if (!link.isConnected) document.head.appendChild(link);
  }, [pathname]);
}
