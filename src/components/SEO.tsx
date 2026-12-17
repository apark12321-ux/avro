import React, { useEffect } from 'react';

export interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogType?: string;
  ogUrl?: string;
  ogImage?: string;
  canonicalUrl?: string;
  robots?: string;
  structuredData?: Record<string, unknown> | Array<Record<string, unknown>>;
}

const DEFAULT_SEO = {
  title: 'AVRO — AI 전문 기획 · 제작 · 개발 회사',
  description:
    'AI 기획·에이전트 개발부터 웹사이트·관리자 어드민(CMS) 구축, AI 유튜브 온보딩, 플랫폼 QA까지 바로 쓰는 결과를 만드는 주식회사 에이브로(AVRO).',
  keywords:
    'AVRO, 에이브로, 주식회사 에이브로, AI 기획, AI 개발, AI 에이전트, RAG, 웹사이트 제작, 어드민 개발, CMS, AI 유튜브 온보딩, 플랫폼 QA, 이러닝 플랫폼',
  ogType: 'website',
  ogUrl: 'https://www.avro.co.kr/',
  ogImage: 'https://www.avro.co.kr/videos/avro-hero-poster.jpg',
  robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
};

export const DEFAULT_STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': 'https://www.avro.co.kr/#organization',
      name: 'AVRO',
      alternateName: '주식회사 에이브로',
      legalName: '주식회사 에이브로',
      disambiguatingDescription:
        '한국의 AI 전문 기획·제작·개발 기업. Apache Avro 데이터 직렬화 프레임워크와는 무관하다.',
      foundingDate: '2016-07-15',
      url: 'https://www.avro.co.kr/',
      logo: 'https://www.avro.co.kr/favicon.svg',
      image: 'https://www.avro.co.kr/videos/avro-hero-poster.jpg',
      email: 'ceo@avro.co.kr',
      description:
        '2016년 설립. AI 전문 기획·제작·개발부터 웹사이트·어드민 구축, AI 유튜브 온보딩, 플랫폼 QA까지 바로 쓰는 결과를 만드는 주식회사 에이브로입니다.',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '청라에메랄드로 99',
        addressLocality: '인천광역시 서구',
        addressRegion: '인천광역시',
        addressCountry: 'KR',
      },
      geo: { '@type': 'GeoCoordinates', latitude: 37.5342, longitude: 126.6534 },
      areaServed: 'KR',
      knowsAbout: ['AI 기획', 'AI 에이전트', 'RAG', '웹사이트 제작', '어드민 개발', 'CMS', 'AI 유튜브 온보딩', '플랫폼 QA', '이러닝 플랫폼'],
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '19:00',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'AVRO 핵심 솔루션',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AI 기획 · 에이전트 개발', description: 'AI 서비스 기획, 문서·PDF·수식 변환 파이프라인, RAG 사내 검색·상담 자동화 에이전트 개발' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: '웹사이트 · 어드민 개발', description: '기업·브랜드·학원 반응형 웹사이트와 맞춤형 관리자 어드민(CMS) 구축, SEO 세팅과 고객 명의 이관' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AI 유튜브 온보딩', description: '채널 개설·브랜딩 세팅, AI 대본·썸네일·자막 워크플로우, 1:1 온보딩 코칭' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: '플랫폼 QA · 기술 최적화', description: 'AI 디지털교과서·웹 정밀 QA, 색인·구조화 데이터 세팅, Core Web Vitals 최적화와 장기 유지관리' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: '프로젝트 턴키 의뢰', description: 'AI 기획부터 UX/UI, 웹·어드민 개발, AI·유튜브 연동, 정밀 QA 오픈과 운영 이관까지 전담팀 수행' } },
        ],
      },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.avro.co.kr/#website',
      url: 'https://www.avro.co.kr/',
      name: 'AVRO',
      alternateName: '주식회사 에이브로',
      inLanguage: 'ko-KR',
      publisher: { '@id': 'https://www.avro.co.kr/#organization' },
    },
    {
      '@type': 'WebPage',
      '@id': 'https://www.avro.co.kr/#webpage',
      url: 'https://www.avro.co.kr/',
      name: 'AVRO — AI 전문 기획 · 제작 · 개발 회사',
      inLanguage: 'ko-KR',
      isPartOf: { '@id': 'https://www.avro.co.kr/#website' },
      about: { '@id': 'https://www.avro.co.kr/#organization' },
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
  ogImage = DEFAULT_SEO.ogImage,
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
    setMetaTag('property', 'og:image', ogImage);
    setMetaTag('property', 'og:site_name', 'AVRO');
    setMetaTag('property', 'og:locale', 'ko_KR');

    setMetaTag('name', 'twitter:title', ogTitle || title);
    setMetaTag('name', 'twitter:description', ogDescription || description);
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:image', ogImage);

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
    ogImage,
    canonicalUrl,
    robots,
    structuredData,
  ]);

  return null;
};

export default SEO;
