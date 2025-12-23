import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import SEOHead from '@site/src/components/SEOHead';

import styles from './index.module.css';

const modules = [
  {
    title: '理论基础',
    icon: '🧬',
    description: '从代谢、体测到目标设定，建立正确的减脂增肌逻辑。',
    color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
  {
    title: '饮食管理',
    icon: '🥗',
    description: '减脂、增肌、配比、补剂与模板，搭建可执行饮食框架。',
    color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  },
  {
    title: '训练体系',
    icon: '💪',
    description: '力量、有氧、HIIT、动作与计划，形成可复用训练路径。',
    color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  },
  {
    title: '部位塑形',
    icon: '🎯',
    description: '腹胸背肩手臂臀腿，全身细分训练与拉伸体态。',
    color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
  },
  {
    title: '人群方案',
    icon: '👥',
    description: '女性、男性、中年、学生党、上班族等差异化策略。',
    color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  },
  {
    title: '进阶专题',
    icon: '🚀',
    description: '平台期、恢复、心理建设、装备与工具全面覆盖。',
    color: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
  },
];

const features = [
  {
    title: '50+ 专业章节',
    description: '系统化覆盖健身减肥全领域知识',
    stat: '50+',
  },
  {
    title: '6 大核心模块',
    description: '从理论到实践的完整学习路径',
    stat: '6',
  },
  {
    title: '多场景适配',
    description: '8种人群的定制化解决方案',
    stat: '8+',
  },
];

const quickWins = [
  {
    title: '快速上手',
    description: '新手可在1周内建立科学认知',
    icon: '⚡',
  },
  {
    title: '实用模板',
    description: '饮食和训练计划可直接套用',
    icon: '📋',
  },
  {
    title: '持续更新',
    description: '根据最新研究不断优化内容',
    icon: '🔄',
  },
  {
    title: '避坑指南',
    description: '总结常见误区，少走弯路',
    icon: '🛡️',
  },
];

const steps = [
  {
    title: '起点校准',
    description: '从体测与目标入手，把“想瘦”变成可量化路径。',
  },
  {
    title: '饮食结构化',
    description: '用模板与配比替代“凭感觉”，建立稳定摄入。',
  },
  {
    title: '训练系统化',
    description: '按周期推进力量与有氧，持续复盘与调整。',
  },
  {
    title: '长期可持续',
    description: '心理、恢复与习惯一起管理，避免反弹。',
  },
];

const audience = [
  '健身小白',
  '产后恢复',
  '男性增肌',
  '女性塑形',
  '学生党',
  '上班族',
  '中年健身',
  '老年人',
];

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={styles.hero}>
      <div className={clsx('container', styles.heroGrid)}>
        <div className={styles.heroContent}>
          <div className={styles.eyebrow}>Fitness Handbook</div>
          <Heading as="h1" className={styles.heroTitle}>
            {siteConfig.title}
          </Heading>
          <p className={styles.heroSubtitle}>{siteConfig.tagline}</p>
          <div className={styles.heroActions}>
            <Link className="button button--primary" to="/docs/handbook/总览·健身减肥知识体系导航">
              开始阅读
            </Link>
            <Link className="button button--outline button--secondary" to="/docs/ops/批量导入与发布SOP">
              导入SOP
            </Link>
          </div>
          <div className={styles.heroStats}>
            <div>
              <strong>6</strong>
              <span>大模块</span>
            </div>
            <div>
              <strong>50</strong>
              <span>核心章节</span>
            </div>
            <div>
              <strong>多场景</strong>
              <span>适配人群</span>
            </div>
          </div>
        </div>
        <div className={styles.heroCard}>
          <div className={styles.cardHeader}>
            <span>知识地图</span>
            <span className={styles.cardTag}>循序渐进</span>
          </div>
          <ul className={styles.cardList}>
            <li>理论基础 → 饮食管理 → 训练体系</li>
            <li>部位塑形 → 人群方案 → 进阶专题</li>
            <li>每章配套模板与执行清单</li>
          </ul>
          <div className={styles.cardFooter}>
            <div>
              <p>建议节奏</p>
              <strong>每周 3-4 章</strong>
            </div>
            <div>
              <p>持续周期</p>
              <strong>8-12 周</strong>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.heroGlow} />
    </header>
  );
}

export default function Home(): ReactNode {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: '健身减肥完全指南',
    url: 'https://docs.fitness.ninthfeast.com',
    description: '从健身小白到塑形进阶的全链路知识库，覆盖理论、饮食、训练与人群定制方案。6大模块、50+篇专题，科学可执行的减脂增肌路线图。',
    author: {
      '@type': 'Person',
      name: 'lhqs',
      email: 'lhqs1314@gmail.com',
    },
    publisher: {
      '@type': 'Organization',
      name: '健身减肥完全指南',
      url: 'https://docs.fitness.ninthfeast.com',
    },
    inLanguage: 'zh-CN',
    keywords: '健身,减肥,减脂,增肌,塑形,健身指南,减肥方法,科学健身,饮食计划,训练计划,女性塑形,男性增肌,HIIT,有氧运动,力量训练',
    about: {
      '@type': 'Thing',
      name: '健身减肥知识',
      description: '提供科学的健身减肥知识，包括理论基础、饮食管理、训练体系、部位训练、特定人群方案和进阶专题。',
    },
  };

  return (
    <>
      <SEOHead
        title="健身减肥完全指南 - 科学训练与饮食系统 | 从小白到进阶的完整路线图"
        description="从健身小白到塑形进阶的全链路知识库，覆盖理论、饮食、训练与人群定制方案。6大模块、50+篇专题，科学可执行的减脂增肌路线图。适合女性塑形、男性增肌、产后恢复、上班族碎片化健身。作者：lhqs，联系：lhqs1314@gmail.com"
        keywords="健身,减肥,减脂,增肌,塑形,健身指南,减肥方法,科学健身,饮食计划,训练计划,女性塑形,男性增肌,HIIT,有氧运动,力量训练,营养配比,热量计算,体脂管理,产后恢复,上班族健身"
        url="https://docs.fitness.ninthfeast.com"
      />
      <Layout
        title="健身减肥完全指南"
        description="从健身小白到塑形进阶的全链路知识库，覆盖理论、饮食、训练与人群定制方案。">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{__html: JSON.stringify(structuredData)}}
        />
        <HomepageHeader />
        <main>
        {/* Features Statistics */}
        <section className={styles.featuresSection}>
          <div className="container">
            <div className={styles.featuresGrid}>
              {features.map((feature) => (
                <div key={feature.title} className={styles.featureCard}>
                  <div className={styles.featureStat}>{feature.stat}</div>
                  <Heading as="h3" className={styles.featureTitle}>{feature.title}</Heading>
                  <p className={styles.featureDesc}>{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Modules Grid */}
        <section className={styles.section}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <Heading as="h2" className={styles.sectionTitle}>
                六大模块构建完整闭环
              </Heading>
              <p className={styles.sectionIntro}>
                每个模块都是独立的行动清单，同时也是整体路径的一部分
              </p>
            </div>
            <div className={styles.cardGrid}>
              {modules.map((item, index) => (
                <article key={item.title} className={styles.moduleCard} style={{'--module-index': index} as React.CSSProperties}>
                  <div className={styles.moduleIcon} style={{background: item.color}}>
                    {item.icon}
                  </div>
                  <Heading as="h3" className={styles.moduleTitle}>{item.title}</Heading>
                  <p className={styles.moduleDesc}>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Wins */}
        <section className={styles.quickWinsSection}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <Heading as="h2" className={styles.sectionTitle}>
                为什么选择这个指南
              </Heading>
              <p className={styles.sectionIntro}>
                不只是理论知识，更是可以立即行动的实践方案
              </p>
            </div>
            <div className={styles.quickWinsGrid}>
              {quickWins.map((item) => (
                <div key={item.title} className={styles.quickWinCard}>
                  <div className={styles.quickWinIcon}>{item.icon}</div>
                  <Heading as="h4" className={styles.quickWinTitle}>{item.title}</Heading>
                  <p className={styles.quickWinDesc}>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.sectionAlt}>
          <div className="container">
            <div className={styles.split}>
              <div>
                <Heading as="h2" className={styles.sectionTitle}>
                  让路径更清晰的四步节奏
                </Heading>
                <p className={styles.sectionIntro}>
                  用系统替代激情，用方法替代焦虑，持续可执行才是答案。
                </p>
              </div>
              <div className={styles.steps}>
                {steps.map((item, index) => (
                  <div key={item.title} className={styles.stepItem}>
                    <span className={styles.stepIndex}>0{index + 1}</span>
                    <div>
                      <Heading as="h3">{item.title}</Heading>
                      <p>{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <Heading as="h2" className={styles.sectionTitle}>
                适配不同阶段与人群
              </Heading>
              <p className={styles.sectionIntro}>
                从新手到进阶，从女性塑形到中年健身，都有对应方案
              </p>
            </div>
            <div className={styles.pillGrid}>
              {audience.map((item) => (
                <span key={item} className={styles.pill}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className={styles.ctaSection}>
          <div className="container">
            <div className={styles.ctaCard}>
              <div className={styles.ctaContent}>
                <Heading as="h2" className={styles.ctaTitle}>
                  开始你的健身之旅
                </Heading>
                <p className={styles.ctaDescription}>
                  从今天开始，用科学的方法改变自己。系统化的知识体系，可执行的行动计划，陪你走向更好的自己。
                </p>
                <div className={styles.ctaActions}>
                  <Link className="button button--primary button--lg" to="/docs/handbook/总览·健身减肥知识体系导航">
                    立即开始学习
                  </Link>
                  <Link className="button button--outline button--secondary button--lg" to="/docs/handbook/新手小白入门路径">
                    新手入门指南
                  </Link>
                </div>
              </div>
              <div className={styles.ctaStats}>
                <div className={styles.ctaStat}>
                  <div className={styles.ctaStatNumber}>4-12</div>
                  <div className={styles.ctaStatLabel}>周见效</div>
                </div>
                <div className={styles.ctaStat}>
                  <div className={styles.ctaStatNumber}>100%</div>
                  <div className={styles.ctaStatLabel}>免费开放</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      </Layout>
    </>
  );
}
