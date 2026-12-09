<template>
  <div class="bu-home" :class="{ 'reveal-armed': revealArmed }">
    <!-- Hero Section: Grand Monumental Entrance -->
    <section class="hero-section">
      <div class="hero-bg">
        <div class="hero-photo">
          <div
            class="hero-photo-img"
            :style="{ backgroundImage: `url('${withBase('/images/hero-team-2026.jpg')}')` }"
          ></div>
        </div>
        <div class="hero-scrim"></div>
        <div class="hero-grain"></div>
        <div class="hero-vignette"></div>
      </div>

      <!-- Gilded Museum Frame Corners -->
      <div class="hero-frame" aria-hidden="true">
        <span class="hf-corner hf-tl"></span>
        <span class="hf-corner hf-tr"></span>
        <span class="hf-corner hf-bl"></span>
        <span class="hf-corner hf-br"></span>
      </div>

      <div class="hero-content">
        <!-- Imperial Emblem Crest -->
        <div class="hero-crest" aria-hidden="true">
          <svg width="58" height="58" viewBox="0 0 64 64" fill="none">
            <polygon points="32,4 58,32 32,60 6,32" stroke="#ddc594" stroke-width="1.2" fill="rgba(10,17,32,0.52)" />
            <polygon points="32,10 52,32 32,54 12,32" stroke="#c9a96e" stroke-width="0.9" fill="none" opacity="0.8" />
            <circle cx="32" cy="4" r="2" fill="#ddc594" />
            <circle cx="58" cy="32" r="2" fill="#ddc594" />
            <circle cx="32" cy="60" r="2" fill="#ddc594" />
            <circle cx="6" cy="32" r="2" fill="#ddc594" />
            <text x="32" y="37" text-anchor="middle" fill="#f3dfae" font-family="Cormorant Garamond, Georgia, serif" font-size="16" font-weight="600" letter-spacing="2">BU</text>
          </svg>
        </div>

        <div class="hero-overline">
          <span class="hero-line"></span>
          <span class="hero-overline-text">ANNO MMXVIII · 资阳中学高2024届3班皇家数字圣殿</span>
          <span class="hero-line"></span>
        </div>

        <h1 class="hero-title">
          <span class="hero-title-char" v-for="(char, i) in 'Brother'" :key="'b'+i" :style="{animationDelay: (0.28 + i*0.045)+'s'}">{{ char }}</span>
          <span class="hero-title-space"> </span>
          <span class="hero-title-char" v-for="(char, i) in 'Union'" :key="'u'+i" :style="{animationDelay: (0.62 + i*0.045)+'s'}">{{ char }}</span>
        </h1>

        <p class="hero-slogan">始于三班 · 忠于整活 · 万世留芳</p>
        <p class="hero-subtitle">前「姐妹帮」正统续作 · 半胱氨酸（cys）重点关照团体 · 联B抗梁统一战线最高典藏馆</p>

        <div class="hero-actions">
          <a :href="withBase('/history/')" class="hero-btn primary">
            <span>恭阅野史编年史</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </a>
          <a :href="withBase('/games/personality')" class="hero-btn secondary">
            <span>🔮 测测你的 BU 人格</span>
          </a>
          <a :href="withBase('/games/tarot')" class="hero-btn secondary gold-outline">
            <span>🃏 抽取 BU 塔罗神谕</span>
          </a>
        </div>
      </div>

      <div class="hero-scroll-cue" aria-hidden="true">
        <span>ENTER THE IMPERIAL ARCHIVES</span>
        <span class="hero-scroll-bar"></span>
      </div>
    </section>

    <!-- Grand Imperial Decree Ribbon -->
    <div class="imperial-ribbon">
      <div class="imperial-ribbon-inner">
        <span>❖ 建制元祀 2018</span>
        <span class="ribbon-sep">◆</span>
        <span>三大阵营并立：BU × 梁山 × 保皇</span>
        <span class="ribbon-sep">◆</span>
        <span>六届线下团建全纪录</span>
        <span class="ribbon-sep">◆</span>
        <span>表面国家级典藏殿堂 · 内核三班抽象野史馆 ❖</span>
      </div>
    </div>

    <!-- Chapter I: Vision Section -->
    <section class="vision-section" ref="visionSection">
      <div class="section-inner vision-layout">
        <div class="chapter-header reveal-item" :style="{ '--i': 0 }">
          <span class="chapter-num">CHAPTER I</span>
          <span class="chapter-rule"></span>
          <span class="chapter-en">THE IMPERIAL CHRONICLE</span>
        </div>
        <div class="vision-text">
          <h2 class="section-title reveal-item" :style="{ '--i': 1 }">表面顶级智库，内核三班野史馆</h2>
          <p class="vision-lead reveal-item" :style="{ '--i': 2 }">
            Brother Union（简称 BU），发端于 2018 年初一的同窗初遇，经历过《肖申克的救赎》催生的「姐妹帮」地下时代，
            在遭受班主任陈延顺（江湖代号 <strong>cys / 半胱氨酸</strong>）的雷霆定点打击后浴火重生，于 2021 年在<strong>资阳中学高2021级（2024届）3班</strong>正式建制。
          </p>
          <p class="reveal-item" :style="{ '--i': 3 }">
            这里没有三年战略白皮书，也没有高管圆桌黑话——只有讲台上的「今日开心PK」、生物酿酒课公开处刑顺哥的《注意看，这个男人》、
            把全班好汉做成 <code>.ico</code> 偷偷换掉希沃白板桌面图标的深夜整活，以及「联B抗梁」与「蒋狗驯化」的史诗博弈。
          </p>
          <p class="reveal-item" :style="{ '--i': 4 }">
            2024 年盛夏奔赴山海，2025—2026 年寒暑六度团建重聚。无论哥几个散落何方，只要踏入这座庄严肃穆的金色档案馆，耳边依然回荡着顺哥那句：“纵有千言万语我却感觉无从说起……祝大家周末愉快，明天见！”
          </p>
        </div>
        <div class="vision-stats">
          <div
            class="stat-item reveal-item"
            v-for="(stat, i) in stats"
            :key="stat.label"
            :style="{ '--i': 5 + i }"
          >
            <span class="stat-roman">{{ stat.roman }}</span>
            <span class="stat-number">{{ statDisplay[i] }}</span>
            <span class="stat-label">{{ stat.label }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Chapter II: Featured Moments Gallery (Hall of Fame + Reunion Masterpieces) -->
    <section class="gallery-section" ref="gallerySection">
      <div class="section-inner">
        <div class="section-header reveal-item" :style="{ '--i': 0 }">
          <div>
            <div class="chapter-header">
              <span class="chapter-num">CHAPTER II</span>
              <span class="chapter-rule"></span>
              <span class="chapter-en">HALL OF FAME · 馆藏珍品</span>
            </div>
            <h2 class="section-title">镇馆名场面</h2>
            <p class="section-lead">以卢浮宫级金框规格，庄重装裱高中史诗与历届团建四大抽象神作</p>
          </div>
          <a :href="withBase('/news/reunions-2022-2026')" class="view-all">
            查看六届团建全集
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </a>
        </div>

        <div class="moment-grid">
          <a
            v-for="(m, i) in moments"
            :key="m.title"
            :href="m.href"
            class="moment-card reveal-item"
            :style="{ '--i': 1 + i }"
          >
            <div class="moment-img-wrap">
              <img :src="m.img" :alt="m.title" loading="lazy" />
              <span class="moment-plate">NO. {{ m.roman }}</span>
              <span class="moment-badge" :class="{ 'is-reunion': m.isReunion }">{{ m.tag }} · {{ m.year }}</span>
            </div>
            <div class="moment-body">
              <h3 class="moment-title">{{ m.title }}</h3>
              <p class="moment-desc">{{ m.desc }}</p>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- Chapter III: Imperial Arcade & Interactive Games -->
    <section class="arcade-section" ref="arcadeSection">
      <div class="section-inner">
        <div class="section-header reveal-item" :style="{ '--i': 0 }">
          <div>
            <div class="chapter-header chapter-header--light">
              <span class="chapter-num">CHAPTER III</span>
              <span class="chapter-rule"></span>
              <span class="chapter-en">IMPERIAL ARCADE · 圣殿游艺</span>
            </div>
            <h2 class="section-title section-title--light">皇家游艺与神谕殿</h2>
            <p class="section-lead section-lead--light">轻量化互动小游戏：鉴定你的 BU 人格阵营、抽取专属大阿卡纳塔罗，或挑战好汉 2048</p>
          </div>
          <a :href="withBase('/games/')" class="view-all view-all--light">
            进入游艺大厅
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </a>
        </div>

        <div class="arcade-grid">
          <a :href="withBase('/games/personality')" class="arcade-card reveal-item" :style="{ '--i': 1 }">
            <div class="arcade-badge">人格鉴定 · 三大阵营</div>
            <div class="arcade-icon">🔮</div>
            <h3 class="arcade-title">你是哪种 BU 人格？</h3>
            <p class="arcade-desc">从三班抽象题库随机抽取 7 道灵魂拷问，精准匹配你的本命好汉头像，并揭晓你的归属阵营（BU / 梁山 / 保皇）。</p>
            <span class="arcade-cta">开始鉴定 →</span>
          </a>

          <a :href="withBase('/games/tarot')" class="arcade-card arcade-card--featured reveal-item" :style="{ '--i': 2 }">
            <div class="arcade-badge">神秘学整活 · 22张大阿卡纳</div>
            <div class="arcade-icon">🃏</div>
            <h3 class="arcade-title">BU 塔罗神谕殿</h3>
            <p class="arcade-desc">全套 22 张由 BU 人物与名场面铸造的塔罗牌！支持单牌今日运势与三牌阵，正逆位 3D 翻牌附独家离谱神谕解读。</p>
            <span class="arcade-cta">立即抽牌 →</span>
          </a>

          <a :href="withBase('/2048/')" target="_blank" rel="noopener noreferrer" class="arcade-card reveal-item" :style="{ '--i': 3 }">
            <div class="arcade-badge">经典合成 · 云端榜单</div>
            <div class="arcade-icon">🎮</div>
            <h3 class="arcade-title">BU 2048 好汉合成版</h3>
            <p class="arcade-desc">保皇部部长徐晨洛手搓经典，从 2 号徐公一路合成至 2048 终极传说，支持悔棋与线上排行榜冲刺。</p>
            <span class="arcade-cta">开启对局 ↗</span>
          </a>
        </div>
      </div>
    </section>

    <!-- Chapter IV: Latest News -->
    <section class="latest-section" ref="newsSection">
      <div class="section-inner">
        <div class="section-header reveal-item" :style="{ '--i': 0 }">
          <div>
            <div class="chapter-header">
              <span class="chapter-num">CHAPTER IV</span>
              <span class="chapter-rule"></span>
              <span class="chapter-en">ARCHIVES &amp; LORE</span>
            </div>
            <h2 class="section-title">名场面纪事</h2>
          </div>
          <a :href="withBase('/news/')" class="view-all">
            查看全部纪事
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </a>
        </div>
        <div class="news-preview-grid">
          <a
            v-for="(item, i) in latestNews"
            :key="item.link"
            :href="item.link"
            class="news-preview-card reveal-item"
            :style="{ '--i': 1 + i }"
          >
            <div class="news-preview-top">
              <span class="news-preview-tag">{{ item.tag }}</span>
              <span class="news-preview-date">{{ item.date }}</span>
            </div>
            <h3 class="news-preview-title">{{ item.title }}</h3>
            <div class="news-preview-arrow">
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- Chapter V: Quick Links -->
    <section class="links-section" ref="linksSection">
      <div class="section-inner">
        <div class="chapter-header reveal-item" :style="{ '--i': 0 }">
          <span class="chapter-num">CHAPTER V</span>
          <span class="chapter-rule"></span>
          <span class="chapter-en">SANCTUARY DIRECTORY</span>
        </div>
        <h2 class="section-title reveal-item" :style="{ '--i': 1 }">圣殿导览</h2>
        <div class="quick-links">
          <a
            v-for="(link, i) in quickLinks"
            :key="link.href"
            :href="link.href"
            class="quick-link reveal-item"
            :style="{ '--i': 2 + i }"
            :target="link.newTab ? '_blank' : undefined"
            :rel="link.newTab ? 'noopener noreferrer' : undefined"
          >
            <div class="quick-link-icon">
              <span>{{ link.icon }}</span>
            </div>
            <div class="quick-link-text">
              <span class="quick-link-label">{{ link.label }}</span>
              <span class="quick-link-desc">{{ link.desc }}</span>
            </div>
            <div class="quick-link-arrow">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- Footer Accent -->
    <div class="footer-accent">
      <div class="accent-line"></div>
      <span class="accent-mark">❖ BROTHER UNION · MMXVIII – MMXXVI ❖</span>
      <div class="accent-line"></div>
    </div>
  </div>
</template>

<script setup>
import { withBase } from 'vitepress'
import { ref, onMounted, onUnmounted } from 'vue'
import newsData from '../../data/home-news.json'

const visionSection = ref(null)
const gallerySection = ref(null)
const arcadeSection = ref(null)
const newsSection = ref(null)
const linksSection = ref(null)

const revealArmed = ref(false)

const stats = [
  { roman: 'I', value: '2018', label: '命运齿轮始动' },
  { roman: 'II', value: '52', label: '三班满编战力(50+2)' },
  { roman: 'III', value: '6', label: '届线下团建集结' },
  { roman: 'IV', value: '100%', label: '野史与包浆纯度' },
]

const statDisplay = ref(stats.map(s => s.value))

const moments = [
  {
    roman: 'I',
    year: '2023.11',
    tag: '影史孤本',
    isReunion: false,
    title: '课间实景大片《荆轲刺秦王》',
    desc: '罗文浩执教鞭怒刺秦王李泚钰（丑丑），左前排 giao巫（张致远）憋笑吃瓜，25秒原片在线放映！',
    img: withBase('/images/events/jingke-stab.jpg'),
    href: withBase('/news/jingke-assassination'),
  },
  {
    roman: 'II',
    year: '2023.03',
    tag: '弑神现场',
    isReunion: false,
    title: '《注意看，这个男人》公开处刑',
    desc: '生物酿酒课上，梁山猛将文基廷把顺哥“昨晚小酌几杯”截图投上白板科普酒精伤肝。',
    img: withBase('/images/events/brewing-man-2023.jpg'),
    href: withBase('/news/brewing-legend-2023'),
  },
  {
    roman: 'III',
    year: '2023.12',
    tag: '艺体封神',
    isReunion: false,
    title: '高三艺体节：双绿荧光棒狒狒',
    desc: '德布罗燚惨遭双持绿光贴脸打光，城北徐公披红围巾拿捏气质，杰科瑶唱跳封神。',
    img: withBase('/images/events/yitijie-glow-feifei.jpg'),
    href: withBase('/news/art-festival-2023'),
  },
  {
    roman: 'IV',
    year: '2022.04',
    tag: '团建名场面',
    isReunion: true,
    title: '初代团建：《秦哥帅气出场》',
    desc: 'BU 第一次团建留存的 6 秒孤本原片——秦哥白鸭舌帽配荧光薄荷绿长裤踏阶登亭，自带神明特效。',
    img: withBase('/images/events/qinge-2022-poster.jpg'),
    href: withBase('/members/qin-xuyang'),
  },
  {
    roman: 'V',
    year: '2024.07',
    tag: '团建名场面',
    isReunion: true,
    title: '毕业首聚：KTV 举杯与 BU 文化衫',
    desc: '高考杀青首场大集结！老吴身着印字「BROTHER UNION」文化衫镇场，全员火锅包间举杯狂欢。',
    img: withBase('/images/events/tb-2407-toast.jpg'),
    href: withBase('/news/reunions-2022-2026'),
  },
  {
    roman: 'VI',
    year: '2025.07',
    tag: '团建名场面',
    isReunion: true,
    title: '暑期团建：全员横向公主抱德布罗燚',
    desc: '《染·钟楼谜团》烧脑激战与围炉烧烤后，户外大合照直接把活动部长杨仲燚凌空横向抬起！',
    img: withBase('/images/events/reunion-carry-feifei.jpg'),
    href: withBase('/news/reunions-2022-2026'),
  },
  {
    roman: 'VII',
    year: '2026.08',
    tag: '团建名场面',
    isReunion: true,
    title: '盛夏团建：麻将桌《德布罗燚闭目悟道》',
    desc: '2026 盛夏麻将房传世名画：牌桌正酣，唯独杨仲燚仰头灵魂出窍闭目修仙，其余好汉全员低头刷手机。',
    img: withBase('/images/events/reunion-mj-zen.jpg'),
    href: withBase('/news/reunions-2022-2026'),
  },
  {
    roman: 'VIII',
    year: '2024.04',
    tag: '毕业本纪',
    isReunion: false,
    title: '资中2024届3班毕业全员定格',
    desc: '致青春·不散场！从初中到高考，50+2 位同窗与顺哥共同写完三班本纪，奔赴山海再相逢。',
    img: withBase('/images/events/grad-2024-photo.jpg'),
    href: withBase('/news/graduation-2024'),
  },
]

const quickLinks = [
  { icon: '📜', label: '野史编年史', desc: '从姐妹帮覆灭到2026六度重聚的完整本纪', href: withBase('/history/') },
  { icon: '🦸', label: '好汉与神仙图鉴', desc: '真实包浆头像、团建近影、江湖外号与人物列传', href: withBase('/members/') },
  { icon: '🔮', label: '你是哪种 BU 人格', desc: '随机抽题测试你的本命好汉与三大阵营归属（BU/梁山/保皇）', href: withBase('/games/personality') },
  { icon: '🃏', label: 'BU 塔罗神谕殿', desc: '22张人物与名场面塔罗大阿卡纳，支持单抽与三牌阵占卜', href: withBase('/games/tarot') },
  { icon: '🏛', label: '六部抽象架构', desc: '主席团、保皇部与半胱氨酸援助体系', href: withBase('/structure/') },
  { icon: '📸', label: '名场面纪事', desc: '历届团建、荆轲刺秦王、酿酒处刑与艺体节封神夜', href: withBase('/news/') },
  { icon: '🐉', label: '圣旨与传世典籍', desc: '阿房宫赋英文版、顺哥反思诏、黄大神传与班歌', href: withBase('/articles/') },
  { icon: '🎮', label: 'BU 2048 小游戏', desc: '徐公手搓：合成三班好汉大头贴冲榜', href: withBase('/2048/'), newTab: true },
]

const latestNews = newsData.news.map(item => ({
  ...item,
  link: withBase(item.link)
}))

let disposeParallax = null

function initParallax() {
  const photo = document.querySelector('.hero-photo-img')
  if (!photo) return

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const finePointer = window.matchMedia('(pointer: fine)').matches
  if (reduced || !finePointer) return

  let raf = null
  let tx = 0
  let ty = 0
  let cx = 0
  let cy = 0

  function onPointerMove(e) {
    tx = (e.clientX / window.innerWidth) * 2 - 1
    ty = (e.clientY / window.innerHeight) * 2 - 1
    if (raf) return
    raf = requestAnimationFrame(step)
  }

  function step() {
    cx += (tx - cx) * 0.06
    cy += (ty - cy) * 0.06
    photo.style.setProperty('--px', `${(cx * -5).toFixed(2)}px`)
    photo.style.setProperty('--py', `${(cy * -4).toFixed(2)}px`)
    if (Math.abs(tx - cx) < 0.001 && Math.abs(ty - cy) < 0.001) {
      raf = null
      return
    }
    raf = requestAnimationFrame(step)
  }

  window.addEventListener('pointermove', onPointerMove, { passive: true })
  disposeParallax = () => {
    window.removeEventListener('pointermove', onPointerMove)
    if (raf) cancelAnimationFrame(raf)
  }
}

let revealObserver = null
let countFrame = null

function runCountUp() {
  const DURATION = 1400
  const start = performance.now()
  function step(now) {
    const t = Math.min(1, (now - start) / DURATION)
    const eased = 1 - Math.pow(1 - t, 3)
    statDisplay.value = stats.map(s => {
      const m = /^(\d+)(.*)$/.exec(s.value)
      return m ? Math.round(Number(m[1]) * eased) + m[2] : s.value
    })
    if (t < 1) countFrame = requestAnimationFrame(step)
  }
  countFrame = requestAnimationFrame(step)
}

function initScrollReveal() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) return

  revealArmed.value = true
  statDisplay.value = stats.map(() => '0')

  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return
      entry.target.classList.add('revealed')
      revealObserver.unobserve(entry.target)
      if (entry.target === visionSection.value) {
        setTimeout(() => {
          if (revealObserver) runCountUp()
        }, 420)
      }
    })
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })

  const sections = [visionSection.value, gallerySection.value, arcadeSection.value, newsSection.value, linksSection.value]
  sections.forEach(el => { if (el) revealObserver.observe(el) })
}

onMounted(() => {
  initParallax()
  initScrollReveal()
})

onUnmounted(() => {
  if (countFrame) cancelAnimationFrame(countFrame)
  if (revealObserver) revealObserver.disconnect()
  if (disposeParallax) disposeParallax()
})
</script>

<style scoped>
.bu-home {
  --max-width: 1140px;
  font-family: 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', -apple-system, sans-serif;
}

/* ========== Hero: Monumental Sanctuary ========== */
.hero-section {
  position: relative;
  min-height: 92vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.hero-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(160deg, #070d1a 0%, #13203b 40%, #182a4a 70%, #091020 100%);
  z-index: 0;
}

.hero-photo {
  position: absolute;
  inset: 0;
  z-index: 0;
  animation: photoDrift 38s ease-in-out infinite alternate;
}

.hero-photo-img {
  position: absolute;
  inset: 0;
  background-position: 30% 34%;
  background-size: cover;
  background-repeat: no-repeat;
  filter: saturate(0.45) contrast(0.95) brightness(0.84);
  transform: scale(1.08) translate3d(var(--px, 0px), var(--py, 0px), 0);
}

@keyframes photoDrift {
  from { transform: scale(1) translate3d(0, 0, 0); }
  to { transform: scale(1.05) translate3d(-1.2%, -0.8%, 0); }
}

.hero-scrim {
  position: absolute;
  inset: 0;
  z-index: 1;
  background:
    linear-gradient(
      180deg,
      rgba(6, 11, 22, 0.72) 0%,
      rgba(10, 17, 32, 0.36) 35%,
      rgba(10, 17, 32, 0.42) 68%,
      rgba(6, 11, 22, 0.86) 100%
    ),
    radial-gradient(
      ellipse 72% 58% at 50% 45%,
      rgba(201, 169, 110, 0.08) 0%,
      rgba(6, 11, 22, 0.42) 100%
    );
  pointer-events: none;
}

.hero-bg::before,
.hero-bg::after {
  content: '';
  position: absolute;
  z-index: 3;
  width: 64vw;
  height: 64vw;
  max-width: 900px;
  max-height: 900px;
  border-radius: 50%;
  pointer-events: none;
  mix-blend-mode: screen;
}

.hero-bg::before {
  top: -22%;
  left: -12%;
  background: radial-gradient(circle, rgba(221, 197, 148, 0.24) 0%, rgba(201, 169, 110, 0.07) 44%, transparent 72%);
  animation: auroraDriftA 26s ease-in-out infinite alternate;
}

.hero-bg::after {
  right: -14%;
  bottom: -24%;
  background: radial-gradient(circle, rgba(76, 124, 198, 0.26) 0%, rgba(76, 124, 198, 0.07) 46%, transparent 72%);
  animation: auroraDriftB 34s ease-in-out infinite alternate;
}

@keyframes auroraDriftA {
  from { transform: translate3d(0, 0, 0) scale(1); }
  to { transform: translate3d(12vw, 9vh, 0) scale(1.22); }
}

@keyframes auroraDriftB {
  from { transform: translate3d(0, 0, 0) scale(1.1); }
  to { transform: translate3d(-11vw, -7vh, 0) scale(0.94); }
}

.hero-grain {
  position: absolute;
  inset: 0;
  z-index: 4;
  opacity: 0.18;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E");
  background-size: 256px;
  pointer-events: none;
  mix-blend-mode: overlay;
}

.hero-vignette {
  position: absolute;
  inset: 0;
  z-index: 4;
  background: radial-gradient(ellipse at center, transparent 36%, rgba(5, 9, 18, 0.65) 100%);
  pointer-events: none;
}

/* Gilded Architectural Corner Brackets */
.hero-frame {
  position: absolute;
  inset: 22px;
  z-index: 4;
  border: 1px solid rgba(201, 169, 110, 0.22);
  pointer-events: none;
}

.hf-corner {
  position: absolute;
  width: 26px;
  height: 26px;
}

.hf-tl { top: -1px; left: -1px; border-top: 2px solid var(--bu-gold); border-left: 2px solid var(--bu-gold); }
.hf-tr { top: -1px; right: -1px; border-top: 2px solid var(--bu-gold); border-right: 2px solid var(--bu-gold); }
.hf-bl { bottom: -1px; left: -1px; border-bottom: 2px solid var(--bu-gold); border-left: 2px solid var(--bu-gold); }
.hf-br { bottom: -1px; right: -1px; border-bottom: 2px solid var(--bu-gold); border-right: 2px solid var(--bu-gold); }

.hero-content {
  position: relative;
  z-index: 5;
  text-align: center;
  padding: 2rem 2rem 3.5rem;
  max-width: 960px;
}

.hero-crest {
  display: flex;
  justify-content: center;
  margin-bottom: 1rem;
  opacity: 0;
  animation: fadeSlideUp 0.8s ease 0.05s forwards;
  filter: drop-shadow(0 4px 18px rgba(201, 169, 110, 0.35));
}

.hero-overline {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 1rem;
  opacity: 0;
  animation: fadeSlideUp 0.8s ease 0.14s forwards;
}

.hero-overline-text {
  font-size: 0.76rem;
  letter-spacing: 0.3em;
  color: var(--bu-gold-light);
  font-weight: 600;
  text-shadow: 0 2px 10px rgba(6, 11, 22, 0.9);
}

.hero-line {
  width: 48px;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--bu-gold), transparent);
}

.hero-title {
  font-family: 'Cormorant Garamond', 'Georgia', serif;
  font-size: 5.8rem;
  font-weight: 400;
  color: #fff;
  margin: 0 0 0.85rem;
  letter-spacing: 0.09em;
  line-height: 1.06;
  text-shadow:
    0 4px 22px rgba(6, 11, 22, 0.9),
    0 1px 4px rgba(6, 11, 22, 0.7);
}

.hero-title-char {
  display: inline-block;
  opacity: 0;
  transform: translateY(28px);
  animation: charReveal 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  background: linear-gradient(180deg, #ffffff 10%, #f4e6c8 68%, #c9a96e 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero-title-space {
  display: inline-block;
  width: 0.34em;
}

@keyframes charReveal {
  to { opacity: 1; transform: translateY(0); }
}

.hero-slogan {
  font-family: 'Noto Serif SC', 'Georgia', serif;
  font-size: 1.48rem;
  color: var(--bu-gold-light);
  margin: 0 0 0.7rem;
  letter-spacing: 0.26em;
  font-weight: 600;
  text-shadow: 0 2px 14px rgba(6, 11, 22, 0.92);
  opacity: 0;
  animation: fadeSlideUp 0.8s ease 0.88s forwards;
}

.hero-subtitle {
  font-size: 0.92rem;
  color: rgba(244, 240, 232, 0.84);
  font-weight: 400;
  letter-spacing: 0.14em;
  margin: 0 0 2.3rem;
  text-shadow: 0 1px 10px rgba(6, 11, 22, 0.85);
  opacity: 0;
  animation: fadeSlideUp 0.8s ease 1.05s forwards;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.9rem;
  justify-content: center;
  opacity: 0;
  animation: fadeSlideUp 0.8s ease 1.22s forwards;
}

.hero-btn {
  position: relative;
  overflow: hidden;
  padding: 0.85rem 1.85rem;
  border-radius: 4px;
  font-size: 0.92rem;
  font-weight: 600;
  text-decoration: none;
  letter-spacing: 0.06em;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  transition:
    background-color 0.35s cubic-bezier(0.16, 1, 0.3, 1),
    border-color 0.35s cubic-bezier(0.16, 1, 0.3, 1),
    color 0.35s cubic-bezier(0.16, 1, 0.3, 1),
    box-shadow 0.35s cubic-bezier(0.16, 1, 0.3, 1),
    transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

.hero-btn.primary {
  background: linear-gradient(135deg, #d9bc82 0%, #c19a53 100%);
  color: #0b1324;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.48),
    0 8px 26px rgba(201, 169, 110, 0.32);
}

.hero-btn.primary::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(105deg, transparent 36%, rgba(255, 255, 255, 0.55) 50%, transparent 64%);
  transform: translateX(-115%);
  transition: transform 0.7s ease;
  pointer-events: none;
}

.hero-btn.primary:hover::after {
  transform: translateX(115%);
}

.hero-btn.primary:hover {
  transform: translateY(-2px);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.6),
    0 12px 34px rgba(201, 169, 110, 0.46);
}

.hero-btn.primary svg {
  transition: transform 0.3s ease;
}

.hero-btn.primary:hover svg {
  transform: translateX(3px);
}

.hero-btn.secondary {
  border: 1px solid rgba(255, 255, 255, 0.4);
  color: #fff;
  background: rgba(10, 17, 32, 0.48);
  text-shadow: 0 1px 6px rgba(10, 17, 32, 0.85);
  backdrop-filter: blur(8px);
}

.hero-btn.secondary.gold-outline {
  border-color: rgba(201, 169, 110, 0.62);
  color: var(--bu-gold-light);
}

.hero-btn.secondary:hover {
  border-color: var(--bu-gold);
  color: var(--bu-gold-light);
  background: rgba(10, 17, 32, 0.74);
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
}

.hero-scroll-cue {
  position: absolute;
  bottom: 1.5rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 5;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.45rem;
  color: rgba(221, 197, 148, 0.72);
  font-family: 'Cormorant Garamond', 'Georgia', serif;
  font-size: 0.68rem;
  letter-spacing: 0.28em;
}

.hero-scroll-bar {
  width: 1px;
  height: 22px;
  background: linear-gradient(180deg, var(--bu-gold), transparent);
}

@keyframes fadeSlideUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ========== Imperial Ribbon ========== */
.imperial-ribbon {
  background: linear-gradient(90deg, #091020 0%, #162442 50%, #091020 100%);
  border-top: 1px solid rgba(201, 169, 110, 0.45);
  border-bottom: 1px solid rgba(201, 169, 110, 0.45);
  padding: 0.78rem 1.25rem;
}

.imperial-ribbon-inner {
  max-width: var(--max-width);
  margin: 0 auto;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.65rem 1.1rem;
  font-size: 0.8rem;
  letter-spacing: 0.12em;
  color: var(--bu-gold-light);
  font-weight: 500;
  text-align: center;
}

.ribbon-sep {
  color: rgba(201, 169, 110, 0.5);
  font-size: 0.6rem;
}

/* ========== Shared Chapter / Section Styles ========== */
.section-inner {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 3.25rem 2rem;
}

.chapter-header {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  margin-bottom: 0.45rem;
}

.chapter-num {
  font-family: 'Cormorant Garamond', 'Georgia', serif;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.22em;
  color: var(--bu-gold-dark);
}

.chapter-rule {
  width: 28px;
  height: 1px;
  background: var(--bu-gold);
}

.chapter-en {
  font-size: 0.7rem;
  letter-spacing: 0.26em;
  color: var(--bu-text-light);
  font-weight: 600;
}

.chapter-header--light .chapter-num,
.chapter-header--light .chapter-en {
  color: var(--bu-gold-light);
}

.section-title {
  font-family: 'Noto Serif SC', 'Georgia', serif;
  font-size: 2rem;
  font-weight: 700;
  color: var(--bu-navy);
  margin: 0 0 0.55rem;
  letter-spacing: 0.04em;
}

.section-title--light {
  color: #f8f2e4 !important;
}

.section-lead {
  font-size: 0.92rem;
  color: var(--bu-text-light);
  margin: 0;
  line-height: 1.6;
}

.section-lead--light {
  color: rgba(236, 232, 223, 0.76);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1rem;
  margin-bottom: 1.75rem;
}

.view-all {
  color: var(--bu-gold-dark);
  font-weight: 600;
  text-decoration: none;
  font-size: 0.85rem;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  letter-spacing: 0.04em;
  white-space: nowrap;
  padding: 0.45rem 0.95rem;
  border: 1px solid rgba(201, 169, 110, 0.45);
  border-radius: 4px;
  transition: color 0.3s ease, background-color 0.3s ease, border-color 0.3s ease;
}

.view-all svg {
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.view-all:hover {
  color: var(--bu-navy-dark);
  background: var(--bu-gold);
  border-color: var(--bu-gold);
}

.view-all:hover svg {
  transform: translateX(3px);
}

.view-all--light {
  color: var(--bu-gold-light);
  border-color: rgba(201, 169, 110, 0.45);
}

.view-all--light:hover {
  background: var(--bu-gold);
  color: #0b1324;
}

/* ========== Scroll Reveal ========== */
.bu-home.reveal-armed .reveal-item {
  opacity: 0;
}

.bu-home.reveal-armed .revealed .reveal-item {
  opacity: 1;
  animation: revealUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  animation-delay: calc(var(--i, 0) * 55ms);
}

@keyframes revealUp {
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ========== Vision ========== */
.vision-section {
  background:
    radial-gradient(circle at 90% 10%, rgba(201, 169, 110, 0.1), transparent 45%),
    var(--bu-ivory);
  border-bottom: 1px solid var(--bu-border);
  overflow: hidden;
}

.vision-text {
  max-width: 820px;
}

.vision-lead {
  font-size: 1.06rem;
  line-height: 1.75;
  color: var(--bu-navy);
  margin: 0 0 0.75rem;
  font-weight: 500;
}

.vision-text p {
  font-size: 0.94rem;
  line-height: 1.75;
  color: var(--bu-text-light);
  margin: 0 0 0.55rem;
}

.vision-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  margin-top: 2rem;
  border: 1px solid rgba(201, 169, 110, 0.38);
  border-radius: 10px;
  background: var(--vp-c-bg);
  overflow: hidden;
  box-shadow: 0 8px 28px rgba(26, 39, 68, 0.06);
}

.stat-item {
  padding: 1.35rem 1rem;
  border-right: 1px solid var(--bu-border);
  text-align: center;
  position: relative;
}

.stat-item:last-child {
  border-right: none;
}

.stat-roman {
  display: block;
  font-family: 'Cormorant Garamond', 'Georgia', serif;
  font-size: 0.72rem;
  letter-spacing: 0.2em;
  color: var(--bu-gold-dark);
  margin-bottom: 0.2rem;
}

.stat-number {
  display: block;
  font-family: 'Cormorant Garamond', 'Georgia', serif;
  font-size: 2.5rem;
  font-weight: 600;
  color: var(--bu-navy);
  line-height: 1.05;
  margin-bottom: 0.3rem;
}

.stat-label {
  font-size: 0.78rem;
  color: var(--bu-text-light);
  letter-spacing: 0.08em;
}

/* ========== Featured Moments Gallery (8-Card Hall of Fame) ========== */
.gallery-section {
  background: var(--vp-c-bg);
  border-bottom: 1px solid var(--bu-border);
}

.moment-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.4rem;
}

.moment-card {
  position: relative;
  background: var(--vp-c-bg);
  border: 1px solid var(--bu-border);
  border-radius: 10px;
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  display: flex;
  flex-direction: column;
  box-shadow: 0 4px 18px rgba(15, 26, 46, 0.05);
  transition:
    transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
    box-shadow 0.35s cubic-bezier(0.16, 1, 0.3, 1),
    border-color 0.35s ease;
}

.moment-card::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 10px;
  box-shadow: inset 0 0 0 1px rgba(201, 169, 110, 0);
  pointer-events: none;
  transition: box-shadow 0.35s ease;
}

.moment-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 18px 40px rgba(15, 26, 46, 0.14);
  border-color: var(--bu-gold);
}

.moment-card:hover::after {
  box-shadow: inset 0 0 0 1px rgba(201, 169, 110, 0.55);
}

.moment-img-wrap {
  position: relative;
  height: 235px;
  overflow: hidden;
  background: var(--bu-navy-dark);
}

.moment-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 26%;
  display: block;
  transition: transform 0.5s ease;
}

.moment-card:hover .moment-img-wrap img {
  transform: scale(1.06);
}

.moment-plate {
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  background: rgba(9, 16, 32, 0.86);
  color: var(--bu-gold-light);
  border: 1px solid rgba(201, 169, 110, 0.6);
  padding: 0.18rem 0.6rem;
  border-radius: 3px;
  font-family: 'Cormorant Garamond', 'Georgia', serif;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  backdrop-filter: blur(4px);
}

.moment-badge {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  background: rgba(26, 39, 68, 0.88);
  color: var(--bu-gold-light);
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
  font-size: 0.73rem;
  font-weight: 600;
  backdrop-filter: blur(4px);
}

.moment-badge.is-reunion {
  background: linear-gradient(135deg, rgba(168, 135, 63, 0.94), rgba(201, 169, 110, 0.94));
  color: #0b1324;
}

.moment-body {
  padding: 1.1rem 1.3rem 1.25rem;
}

.moment-title {
  font-family: 'Noto Serif SC', 'Georgia', serif;
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--bu-navy);
  margin: 0 0 0.45rem;
}

.moment-desc {
  font-size: 0.86rem;
  color: var(--bu-text-light);
  line-height: 1.65;
  margin: 0;
}

/* ========== Chapter III: Imperial Arcade Section ========== */
.arcade-section {
  background:
    radial-gradient(circle at 20% 10%, rgba(201, 169, 110, 0.16), transparent 45%),
    radial-gradient(circle at 82% 90%, rgba(74, 116, 192, 0.18), transparent 48%),
    linear-gradient(160deg, #091020 0%, #14223d 52%, #0a1224 100%);
  border-bottom: 1px solid rgba(201, 169, 110, 0.35);
}

.arcade-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.35rem;
}

.arcade-card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 1.65rem 1.45rem 1.45rem;
  border-radius: 12px;
  background: rgba(15, 25, 46, 0.74);
  border: 1px solid rgba(201, 169, 110, 0.32);
  text-decoration: none;
  color: #ece8df;
  backdrop-filter: blur(8px);
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.35s ease, box-shadow 0.35s ease;
}

.arcade-card--featured {
  background:
    radial-gradient(circle at 50% 0%, rgba(201, 169, 110, 0.2), transparent 62%),
    rgba(19, 31, 56, 0.86);
  border-color: rgba(201, 169, 110, 0.62);
}

.arcade-card:hover {
  transform: translateY(-6px);
  border-color: var(--bu-gold-light);
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.42), 0 0 24px rgba(201, 169, 110, 0.16);
}

.arcade-badge {
  align-self: flex-start;
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
  background: rgba(201, 169, 110, 0.16);
  border: 1px solid rgba(201, 169, 110, 0.42);
  color: var(--bu-gold-light);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin-bottom: 1rem;
}

.arcade-icon {
  font-size: 2.1rem;
  margin-bottom: 0.65rem;
  line-height: 1;
}

.arcade-title {
  font-family: 'Noto Serif SC', 'Georgia', serif;
  font-size: 1.24rem;
  font-weight: 700;
  color: #fff;
  margin: 0 0 0.55rem;
}

.arcade-desc {
  font-size: 0.87rem;
  line-height: 1.65;
  color: rgba(236, 232, 223, 0.76);
  margin: 0 0 1.2rem;
  flex: 1;
}

.arcade-cta {
  font-size: 0.86rem;
  font-weight: 700;
  color: var(--bu-gold-light);
  letter-spacing: 0.05em;
}

/* ========== News ========== */
.latest-section {
  background: var(--vp-c-bg);
}

.news-preview-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
}

.news-preview-card {
  background: var(--vp-c-bg);
  border: 1px solid var(--bu-border);
  border-radius: 8px;
  padding: 1.35rem;
  text-decoration: none;
  color: inherit;
  position: relative;
  display: flex;
  flex-direction: column;
  transition:
    transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
    box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1),
    border-color 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.news-preview-card::before {
  content: '';
  position: absolute;
  top: -1px;
  left: -1px;
  right: -1px;
  height: 2.5px;
  border-radius: 8px 8px 0 0;
  background: linear-gradient(90deg, var(--bu-gold-dark), var(--bu-gold-light), var(--bu-gold-dark));
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.news-preview-card:hover::before {
  transform: scaleX(1);
}

.news-preview-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 14px 36px rgba(26, 39, 68, 0.11);
  border-color: var(--bu-gold);
}

.news-preview-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.8rem;
}

.news-preview-tag {
  display: inline-block;
  padding: 0.2rem 0.65rem;
  background: var(--bu-navy);
  color: var(--bu-gold-light);
  border-radius: 3px;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.05em;
}

.news-preview-date {
  font-size: 0.75rem;
  color: var(--bu-text-light);
}

.news-preview-title {
  font-family: 'Noto Serif SC', 'Georgia', serif;
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--bu-navy);
  margin: 0;
  line-height: 1.55;
  flex: 1;
}

.news-preview-arrow {
  margin-top: 0.85rem;
  color: var(--bu-gold);
  opacity: 0.45;
  transform: translateX(-4px);
  transition: opacity 0.3s ease, transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.news-preview-card:hover .news-preview-arrow {
  opacity: 1;
  transform: translateX(0);
}

/* ========== Quick Links ========== */
.links-section {
  background: var(--bu-ivory);
  border-top: 1px solid var(--bu-border);
}

.quick-links {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.85rem;
  margin-top: 1.25rem;
}

.quick-link {
  display: flex;
  align-items: center;
  gap: 1.1rem;
  padding: 1.05rem 1.3rem;
  background: var(--vp-c-bg);
  border: 1px solid var(--bu-border);
  border-radius: 10px;
  text-decoration: none;
  color: var(--bu-navy);
  transition: background-color 0.35s ease, border-color 0.35s ease, transform 0.35s ease, box-shadow 0.35s ease;
}

.quick-link:hover {
  background: linear-gradient(135deg, #0d172c, #1a2a4c);
  border-color: var(--bu-gold);
  transform: translateY(-2px);
  box-shadow: 0 10px 26px rgba(15, 26, 46, 0.16);
}

.quick-link:hover .quick-link-text {
  transform: translateX(4px);
}

.quick-link:hover .quick-link-label {
  color: var(--bu-gold-light);
}

.quick-link:hover .quick-link-desc {
  color: rgba(255, 255, 255, 0.68);
}

.quick-link:hover .quick-link-arrow {
  opacity: 1;
  transform: translateX(0);
}

.quick-link-icon {
  width: 44px;
  height: 44px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bu-ivory-dark);
  font-size: 1.25rem;
  flex-shrink: 0;
  transition: background-color 0.35s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.quick-link:hover .quick-link-icon {
  background: rgba(201, 169, 110, 0.18);
  transform: scale(1.06);
}

.quick-link-text {
  flex: 1;
  min-width: 0;
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

.quick-link-label {
  display: block;
  font-weight: 700;
  font-size: 0.96rem;
  transition: color 0.3s;
}

.quick-link-desc {
  display: block;
  font-size: 0.8rem;
  color: var(--bu-text-light);
  margin-top: 0.18rem;
  transition: color 0.3s;
}

.quick-link-arrow {
  color: var(--bu-gold);
  opacity: 0.35;
  transform: translateX(-4px);
  transition: opacity 0.3s ease, transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  flex-shrink: 0;
}

/* ========== Footer Accent ========== */
.footer-accent {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.25rem;
  padding: 1.6rem 1rem;
  background: #0a1222;
  border-top: 1px solid rgba(201, 169, 110, 0.35);
}

.accent-line {
  width: 72px;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--bu-gold), transparent);
}

.accent-mark {
  font-family: 'Cormorant Garamond', 'Georgia', serif;
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--bu-gold-light);
  letter-spacing: 0.22em;
  text-align: center;
}

/* ========== Reduced Motion ========== */
@media (prefers-reduced-motion: reduce) {
  .hero-crest,
  .hero-overline,
  .hero-slogan,
  .hero-subtitle,
  .hero-actions {
    opacity: 1;
    animation: none;
  }

  .hero-title-char {
    opacity: 1;
    transform: none;
    animation: none;
  }

  .hero-bg::before,
  .hero-bg::after,
  .hero-photo {
    animation: none;
  }

  .bu-home.reveal-armed .reveal-item {
    opacity: 1;
    animation: none;
  }

  .hero-btn.primary::after {
    display: none;
  }
}

/* ========== Dark Mode Coherence ========== */
.dark .section-title,
.dark .vision-lead,
.dark .stat-number,
.dark .moment-title,
.dark .news-preview-title,
.dark .quick-link {
  color: var(--bu-gold-light);
}

.dark .chapter-num,
.dark .stat-roman,
.dark .view-all {
  color: var(--bu-gold);
}

.dark .view-all:hover {
  color: #0b1324;
}

/* ========== Responsive ========== */
@media (max-width: 900px) {
  .arcade-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .hero-photo {
    animation: none;
  }

  .hero-photo-img {
    background-position: 44% 42%;
  }

  .hero-frame {
    inset: 10px;
  }

  .hero-section {
    min-height: 88vh;
  }

  .hero-content {
    padding: 1.5rem 1.15rem 3.25rem;
  }

  .hero-title {
    font-size: min(2.7rem, 11.5dvw);
  }

  .bu-home {
    overflow-x: clip;
  }

  .hero-slogan {
    font-size: 1.12rem;
    letter-spacing: 0.14em;
  }

  .hero-subtitle {
    font-size: 0.8rem;
    letter-spacing: 0.08em;
    margin-bottom: 1.75rem;
  }

  .hero-overline-text {
    font-size: 0.66rem;
    letter-spacing: 0.16em;
  }

  .hero-line {
    width: 20px;
  }

  .imperial-ribbon-inner {
    font-size: 0.72rem;
    gap: 0.4rem 0.6rem;
  }

  .section-inner {
    padding: 2.25rem 1.2rem;
  }

  .section-header {
    flex-direction: column;
    align-items: flex-start;
    margin-bottom: 1.25rem;
  }

  .section-title {
    font-size: 1.58rem;
  }

  .moment-grid,
  .news-preview-grid,
  .quick-links {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .moment-img-wrap {
    height: 195px;
  }

  .vision-stats {
    grid-template-columns: repeat(2, 1fr);
  }

  .stat-item {
    border-bottom: 1px solid var(--bu-border);
    padding: 1rem 0.6rem;
  }

  .stat-item:nth-child(2),
  .stat-item:nth-child(4) {
    border-right: none;
  }

  .stat-item:nth-child(3),
  .stat-item:nth-child(4) {
    border-bottom: none;
  }

  .stat-number {
    font-size: 2rem;
  }
}

@media (max-width: 480px) {
  .hero-title {
    font-size: min(2.2rem, 12dvw);
  }

  .hero-actions {
    flex-direction: column;
    align-items: center;
  }

  .hero-btn {
    width: 100%;
    max-width: 260px;
    justify-content: center;
  }
}
</style>
