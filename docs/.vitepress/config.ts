import { defineConfig } from 'vitepress'
import type { HeadConfig } from 'vitepress'
import { katex } from '@mdit/plugin-katex'

const SITE = 'https://luowenpeng.com'
const SITE_NAME = 'Wenpeng LUO'
const SITE_TAGLINE = '诚意正心·修身齐家'
const SITE_DESC = '雒文鹏的个人博客 — 诚意正心·修身齐家。学习心得、工作积累、代码项目与类比修辞收集。'
const OG_IMAGE = `${SITE}/og-image.png`

// 页面 URL：与 cleanUrls 一致（无 .html 后缀），中文路径按段编码
function pageUrl(relativePath: string): string {
  if (relativePath === 'index.md') return `${SITE}/`
  const path = relativePath
    .replace(/\.md$/, '')
    .split('/')
    .map(encodeURIComponent)
    .join('/')
  return `${SITE}/${path}`
}

// 旧 Docsify 链接兼容：#/docs/xxx → /xxx（注入到 <head>，早于路由初始化执行）
const legacyHashRedirect = `
(function () {
  var h = location.hash || '';
  if (h.indexOf('#/') !== 0) return;
  var p = h.slice(2);
  if (p === '' || p === 'README' || p === 'README.md') { location.replace('/'); return; }
  if (p.indexOf('docs/') === 0) p = p.slice(5);
  p = p.replace(/\\.md$/, '').replace(/\\/$/, '');
  if (p === '' || p === 'README') { location.replace('/'); return; }
  location.replace('/' + p);
})();
`

export default defineConfig({
  lang: 'zh-CN',
  title: SITE_NAME,
  description: SITE_DESC,
  cleanUrls: true,
  lastUpdated: true,
  // sitemap 构建时自动生成（含 lastmod，依赖完整 git 历史）——替代手写 public/sitemap.xml
  sitemap: {
    hostname: SITE,
    transformItems(items) {
      // public/ 独立页不在 VitePress 路由表内，手动追加
      items.push(
        { url: `${SITE}/analogy-collection.html`, changefreq: 'weekly' },
        { url: `${SITE}/btc-price-history.html`, changefreq: 'monthly' },
        { url: `${SITE}/metro-regulation-diff-2018-2026.html`, changefreq: 'monthly' },
        { url: `${SITE}/xa-metro-passenger-flow.html`, changefreq: 'daily' },
        { url: `${SITE}/cq-metro-passenger-flow.html`, changefreq: 'daily' },
        { url: `${SITE}/nj-metro-passenger-flow.html`, changefreq: 'daily' },
        { url: `${SITE}/zz-metro-passenger-flow.html`, changefreq: 'daily' },
        { url: `${SITE}/hf-metro-passenger-flow.html`, changefreq: 'daily' },
        { url: `${SITE}/bj-metro-passenger-flow.html`, changefreq: 'daily' },
      )
      return items
    },
  },
  // 按页生成 OG / Twitter 卡片：全局 head 写死会让所有文章分享出去都显示站点标题
  transformHead({ pageData }) {
    const fm = pageData.frontmatter
    const isHome = pageData.relativePath === 'index.md'
    const url = pageUrl(pageData.relativePath)
    const title = fm.title
      ? `${fm.title} | ${SITE_NAME}`
      : `${SITE_NAME} — ${SITE_TAGLINE}`
    const description = fm.description || SITE_DESC

    const tags: HeadConfig[] = [
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:type', content: isHome ? 'website' : 'article' }],
      ['meta', { property: 'og:site_name', content: SITE_NAME }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'og:image', content: OG_IMAGE }],
      ['meta', { property: 'og:locale', content: 'zh_CN' }],
      ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: description }],
      ['meta', { name: 'twitter:image', content: OG_IMAGE }],
    ]
    if (!isHome && fm.date) {
      tags.push(['meta', { property: 'article:published_time', content: String(fm.date) }])
    }
    return tags
  },
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    // RSS 自动发现：阅读器/浏览器可自动识别订阅源，无需用户手动找页脚链接
    ['link', { rel: 'alternate', type: 'application/rss+xml', href: '/feed.xml', title: 'Wenpeng LUO · RSS' }],
    // 字体：Inter（正文 UI）+ Noto Serif SC（中文标题衬线），国内镜像
    ['link', { rel: 'preconnect', href: 'https://fonts.loli.net' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.loli.net/css2?family=Inter:wght@400;500;600&family=Noto+Serif+SC:wght@500;600;700&display=swap' }],
    // GoatCounter 访问统计（免费、无 Cookie、不采集个人信息）
    ['script', { 'data-goatcounter': 'https://luowp.goatcounter.com/count', async: true, src: 'https://gc.zgo.at/count.js' }],
    // 侧边栏自定义宽度预恢复（先于首帧执行，避免布局闪烁）
    ['script', {}, `(function(){try{var w=parseFloat(localStorage.getItem('vp-sidebar-width'));if(!isNaN(w)){w=Math.min(480,Math.max(200,w));document.documentElement.style.setProperty('--vp-sidebar-width',w+'px');}}catch(e){}})();`],
    // 旧 Docsify hash 链接重定向
    ['script', {}, legacyHashRedirect],
  ],
  markdown: {
    config(md) {
      md.use(katex)
    },
  },
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      {
        text: '文章',
        items: [
          { text: '高考加油站', link: '/topics/高考加油站' },
          { text: 'AI 自习室', link: '/topics/AI自习室' },
          { text: '运动健身房', link: '/topics/运动健身房' },
          { text: '进化研讨屋', link: '/topics/进化研讨屋' },
          { text: '其他', link: '/topics/其他' },
        ],
      },
      { text: '城轨周报', link: '/metro-weekly/城轨周报-2026-052' },
      // 独立静态页（public/ 产物）不在 VitePress 路由表内，必须用完整 URL 绕过 SPA 路由，否则点击 404
      { text: '类比修辞库', link: 'https://luowenpeng.com/analogy-collection.html' },
      { text: '法规对照', link: 'https://luowenpeng.com/metro-regulation-diff-2018-2026.html' },
      { text: '比特币走势', link: 'https://luowenpeng.com/btc-price-history.html' },
      {
        text: '客流数据',
        items: [
          { text: '西安地铁客流', link: 'https://luowenpeng.com/xa-metro-passenger-flow.html' },
          { text: '重庆轨道客流', link: 'https://luowenpeng.com/cq-metro-passenger-flow.html' },
          { text: '南京地铁客流', link: 'https://luowenpeng.com/nj-metro-passenger-flow.html' },
          { text: '郑州地铁客流', link: 'https://luowenpeng.com/zz-metro-passenger-flow.html' },
          { text: '合肥轨道客流', link: 'https://luowenpeng.com/hf-metro-passenger-flow.html' },
          { text: '北京轨道客流', link: 'https://luowenpeng.com/bj-metro-passenger-flow.html' },
        ],
      },
      { text: '关于', link: '/about' },
    ],
    sidebar: {
      '/': [
        // 📝 文章：五个专题子层级；条目编号按发布日期在各板块内从 1 递增，展示顺序同为旧→新（递增）
        {
          text: '📝 文章',
          collapsed: false,
          items: [
            {
              text: '高考加油站',
              link: '/topics/高考加油站',
              collapsed: true,
              items: [
                // AlwaysAWay：系列信件主线（收原编号 1/2/3/4/6/7/9/10/11/12/13，按发布日期重排 01~11）
                {
                  text: 'AlwaysAWay',
                  collapsed: true,
                  items: [
                    { text: '01 · 写在高考备考前：给你们的一封信', link: '/写在高考备考前-给你们的一封信' },
                    { text: '02 · 高考考什么？从规则开始了解它', link: '/高考考什么-从规则开始了解它' },
                    { text: '03 · 拿今年高考真题给自己做个体检', link: '/拿今年高考真题给自己做个体检-暑假模拟与复盘' },
                    { text: '04 · 数学的真相：直觉比逻辑更重要', link: '/Bessis数学方法论-高考应用指南' },
                    { text: '05 · 高考备考计划：从诊断到行动表', link: '/高考备考计划-把诊断报告变成行动表' },
                    { text: '06 · 甘肃 2025 年一分一段分析', link: '/甘肃省2025年高考分数一分一段深度分析及备考启示' },
                    { text: '07 · 甘肃物理类一分一段三年分析', link: '/甘肃省2024-2026年高考一分一段深度分析' },
                    { text: '08 · 甘肃历史类一分一段三年分析', link: '/甘肃省2024-2026年新高考历史类一分一段深度分析' },
                    { text: '09 · 高二期末诊断：英语 88.5 分是短板', link: '/给准高三外甥的高二期末考试诊断-英语88.5分是短板' },
                    { text: '10 · 背单词 6 种记词法一次讲透', link: '/背单词背到abandon就想放弃-二舅6种记词法' },
                    { text: '11 · 新高考十年：全国卷从 5 套到 2 套', link: '/从5套到2套-新高考十年全国卷怎么变的' },
                  ],
                },
                // RouteLine：路线/方法论支线（收原编号 5、8，重排 01~02）
                {
                  text: 'RouteLine',
                  collapsed: true,
                  items: [
                    { text: '01 · 数学的真相·示例补充', link: '/Bessis数学方法论-示例补充' },
                    { text: '02 · 高考备考·与乐乐深度谈心手册', link: '/高考备考-与乐乐深度谈心手册' },
                  ],
                },
              ],
            },
            {
              text: 'AI 自习室',
              link: '/topics/AI自习室',
              collapsed: true,
              items: [
                { text: '01 · 人工智能课学习笔记 01：ChatGPT 是个 AMA 机器人', link: '/人工智能课学习笔记-01-ChatGPT是个AMA机器人' },
                { text: '02 · 人工智能课学习笔记 02：事实核查员机器人', link: '/人工智能课学习笔记-02-事实核查员机器人' },
                { text: '03 · 人工智能课学习笔记 03：翻译机器人', link: '/人工智能课学习笔记-03-翻译机器人' },
                { text: '04 · 人工智能课学习笔记 04：GPT-builder（递归）', link: '/人工智能课学习笔记-04-GPT-builder' },
              ],
            },
            {
              text: '运动健身房',
              link: '/topics/运动健身房',
              collapsed: true,
              items: [
                { text: '01 · 把减脂当课题做：一年计划制定与启动总结', link: '/把减脂当课题做-科学减脂一年计划制定与启动总结' },
                { text: '02 · 把肌肉当课题做：训练方案从提问到定稿的全过程复盘', link: '/把肌肉当课题做-训练方案从提问到定稿的全过程复盘' },
              ],
            },
            {
              text: '进化研讨屋',
              link: '/topics/进化研讨屋',
              collapsed: true,
              items: [
                { text: '01 · 再读《定投》', link: '/re-read-Regular-Investment' },
              ],
            },
            {
              text: '其他',
              link: '/topics/其他',
              collapsed: true,
              items: [
                { text: '01 · 长江三角洲区域一体化发展规划纲要', link: '/The-Outline-of-the-Regional-Integration-and-Development-of-the-Yangtze-River-Delta' },
                { text: '02 · 翻译《Range》', link: '/translation-of-range' },
              ],
            },
          ],
        },
        // 🚇 城轨周报：按年份分子层级，条目统一「城轨周报·XXXX年第N期」（同年按期号递增）
        {
          text: '🚇 城轨周报',
          collapsed: false,
          items: [
            {
              text: '2026 年',
              collapsed: false,
              items: [
                { text: '城轨周报·2026年第36期', link: '/metro-weekly/城轨周报-2026-036' },
                { text: '城轨周报·2026年第37期', link: '/metro-weekly/城轨周报-2026-037' },
                { text: '城轨周报·2026年第38期', link: '/metro-weekly/城轨周报-2026-038' },
                { text: '城轨周报·2026年第39期', link: '/metro-weekly/城轨周报-2026-039' },
                { text: '城轨周报·2026年第40期', link: '/metro-weekly/城轨周报-2026-040' },
                { text: '城轨周报·2026年第41期', link: '/metro-weekly/城轨周报-2026-041' },
                { text: '城轨周报·2026年第42期', link: '/metro-weekly/城轨周报-2026-042' },
                { text: '城轨周报·2026年第43期', link: '/metro-weekly/城轨周报-2026-043' },
                { text: '城轨周报·2026年第44期', link: '/metro-weekly/城轨周报-2026-044' },
                { text: '城轨周报·2026年第45期', link: '/metro-weekly/城轨周报-2026-045' },
                { text: '城轨周报·2026年第46期', link: '/metro-weekly/城轨周报-2026-046' },
                { text: '城轨周报·2026年第47期', link: '/metro-weekly/城轨周报-2026-047' },
                { text: '城轨周报·2026年第48期', link: '/metro-weekly/城轨周报-2026-048' },
                { text: '城轨周报·2026年第49期', link: '/metro-weekly/城轨周报-2026-049' },
                { text: '城轨周报·2026年第50期', link: '/metro-weekly/城轨周报-2026-050' },
                { text: '城轨周报·2026年第51期', link: '/metro-weekly/城轨周报-2026-051' },
                { text: '城轨周报·2026年第52期', link: '/metro-weekly/城轨周报-2026-052' },
              ],
            },
          ],
        },
        // 💻 Code：技术/建站文章独立成组；编号规则同文章组（旧→新 1..N，展示同为递增）
        {
          text: '💻 Code',
          collapsed: false,
          items: [
            { text: '01 · 利用 GitHub 建立个人博客网站', link: '/create-my-github-page' },
            { text: '02 · 从 404 到 200：GitHub Pages 修复实战', link: '/fix-github-pages-404' },
            { text: '03 · 博客仓库评估报告 V1.0', link: '/blog-repo-evaluation-v1' },
            { text: '04 · 个人网站优化实录（2026-09）', link: '/博客优化总结-2026-09' },
            { text: '05 · 个人网站功能台账（Feature Ledger）', link: '/网站功能台账-Feature-Ledger' },
            { text: '06 · 个人网站修复实录（2026-10-27）', link: '/博客修复实录-2026-10-27' },
            { text: '07 · GitHub 凭据换新实录（2026-10-28）', link: '/GitHub凭据换新实录-2026-10-28' },
          ],
        },
      ],
    },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索', buttonAriaLabel: '搜索文档' },
          modal: {
            displayDetails: '显示详细列表',
            resetButtonTitle: '清除查询条件',
            backButtonTitle: '关闭搜索',
            noResultsText: '无法找到相关结果',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' },
          },
        },
      },
    },
    outline: { label: '本页目录', level: [2, 3] },
    docFooter: { prev: '上一篇', next: '下一篇' },
    returnToTopLabel: '回到顶部',
    externalLinkIcon: true,
    lastUpdated: { text: '最后更新' },
  },
})
