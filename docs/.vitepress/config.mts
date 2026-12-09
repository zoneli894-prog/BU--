import { defineConfig } from 'vitepress'

// 单一来源：修改 base 时只需改这里。
// 注意 VitePress 只会给 themeConfig 中的路径自动加 base，
// head 中的链接必须手动拼接，否则部署到子路径后会 404。
const base = '/BU--'

export default defineConfig({
  base,
  title: 'Brother Union',
  description: '始于三班，忠于整活 — 资阳中学高2024届3班 BU 野史与好汉档案馆',
  lang: 'zh-CN',
  head: [
    ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1.0' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}/favicon.svg` }],
    ['meta', { name: 'theme-color', content: '#1a2744' }],
    ['meta', { name: 'author', content: 'Brother Union' }],
    [
      'meta',
      {
        name: 'description',
        content: 'Brother Union（BU）官方网站 — 始于资阳中学高2024届3班，收录野史编年史、好汉表情包图鉴、顺哥圣旨与名场面纪事。联B抗梁，共拓边界。',
      },
    ],
    // og:url / og:image 必须是绝对地址，社交平台不会解析相对路径
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'Brother Union' }],
    ['meta', { property: 'og:title', content: 'Brother Union · 野史与好汉档案馆' }],
    [
      'meta',
      {
        property: 'og:description',
        content: '始于三班 · 忠于整活 · 联B抗梁 · 半胱氨酸重点关照对象。',
      },
    ],
    ['meta', { property: 'og:url', content: 'https://zoneli894-prog.github.io/BU--/' }],
    ['meta', { property: 'og:image', content: 'https://zoneli894-prog.github.io/BU--/logo.svg' }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
    ['script', { src: 'https://identity.netlify.com/v1/netlify-identity-widget.js' }],
  ],
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Brother Union',
    nav: [
      { text: '首页', link: '/' },
      { text: '野史编年史', link: '/history/' },
      { text: '好汉图鉴', link: '/members/' },
      { text: '六部架构', link: '/structure/' },
      { text: '名场面纪事', link: '/news/' },
      { text: '圣旨与典籍', link: '/articles/' },
      {
        text: '游艺神殿',
        items: [
          { text: '🏛 游艺大厅', link: '/games/' },
          { text: '🔮 你是哪种 BU 人格', link: '/games/personality' },
          { text: '🃏 BU 塔罗神谕殿', link: '/games/tarot' },
          // 游戏为独立页面、无站内导航，新标签页打开以免访客无法返回本站
          {
            text: '🎮 BU 2048',
            link: '/2048/',
            target: '_blank',
            rel: 'noopener noreferrer',
          },
        ],
      },
      // 后台独立托管在 Netlify，新标签页打开以保留官网浏览位置
      {
        text: '后台管理',
        link: 'https://curious-brigadeiros-4f1d1a.netlify.app/admin/',
        target: '_blank',
        rel: 'noopener noreferrer',
      },
    ],
    sidebar: {
      '/games/': [
        {
          text: '皇家游艺殿',
          items: [
            { text: '游艺大厅', link: '/games/' },
            { text: '🔮 你是哪种 BU 人格', link: '/games/personality' },
            { text: '🃏 BU 塔罗神谕殿', link: '/games/tarot' },
          ],
        },
      ],
      '/news/': [
        {
          text: '名场面纪事',
          items: [
            { text: '全部名场面', link: '/news/' },
            { text: '历届团建全纪实 (2022–2026)', link: '/news/reunions-2022-2026' },
            { text: '《荆轲刺秦王》原片放映', link: '/news/jingke-assassination' },
            { text: '2023 生物酿酒公开处刑', link: '/news/brewing-legend-2023' },
            { text: '2023 高三艺体节封神夜', link: '/news/art-festival-2023' },
            { text: '2024 届 3 班毕业全家福', link: '/news/graduation-2024' },
          ],
        },
      ],
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/zoneli894-prog/BU--' },
    ],
    footer: {
      message: 'Brother Union — 资阳中学高2024届3班 · 联B抗梁统一战线',
      copyright: `Copyright © 2018-${new Date().getFullYear()} Brother Union · 本站野史纯属同窗整活纪念`,
    },
    outline: { label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    darkModeSwitchLabel: '外观',
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '返回顶部',
    lastUpdated: {
      text: '最后更新于',
    },
    search: {
      provider: 'local',
    },
  },
})
