import { useEffect } from 'react';
import { SITE_NAME, SITE_URL } from '../utils/site';

interface SEOProps {
  title: string;
  description: string;
  /** サイト内のパス（例: /docs/screact） */
  path: string;
  type?: 'website' | 'article' | 'profile';
  /** 構造化データ（JSON-LD） */
  jsonLd?: Record<string, unknown>;
}

const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
  let tag = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`
  );
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
};

/**
 * ページごとのタイトル、説明、正規URL、OGP、構造化データを設定する
 */
const SEO = ({
  title,
  description,
  path,
  type = 'website',
  jsonLd,
}: SEOProps) => {
  useEffect(() => {
    const url = `${SITE_URL}${path}`;
    const fullTitle = title === SITE_NAME ? title : `${title} | ${SITE_NAME}`;

    document.title = fullTitle;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:site_name', SITE_NAME);
    setMeta('property', 'og:locale', 'ja_JP');
    setMeta('property', 'og:image', `${SITE_URL}/assets/icons/logo.png`);
    setMeta('name', 'twitter:card', 'summary');

    let canonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    const scriptId = 'page-json-ld';
    document.getElementById(scriptId)?.remove();
    if (jsonLd) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }
  }, [title, description, path, type, jsonLd]);

  return null;
};

export default SEO;
