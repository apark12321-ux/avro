import React, { useEffect } from 'react';

export interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogType?: string;
  ogUrl?: string;
  canonicalUrl?: string;
  robots?: string;
  structuredData?: Record<string, unknown> | Array<Record<string, unknown>>;
}

const DEFAULT_SEO = {
  title: 'AVRO — AI 수익화 왕초보 마스터 클래스 & 1:1 온보딩 컨설팅',
  description:
    '온라인 셀러, 얼굴 없는 유튜브·쇼츠, 블로그 애드센스까지. 왕초보도 첫 수익 구조를 완성하는 AI 기초 마스터 클래스와 1:1 밀착 온보딩 컨설팅을 제공합니다.',
  keywords:
    'AI 수익화, AI 부업, 온라인 셀러 AI, 스마트스토어 상세페이지 AI, AI 유튜브 쇼츠, 블로그 애드센스 AI, 왕초보 AI 클래스, 1:1 온보딩 컨설팅, AVRO, 에이브로',
  ogType: 'website',
  ogUrl: 'https://avro.co.kr',
  robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
};

export const DEFAULT_STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://avro.co.kr/#organization',
      name: 'AVRO',
      alternateName: '주식회사 에이브로',
      url: 'https://avro.co.kr',
      email: 'ceo@avro.co.kr',
      description:
        '온라인 셀러, 유튜버, 블로그 애드센스 등 왕초보를 위한 AI 수익 창출 기초 마스터 클래스 및 1:1 온보딩 컨설팅 교육 플랫폼',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '청라에메랄드로 99',
        addressLocality: '인천광역시 서구',
        addressRegion: '인천광역시',
        addressCountry: 'KR',
      },
    },
    {
      '@type': 'ProfessionalService',
      '@id': 'https://avro.co.kr/#service',
      name: 'AVRO AI 수익화 마스터 클래스 & 1:1 온보딩 컨설팅',
      description:
        '온라인 셀러(스마트스토어·쿠팡), 얼굴 없는 AI 유튜브·쇼츠, 구글 애드센스 SEO 블로그, 전자책·디지털 상품 왕초보 기초 마스터 클래스 및 1:1 초기 세팅 온보딩.',
      url: 'https://avro.co.kr',
      email: 'ceo@avro.co.kr',
      areaServed: 'KR',
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '19:00',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'AI 수익화 마스터 클래스 및 온보딩',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: '30초 AI 수익 트랙 진단 및 무료 온보딩 상담',
              description: '보유 시간과 성향에 맞춘 최적 AI 수익화 트랙 및 4주 로드맵 무료 진단',
            },
            price: '0',
            priceCurrency: 'KRW',
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: '온라인 셀러 · 유튜브 · 블로그 애드센스 왕초보 마스터 클래스',
              description: '계정·스토어 개설부터 AI 실전 프롬프트, 첫 상품·영상·포스팅 발행까지 3단계 커리큘럼',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: '1:1 밀착 온보딩 컨설팅',
              description: '화면 공유 기반 초기 도구 세팅, SEO·애드센스 승인 구조 점검, 4주 사후 피드백 지원',
            },
          },
        ],
      },
    },
  ],
};

function setMetaTag(attributeName: 'name' | 'property', attributeValue: string, content: string) {
  if (!content) return;
  let element = document.head.querySelector(`meta[${attributeName}="${attributeValue}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attributeName, attributeValue);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function setCanonicalLink(href: string) {
  if (!href) return;
  let element = document.head.querySelector('link[rel="canonical"]');
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'canonical');
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

function setJsonLdScript(data: Record<string, unknown> | Array<Record<string, unknown>>) {
  const scriptId = 'dynamic-seo-jsonld';
  let scriptElement = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!scriptElement) {
    scriptElement = document.createElement('script');
    scriptElement.id = scriptId;
    scriptElement.type = 'application/ld+json';
    document.head.appendChild(scriptElement);
  }
  scriptElement.textContent = JSON.stringify(data, null, 2);
}

export const SEO: React.FC<SEOProps> = ({
  title = DEFAULT_SEO.title,
  description = DEFAULT_SEO.description,
  keywords = DEFAULT_SEO.keywords,
  ogTitle,
  ogDescription,
  ogType = DEFAULT_SEO.ogType,
  ogUrl = DEFAULT_SEO.ogUrl,
  canonicalUrl = DEFAULT_SEO.ogUrl,
  robots = DEFAULT_SEO.robots,
  structuredData = DEFAULT_STRUCTURED_DATA,
}) => {
  useEffect(() => {
    document.title = title;

    setMetaTag('name', 'title', title);
    setMetaTag('name', 'description', description);
    setMetaTag('name', 'keywords', keywords);
    setMetaTag('name', 'robots', robots);

    setMetaTag('property', 'og:title', ogTitle || title);
    setMetaTag('property', 'og:description', ogDescription || description);
    setMetaTag('property', 'og:type', ogType);
    setMetaTag('property', 'og:url', ogUrl);

    setMetaTag('name', 'twitter:title', ogTitle || title);
    setMetaTag('name', 'twitter:description', ogDescription || description);

    if (canonicalUrl) {
      setCanonicalLink(canonicalUrl);
    }

    if (structuredData) {
      setJsonLdScript(structuredData);
    }
  }, [
    title,
    description,
    keywords,
    ogTitle,
    ogDescription,
    ogType,
    ogUrl,
    canonicalUrl,
    robots,
    structuredData,
  ]);

  return null;
};

export default SEO;
