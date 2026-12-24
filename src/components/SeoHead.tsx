import { useEffect } from 'react';

interface SeoHeadProps {
  title: string;
  description: string;
  image?: string;
  type?: 'website' | 'profile';
  canonicalPath?: string;
  noIndex?: boolean;
  schema?: Record<string, unknown>;
}

const SITE_URL = 'https://janasheba.com';
const DEFAULT_IMAGE = 'https://lh3.googleusercontent.com/d/1v-fXCxZfyRfc7FoAfZdEsL9-TS0Qjdlb';

function upsertMeta(selector: string, attrName: 'name' | 'property', attrValue: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export default function SeoHead({
  title,
  description,
  image = DEFAULT_IMAGE,
  type = 'website',
  canonicalPath,
  noIndex = false,
  schema,
}: SeoHeadProps) {
  useEffect(() => {
    document.title = title;

    const rawPath = canonicalPath ?? window.location.pathname;
    const normalizedPath =
      rawPath === '/' || rawPath === ''
        ? '/'
        : `/${rawPath.replace(/^\/+|\/+$/g, '')}`;
    const canonicalUrl = `${SITE_URL}${normalizedPath}`;

    let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    upsertMeta('meta[name="robots"]', 'name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');
    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', type);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', image);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', image);

    const scriptId = 'route-jsonld-schema';
    const existingScript = document.getElementById(scriptId);
    if (existingScript) {
      existingScript.remove();
    }

    if (schema) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }

    return () => {
      const current = document.getElementById(scriptId);
      if (current) {
        current.remove();
      }
    };
  }, [title, description, image, type, canonicalPath, noIndex, schema]);

  return null;
}
