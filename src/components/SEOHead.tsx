import React from 'react';
import Head from '@docusaurus/Head';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
}

export default function SEOHead({
  title = '健身减肥完全指南 - 科学训练与饮食系统',
  description = '从健身小白到塑形进阶的全链路知识库，覆盖理论、饮食、训练与人群定制方案。6大模块、50+篇专题，科学可执行的减脂增肌路线图。',
  keywords = '健身,减肥,减脂,增肌,塑形,健身指南,减肥方法,科学健身,饮食计划,训练计划',
  image = 'https://docs.fitness.ninthfeast.com/img/social-card.svg',
  url = 'https://docs.fitness.ninthfeast.com',
  type = 'website',
}: SEOHeadProps) {
  return (
    <Head>
      {/* 基础 Meta 标签 */}
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content="健身减肥完全指南" />
      <meta property="og:locale" content="zh_CN" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* 作者和版权信息 */}
      <meta name="author" content="lhqs" />
      <meta name="contact" content="lhqs1314@gmail.com" />
      <link rel="author" href="mailto:lhqs1314@gmail.com" />

      {/* 移动端优化 */}
      <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />
      <meta name="mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="default" />

      {/* 搜索引擎优化 */}
      <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      <meta name="googlebot" content="index, follow" />
      <link rel="canonical" href={url} />
    </Head>
  );
}
