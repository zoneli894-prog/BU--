<template>
  <div class="bu-tarot">
    <!-- Control Bar -->
    <div class="tarot-sanctum-bar">
      <div class="tarot-mode-tabs">
        <button
          class="tarot-tab"
          :class="{ active: mode === 'single' }"
          @click="switchMode('single')"
        >
          ✦ 单牌 · 今日神谕
        </button>
        <button
          class="tarot-tab"
          :class="{ active: mode === 'three' }"
          @click="switchMode('three')"
        >
          ✦ 三牌阵 · 过去 / 现在 / 未来
        </button>
      </div>
      <div class="tarot-bar-actions">
        <button class="tarot-btn-small" @click="resetDeck">🔀 重新洗牌</button>
        <button class="tarot-btn-small" @click="showGallery = !showGallery">
          {{ showGallery ? '返回占卜台' : '📖 浏览22张牌面图鉴' }}
        </button>
      </div>
    </div>

    <!-- Full 22-Card Arcana Gallery -->
    <div v-if="showGallery" class="tarot-gallery">
      <p class="tarot-gallery-tip">BU 大阿卡纳全套共 {{ TAROT_DECK.length }} 张，由三班核心好汉与传世名场面联合铸造：</p>
      <div class="tarot-gallery-grid">
        <a
          v-for="card in TAROT_DECK"
          :key="card.num"
          :href="withBase(card.link)"
          class="tarot-mini-card"
        >
          <div class="tarot-mini-img">
            <img :src="withBase(card.img)" :alt="card.title" loading="lazy" />
            <span class="tarot-mini-num">{{ card.num }}</span>
          </div>
          <div class="tarot-mini-body">
            <div class="tarot-mini-title">{{ card.arcana }} · {{ card.title }}</div>
            <div class="tarot-mini-sub">{{ card.subtitle }}</div>
          </div>
        </a>
      </div>
    </div>

    <!-- Interactive Oracle Table -->
    <div v-else class="tarot-stage">
      <div class="tarot-instruction">
        <template v-if="picked.length < targetCount">
          默念你此刻最关心的事（考试 / 团建 / 摸鱼 / 运势），从下方星阵中点选
          <strong>第 {{ picked.length + 1 }} / {{ targetCount }} 张牌</strong>
          <span v-if="mode === 'three'">（{{ SPREAD_SLOTS[picked.length] }}）</span>
          ，或直接
          <button class="tarot-quick-btn" @click="quickDraw">⚡ 一键天命抽牌</button>
        </template>
        <template v-else>
          ✦ 神谕已降临！点击下方解读卡可直达对应人物或名场面档案 ✦
        </template>
      </div>

      <!-- Clickable Card Deck (12 visible cards drawn from shuffled 22-card deck for lightweight UI) -->
      <div v-if="picked.length < targetCount" class="tarot-deck-grid" :class="{ shuffling: isShuffling }">
        <button
          v-for="(item, idx) in tableDeck"
          :key="item.num + '-' + deckSeed"
          class="tarot-back-card"
          :class="{ picked: isAlreadyPicked(item.num) }"
          :disabled="isAlreadyPicked(item.num)"
          @click="pickCard(item)"
          :aria-label="'抽取第 ' + (idx + 1) + ' 张 BU 塔罗牌'"
        >
          <div class="tb-inner">
            <div class="tb-corner tb-tl"></div>
            <div class="tb-corner tb-br"></div>
            <div class="tb-diamond"><span>BU</span></div>
            <div class="tb-sub">ARCANA</div>
          </div>
        </button>
      </div>

      <!-- Revealed Spread Cards -->
      <div v-if="picked.length > 0" class="tarot-revealed-grid" :class="'cols-' + targetCount">
        <div
          v-for="(draw, i) in picked"
          :key="draw.card.num"
          class="tarot-reveal-col"
        >
          <div class="tarot-slot-label">
            <span v-if="mode === 'three'">{{ SPREAD_SLOTS[i] }}</span>
            <span v-else>今日天命主牌</span>
            <span class="orient-badge" :class="draw.reversed ? 'is-rev' : 'is-up'">
              {{ draw.reversed ? '逆位 REVERSED' : '正位 UPRIGHT' }}
            </span>
          </div>

          <div class="tarot-foil-card">
            <div class="tf-frame">
              <div class="tf-top">
                <span>{{ draw.card.num }}</span>
                <span>{{ draw.card.arcanaEn }}</span>
              </div>
              <div class="tf-art" :class="{ 'is-reversed': draw.reversed }">
                <img :src="withBase(draw.card.img)" :alt="draw.card.title" />
              </div>
              <div class="tf-bottom">
                <div class="tf-arcana">{{ draw.card.arcana }}</div>
                <div class="tf-title">{{ draw.card.title }}</div>
              </div>
            </div>
          </div>

          <div class="tarot-reading-box">
            <div class="tr-keywords">
              <span class="tr-kw-label">牌意关键词：</span>
              {{ draw.reversed ? draw.card.revKeywords : draw.card.upKeywords }}
            </div>
            <p class="tr-text">
              {{ draw.reversed ? draw.card.revMeaning : draw.card.upMeaning }}
            </p>
            <div class="tr-almanac">
              <span class="tr-good"><strong>宜：</strong>{{ draw.reversed ? draw.card.revGood : draw.card.upGood }}</span>
              <span class="tr-bad"><strong>忌：</strong>{{ draw.reversed ? draw.card.revBad : draw.card.upBad }}</span>
            </div>
            <a :href="withBase(draw.card.link)" class="tr-link">
              溯源档案：{{ draw.card.subtitle }} →
            </a>
          </div>
        </div>
      </div>

      <div v-if="picked.length === targetCount" class="tarot-done-bar">
        <button class="tarot-btn-primary" @click="resetDeck">再占一卦（重新洗牌）</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { withBase } from 'vitepress'

const SPREAD_SLOTS = ['Ⅰ · 过去之因', 'Ⅱ · 此刻之象', 'Ⅲ · 未来之兆']

// 22张 BU 大阿卡纳（真实人物 + 经典名场面）
const TAROT_DECK = [
  {
    num: '0',
    arcana: '愚者',
    arcanaEn: 'THE FOOL',
    title: '蒋狗 · 电瓶车疾驰',
    subtitle: '蒋诗瀚（蒋狗）',
    img: '/images/events/jsh-scooter.jpg',
    link: '/members/jiang-shihan',
    upKeywords: '说走就走 · 快乐无畏 · 新起点',
    revKeywords: '刹车失灵 · 冲动整活 · 被顺哥抓包',
    upMeaning: '就像蒋狗骑着电瓶车带兄弟冲向下一个烧烤摊，今日宇宙鼓励你甩掉内耗，迈出看似离谱但超级快乐的第一步！',
    revMeaning: '步伐迈得太野容易在拐角撞见班主任。行动前先看两眼后视镜，别把“开心PK”搞成社死现场。',
    upGood: '约饭、即兴出行、开启新坑',
    upBad: '瞻前顾后、独自emo',
    revGood: '稳住车把、多听劝',
    revBad: '无脑梭哈、不看群消息',
  },
  {
    num: 'I',
    arcana: '魔术师',
    arcanaEn: 'THE MAGICIAN',
    title: '张老大爷 · 换头神术',
    subtitle: '张彭博（张老大爷）',
    img: '/images/avatars/zhang-pengbo.jpg',
    link: '/members/zhang-pengbo',
    upKeywords: '降维打击 · 隐藏实力 · 巧手造物',
    revKeywords: '摸鱼过头 · 忘存草稿 · 懒得出手',
    upMeaning: '张伯伯面无表情考出英语 145 顺手把希沃全换成 .ico——你手里其实早就有破局的工具，今天只管淡定出手。',
    revMeaning: '明明实力在线却想当一条安静的咸鱼。小心灵感一闪而过没记下来，记得随时 Ctrl+S。',
    upGood: '写代码、攻克难题、低调装杯',
    upBad: '妄自菲薄',
    revGood: '先列清单再开工',
    revBad: '死磕到凌晨三点',
  },
  {
    num: 'II',
    arcana: '女祭司',
    arcanaEn: 'THE HIGH PRIESTESS',
    title: '李美女 · 颜值镇场',
    subtitle: '李镇佑（李美女）',
    img: '/images/events/reunion-lzy-mahjong.jpg',
    link: '/members/li-zhenyou',
    upKeywords: '直觉精准 · 优雅从容 · 暗中掌控',
    revKeywords: '野史受害 · 欲言又止 · 被误解',
    upMeaning: '李美女坐镇牌桌波澜不惊，你今天的第六感异常敏锐！不用大声喧哗，微笑着静观其变就能赢得全场信任。',
    revMeaning: '小心像《黄大神传》一样莫名其妙替别人背锅。遇到离谱传言及时澄清，别让谣言越传越像正史。',
    upGood: '相信直觉、组织聚会、安静倾听',
    upBad: '情绪上头',
    revGood: '有话直说、核实消息',
    revBad: '替人背锅',
  },
  {
    num: 'III',
    arcana: '皇后',
    arcanaEn: 'THE EMPRESS',
    title: '毕业首聚 · 火锅满席',
    subtitle: '2024.07 BU 毕业首聚',
    img: '/images/events/tb-2407-toast.jpg',
    link: '/news/reunions-2022-2026',
    upKeywords: '丰盛富足 · 兄弟干杯 · 烟火幸福',
    revKeywords: '吃太撑了 · 账单警告 · 精力透支',
    upMeaning: '毛肚鸭肠下锅，兄弟举杯碰碗！今日财运与口福双双爆棚，是适合犒劳自己、收获温暖回馈的大吉之日。',
    revMeaning: '过度放纵容易让钱包或胃发出警报。享受快乐的同时记得找赖总帮忙算算预算，量力而行。',
    upGood: '大吃一顿、联系老友、享受生活',
    upBad: '委屈自己',
    revGood: '清淡饮食、理性消费',
    revBad: '报复性熬夜',
  },
  {
    num: 'IV',
    arcana: '皇帝',
    arcanaEn: 'THE EMPEROR',
    title: '半胱氨酸 · 顺哥圣旨',
    subtitle: '陈延顺（cys / 顺哥）',
    img: '/images/avatars/chen-yanshun.jpg',
    link: '/members/chen-yanshun',
    upKeywords: '绝对权威 · 先抑后扬 · 秩序掌控',
    revKeywords: '过度严厉 · 突然点名 · 周末加班',
    upMeaning: '“纵有千言万语无从说起……祝大家周末愉快！”今日适合立规矩、定目标，严厉的外壳下藏着令人破防的好结果。',
    revMeaning: '警惕来自上级、导师或 DDL 的突袭点名！别试图硬刚权威，顺毛捋才是生存王道。',
    upGood: '制定计划、推进正事、主动汇报',
    upBad: '踩点拖延',
    revGood: '低调避锋芒、提前交作业',
    revBad: '当面顶撞老板/老师',
  },
  {
    num: 'V',
    arcana: '教皇',
    arcanaEn: 'THE HIEROPHANT',
    title: '数学王 · 冬勤黑板天书',
    subtitle: '王冬勤（数学王·冬勤）',
    img: '/images/avatars/wang-dongqin.jpg',
    link: '/members/',
    upKeywords: '名师指点 · 融会贯通 · 贵人相助',
    revKeywords: '思路卡壳 · 教条主义 · 听天书',
    upMeaning: '“基本知识、熟悉、理解”——今日学业/工作运极佳，卡了很久的难题有望被大佬一句话点通，醍醐灌顶！',
    revMeaning: '别死套旧模板，换个离经叛道的解法也许柳暗花明。听不懂的时候大胆提问，别假装点头。',
    upGood: '请教前辈、复盘总结、啃硬骨头',
    upBad: '闭门造车',
    revGood: '跳出定式思维',
    revBad: '死记硬背',
  },
  {
    num: 'VI',
    arcana: '恋人',
    arcanaEn: 'THE LOVERS',
    title: '世纪握手 · 今日开心PK',
    subtitle: '城北徐公 × 蒋狗名画',
    img: '/images/events/happy-pk-2022.jpg',
    link: '/members/xu_chenluo',
    upKeywords: '绝佳默契 · 统一战线 · 双向奔赴',
    revKeywords: '互相甩锅 · 选择困难 · 塑料兄弟',
    upMeaning: '正如徐公与蒋狗在讲台达成世纪握手，今日人际与合作运拉满！哪怕平时互损的搭档，关键时刻也能和你打出神配合。',
    revMeaning: '面临二选一时别再摇摆不定，更别在点外卖和选聚餐地点上争执半小时——抛硬币吧！',
    upGood: '组队开黑、强强联合、勇敢表态',
    upBad: '单打独斗',
    revGood: '果断拍板',
    revBad: '犹豫内耗',
  },
  {
    num: 'VII',
    arcana: '战车',
    arcanaEn: 'THE CHARIOT',
    title: '秦哥 · 薄荷绿裤帅气出场',
    subtitle: '秦煦杨（2022初代团建）',
    img: '/images/events/qinge-2022-poster.jpg',
    link: '/members/qin-xuyang',
    upKeywords: '气场全开 · 势不可挡 · 闪亮登场',
    revKeywords: '过于高调 · 方向跑偏 · 步子迈太大',
    upMeaning: '白鸭舌帽配荧光薄荷绿长裤踏阶登亭——今日你是自带 BGM 的绝对主角！只要坚定目标往前冲，没人能拦得住你。',
    revMeaning: '冲得太猛小心走错片场。先确认终点在哪，再踩油门展示你的高光排面。',
    upGood: '展示成果、主动出击、大胆穿搭',
    upBad: '畏首畏尾',
    revGood: '核对路线与细节',
    revBad: '盲目加速',
  },
  {
    num: 'VIII',
    arcana: '力量',
    arcanaEn: 'STRENGTH',
    title: '文基廷 · 注意看这个男人',
    subtitle: '2023 酿酒公开处刑名场面',
    img: '/images/events/brewing-man-2023.jpg',
    link: '/news/brewing-legend-2023',
    upKeywords: '胆识过人 · 梁山豪气 · 化险为夷',
    revKeywords: '勇气过剩 · 贴脸开大 · 险些翻车',
    upMeaning: '敢把顺哥“小酌几杯”放上大屏的顶级勇气加持于你！面对棘手挑战，只要底气十足、用魔法打败魔法，就能赢得满堂喝彩。',
    revMeaning: '整活有度，切忌在危险边缘疯狂试探。留三分余地，好汉不吃眼前亏。',
    upGood: '勇敢发声、挑战高难目标',
    upBad: '怯场退缩',
    revGood: '见好就收',
    revBad: '无脑贴脸开大',
  },
  {
    num: 'IX',
    arcana: '隐者',
    arcanaEn: 'THE HERMIT',
    title: '小眼睛 · 沙发松弛躺平',
    subtitle: '张景涵（小眼睛）',
    img: '/images/events/zjh-sofa.jpg',
    link: '/members/zhang-jinghan',
    upKeywords: '极致松弛 · 独处充电 · 看透红尘',
    revKeywords: '躺得太久 · 错过热闹 · 社交失联',
    upMeaning: '泰山崩于前而眼不睁大！今天最明智的选择是给自己留一段安静充电时光，在喧嚣世界里稳稳守住自己的节奏。',
    revMeaning: '宅太久容易长蘑菇，偶尔也要从沙发上翻个身回一下群消息，不然兄弟们以为你飞升了。',
    upGood: '午睡、听歌、专注做自己的事',
    upBad: '无效社交',
    revGood: '出门晒晒太阳',
    revBad: '彻底失联',
  },
  {
    num: 'X',
    arcana: '命运之轮',
    arcanaEn: 'WHEEL OF FORTUNE',
    title: '阿房宫赋英文版孤本',
    subtitle: 'Goose Side Male Father',
    img: '/images/events/epang-en-1.jpg',
    link: '/articles/epang-english',
    upKeywords: '神来之笔 · 意外转机 · 脑洞爆表',
    revKeywords: '翻车谐音 · 计划突变 · 离谱发展',
    upMeaning: '杜牧变 Belly Wood，咸阳变 Salty Sheep！命运之轮正朝充满惊喜的方向转动，一个看似离谱的巧合将带来意想不到的好运。',
    revMeaning: '事情走向可能比机翻古文还魔幻，别跟突发状况较劲，顺势接梗反而能笑到最后。',
    upGood: '头脑风暴、尝试新奇点子',
    upBad: '刻板较真',
    revGood: '准备 Plan B、保持幽默感',
    revBad: '怨天尤人',
  },
  {
    num: 'XI',
    arcana: '正义',
    arcanaEn: 'JUSTICE',
    title: '黎宇聘 · 英语136战神',
    subtitle: '黎宇骋（BU 秘书长）',
    img: '/images/avatars/li-yucheng.jpg',
    link: '/members/li-yucheng',
    upKeywords: '一分耕耘 · 精准公正 · 全科收割',
    revKeywords: '名字写错 · 细节疏漏 · 失衡焦虑',
    upMeaning: '手握小本本的铁面秘书长降临！今日付出必有等值回报，考试、评审或谈判都会朝着公正有利的方向落锤。',
    revMeaning: '千万检查名字和关键数字有没有写错（比如把“骋”写成“聘”）！细节决定成败。',
    upGood: '查漏补缺、公平交易、稳扎稳打',
    upBad: '投机取巧',
    revGood: '反复校对文本与数据',
    revBad: '粗心大意',
  },
  {
    num: 'XII',
    arcana: '倒吊人',
    arcanaEn: 'THE HANGED MAN',
    title: '德布罗燚 · 幽冥双绿光',
    subtitle: '艺体节荧光棒名画',
    img: '/images/events/yitijie-glow-feifei.jpg',
    link: '/members/yang-zhongyi',
    upKeywords: '换个视角 · 喜剧献身 · 苦中作乐',
    revKeywords: '僵持不下 · 无端内耗 · 白忙一场',
    upMeaning: '哪怕两根绿荧光棒同时打在脸上，照样能成为艺体节流传千古的世界名画！换个角度看眼前的窘境，你会发现它其实挺好笑的。',
    revMeaning: '别再为了不值得的事倒挂受罪了，赶紧松手换赛道，海阔天空。',
    upGood: '自嘲解围、转换思路',
    upBad: '钻牛角尖',
    revGood: '及时止损',
    revBad: '硬撑到底',
  },
  {
    num: 'XIII',
    arcana: '死神',
    arcanaEn: 'DEATH',
    title: '氢气尾气 · 等下出棺',
    subtitle: 'QQ 自动回复社死惨案',
    img: '/images/events/h2-corpse.png',
    link: '/articles/corpse-and-memes',
    upKeywords: '社死重生 · 旧篇落幕 · 破而后立',
    revKeywords: '念念不忘 · 害怕改变 · 拖延翻篇',
    upMeaning: '别怕“死神”！就像姐妹帮覆灭才迎来 BU 建国、社死一次就能封神一样，某个纠结的旧阶段即将彻底翻篇，迎来爽快新生！',
    revMeaning: '抓着过期的尴尬或旧习惯不放只会拖慢脚步。关掉那个中二自动回复，勇敢开启新章节吧。',
    upGood: '断舍离、彻底翻篇、重新出发',
    upBad: '反复咀嚼旧尴尬',
    revGood: '正视变化',
    revBad: '原地踏步',
  },
  {
    num: 'XIV',
    arcana: '节制',
    arcanaEn: 'TEMPERANCE',
    title: '德布罗燚 · 麻将闭目悟道',
    subtitle: '2026 盛夏团建牌桌名画',
    img: '/images/events/reunion-mj-zen.jpg',
    link: '/news/reunions-2022-2026',
    upKeywords: '心平气和 · 牌桌修仙 · 动静平衡',
    revKeywords: '节奏大乱 · 急于求成 · 心浮气躁',
    upMeaning: '周围人人低头看手机，唯独你仰头闭目进入禅定境界。今日宜慢火细熬、调和矛盾，越稳越能自摸绝张。',
    revMeaning: '心态有点浮躁，别急着一口气把所有事干完，先深呼吸喝口冰阔落降降温。',
    upGood: '劳逸结合、耐心打磨、调解纠纷',
    upBad: '急躁冒进',
    revGood: '放慢节奏、补个觉',
    revBad: '情绪化决策',
  },
  {
    num: 'XV',
    arcana: '恶魔',
    arcanaEn: 'THE DEVIL',
    title: '课间大片 · 荆轲刺秦王',
    subtitle: '罗文浩 × 李泚钰 × giao巫',
    img: '/images/events/jingke-stab.jpg',
    link: '/news/jingke-assassination',
    upKeywords: '戏瘾难挡 · 诱惑满满 · 极致上头',
    revKeywords: '一秒破功 · 挣脱束缚 · 迷途知返',
    upMeaning: '图穷教鞭见！今天某个极度诱人的快乐源泉（游戏/美食/整活）正疯狂向你招手——尽情享受可以，但小心门缝里的狗仔镜头！',
    revMeaning: '被门口偷拍镜头瞬间惊醒！你即将摆脱某个让你上头摸鱼的坏习惯，重掌生活主动权。',
    upGood: '释放天性、适度放纵、享受快乐',
    upBad: '沉迷过头误正事',
    revGood: '戒掉内耗与拖延',
    revBad: '明知是坑还往里跳',
  },
  {
    num: 'XVI',
    arcana: '高塔',
    arcanaEn: 'THE TOWER',
    title: 'xsc · AI 小丑震撼出世',
    subtitle: '谢事成（宣传部长写真集）',
    img: '/images/events/xsc-ai-clown.jpg',
    link: '/members/xie-shicheng',
    upKeywords: '画风突变 · 意外爆点 · 颠覆认知',
    revKeywords: '虚惊一场 · 险过一关 · 强撑体面',
    upMeaning: '原本是一张平平无奇的公园立正照，下一秒被兄弟一键魔改成震撼全群的小丑大片！今天可能有出乎意料的突袭变故，但拆掉旧壳后反而笑果拉满。',
    revMeaning: '原本担心的“大雷”其实只是虚惊一场，稳住表情包，体面还在！',
    upGood: '顺势破局、拥抱反转',
    upBad: '死守脆弱计划',
    revGood: '排查隐患、备份数据',
    revBad: '侥幸心理',
  },
  {
    num: 'XVII',
    arcana: '星星',
    arcanaEn: 'THE STAR',
    title: '李总 · 太空步与班长荣光',
    subtitle: '李科瑶（迈克尔·杰科瑶）',
    img: '/images/events/yitijie-mj-keyao.jpg',
    link: '/members/li-keyao',
    upKeywords: '闪耀希望 · 天生星运 · 梦想成真',
    revKeywords: '自信动摇 · 灯光暗淡 · 暂时疲惫',
    upMeaning: '从初2018级1班班长、校园电视台到艺体节太空步封神——希望之星正在头顶闪耀！你长期坚持的热爱即将迎来高光时刻。',
    revMeaning: '偶尔怀疑自己很正常，翻翻过去的高光战绩，你远比自己想象得更耀眼。',
    upGood: '展示才华、许愿立 Flag、大胆追梦',
    upBad: '自我怀疑',
    revGood: '休整充能、找朋友夸夸',
    revBad: '拿短板比别人长板',
  },
  {
    num: 'XVIII',
    arcana: '月亮',
    arcanaEn: 'THE MOON',
    title: '暑期团建 · 染钟楼谜团',
    subtitle: '2025.07 暗夜推理大战',
    img: '/images/events/tb-2507-clocktower.jpg',
    link: '/news/reunions-2022-2026',
    upKeywords: '迷雾重重 · 暗流涌动 · 谨防狼人',
    revKeywords: '真相大白 · 迷雾散尽 · 抓出内鬼',
    upMeaning: '就像《染·钟楼谜团》入夜闭眼阶段，眼下信息还不完全明朗，有人在暗中演戏。先别急着轻信表面说辞，让子弹飞一会儿！',
    revMeaning: '天亮了！困扰你多日的误会或谜团即将水落石出，看清真相后心里瞬间敞亮。',
    upGood: '多留个心眼、收集信息、暗中观察',
    upBad: '轻信传言、盲目站队',
    revGood: '揭晓答案、解开心结',
    revBad: '继续胡思乱想',
  },
  {
    num: 'XIX',
    arcana: '太阳',
    arcanaEn: 'THE SUN',
    title: '老吴 · BROTHER UNION 笑颜',
    subtitle: '吴诗迪（老吴 / 唔西迪西）',
    img: '/images/events/wushidi-bu-tee.jpg',
    link: '/members/wu-shidi',
    upKeywords: '超级大吉 · 万事顺遂 · 灿烂破局',
    revKeywords: '小有延迟 · 开心打折 · 注意防晒',
    upMeaning: '全牌组顶级欧皇大吉牌！老吴身穿 BROTHER UNION 文化衫的灿烂笑容照亮全场——今日能量满格、贵人云集，想做的事大胆去干，必成！',
    revMeaning: '好运仍在路上，只是堵了一会儿车，稍微多给一点耐心，阳光马上就到。',
    upGood: '告白、面试、抽卡、组织团建',
    upBad: '悲观叹气',
    revGood: '保持好心情、稳步推进',
    revBad: '因为小插曲坏了兴致',
  },
  {
    num: 'XX',
    arcana: '审判',
    arcanaEn: 'JUDGEMENT',
    title: '段diao · 147分与118操行',
    subtitle: '段旭东（六边形全科战神）',
    img: '/images/events/group-no1-duan.jpg',
    link: '/members/duan-xudong',
    upKeywords: '高分觉醒 · 荣登榜首 · 实力加冕',
    revKeywords: '自我苛责 · 错过风口 · 犹豫复盘',
    upMeaning: '嘴叼棒棒糖照拿操行 118 第一与英语 147！过往的积累即将迎来高光检阅，属于你的荣耀时刻已吹响号角。',
    revMeaning: '别因为一次小失误就全盘否定自己，复盘完立刻向前看，下一场翻盘很轻松。',
    upGood: '交卷、冲刺 KPI、迎接考核',
    upBad: '临阵退缩',
    revGood: '客观复盘、轻装上阵',
    revBad: '过度完美主义',
  },
  {
    num: 'XXI',
    arcana: '世界',
    arcanaEn: 'THE WORLD',
    title: '2026 盛夏全员大合照',
    subtitle: '只要哥几个聚齐，哪里都是三班后排',
    img: '/images/events/tb-2608-group.jpg',
    link: '/news/reunions-2022-2026',
    upKeywords: '圆满收官 · 江湖重聚 · 羁绊永恒',
    revKeywords: '临门一脚 · 差一点圆满 · 期待下次',
    upMeaning: '大阿卡纳终极圆满之牌！从 2018 资阳中学初遇到 2026 六度团建重聚，你当前在意的事情即将迎来最体面、最温暖的完美结局！',
    revMeaning: '距离彻底大功告成只差最后 5% 的收尾工作，别半途而废，坚持做完就能开香槟！',
    upGood: '收尾大项目、重逢老友、庆祝胜利',
    upBad: '虎头蛇尾',
    revGood: '补齐最后一块拼图',
    revBad: '在99%处松懈',
  },
]

const mode = ref('single')
const showGallery = ref(false)
const isShuffling = ref(false)
const deckSeed = ref(1)
const tableDeck = ref([])
const picked = ref([])

const targetCount = computed(() => (mode.value === 'three' ? 3 : 1))

function shuffle(arr) {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function dealDeck() {
  tableDeck.value = shuffle(TAROT_DECK).slice(0, 12)
  deckSeed.value++
}

function resetDeck() {
  picked.value = []
  showGallery.value = false
  isShuffling.value = true
  dealDeck()
  setTimeout(() => {
    isShuffling.value = false
  }, 360)
}

function switchMode(next) {
  mode.value = next
  resetDeck()
}

function isAlreadyPicked(num) {
  return picked.value.some((p) => p.card.num === num)
}

function pickCard(card) {
  if (picked.value.length >= targetCount.value || isAlreadyPicked(card.num)) return
  // 35% 概率逆位，正逆位平衡有趣
  const reversed = Math.random() < 0.35
  picked.value.push({ card, reversed })
}

function quickDraw() {
  const remaining = tableDeck.value.filter((c) => !isAlreadyPicked(c.num))
  const need = targetCount.value - picked.value.length
  const chosen = shuffle(remaining).slice(0, need)
  chosen.forEach((c) => pickCard(c))
}

dealDeck()
</script>

<style scoped>
.bu-tarot {
  max-width: 980px;
  margin: 1.5rem auto 2.5rem;
}

.tarot-sanctum-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  padding: 0.85rem 1.1rem;
  border-radius: 12px;
  background: linear-gradient(135deg, #0b1324, #172542);
  border: 1px solid rgba(201, 169, 110, 0.45);
  margin-bottom: 1.4rem;
}

.tarot-mode-tabs {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.tarot-tab {
  padding: 0.48rem 1rem;
  border-radius: 8px;
  border: 1px solid rgba(201, 169, 110, 0.32);
  background: transparent;
  color: rgba(236, 232, 223, 0.82);
  font-size: 0.86rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.tarot-tab.active,
.tarot-tab:hover {
  background: var(--bu-gold);
  color: #0b1324;
  border-color: var(--bu-gold);
}

.tarot-bar-actions {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.tarot-btn-small {
  padding: 0.45rem 0.85rem;
  border-radius: 8px;
  border: 1px solid rgba(201, 169, 110, 0.45);
  background: rgba(255, 255, 255, 0.06);
  color: var(--bu-gold-light);
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.tarot-btn-small:hover {
  background: rgba(201, 169, 110, 0.22);
}

.tarot-instruction {
  text-align: center;
  font-size: 0.94rem;
  color: var(--bu-text);
  margin-bottom: 1.35rem;
  line-height: 1.7;
}

.tarot-quick-btn {
  margin-left: 0.35rem;
  padding: 0.28rem 0.8rem;
  border-radius: 999px;
  border: 1px solid var(--bu-gold);
  background: var(--bu-navy);
  color: var(--bu-gold-light);
  font-size: 0.82rem;
  font-weight: 700;
  cursor: pointer;
}

.tarot-quick-btn:hover {
  background: var(--bu-gold);
  color: #0b1324;
}

/* Deck Grid */
.tarot-deck-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 0.85rem;
  margin-bottom: 2rem;
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.tarot-deck-grid.shuffling {
  opacity: 0.45;
  transform: scale(0.97);
}

.tarot-back-card {
  aspect-ratio: 2 / 3.2;
  padding: 6px;
  border-radius: 10px;
  border: 1px solid rgba(201, 169, 110, 0.6);
  background:
    radial-gradient(circle at 50% 35%, rgba(201, 169, 110, 0.22), transparent 60%),
    linear-gradient(155deg, #0b1326 0%, #1a2a4c 55%, #091020 100%);
  cursor: pointer;
  box-shadow: 0 8px 18px rgba(10, 17, 32, 0.22);
  transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.28s ease, opacity 0.25s ease;
}

.tarot-back-card:hover:not(:disabled) {
  transform: translateY(-8px) rotate(-1.5deg);
  box-shadow: 0 16px 30px rgba(10, 17, 32, 0.35), 0 0 18px rgba(201, 169, 110, 0.35);
}

.tarot-back-card.picked {
  opacity: 0.22;
  transform: scale(0.92);
  cursor: default;
}

.tb-inner {
  position: relative;
  height: 100%;
  border-radius: 6px;
  border: 1px solid rgba(201, 169, 110, 0.45);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
}

.tb-corner {
  position: absolute;
  width: 10px;
  height: 10px;
}

.tb-tl { top: 4px; left: 4px; border-top: 1.5px solid var(--bu-gold); border-left: 1.5px solid var(--bu-gold); }
.tb-br { bottom: 4px; right: 4px; border-bottom: 1.5px solid var(--bu-gold); border-right: 1.5px solid var(--bu-gold); }

.tb-diamond {
  width: 40px;
  height: 40px;
  border: 1.5px solid var(--bu-gold);
  transform: rotate(45deg);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Cormorant Garamond', 'Georgia', serif;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--bu-gold-light);
}

.tb-diamond span {
  transform: rotate(-45deg);
  letter-spacing: 0.08em;
}

.tb-sub {
  margin-top: 0.35rem;
  font-family: 'Cormorant Garamond', 'Georgia', serif;
  font-size: 0.62rem;
  letter-spacing: 0.2em;
  color: rgba(221, 197, 148, 0.72);
}

/* Revealed Cards */
.tarot-revealed-grid {
  display: grid;
  gap: 1.5rem;
  margin-top: 0.5rem;
}

.tarot-revealed-grid.cols-1 {
  grid-template-columns: minmax(0, 440px);
  justify-content: center;
}

.tarot-revealed-grid.cols-3 {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.tarot-reveal-col {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  animation: tarotPop 0.55s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes tarotPop {
  from { opacity: 0; transform: translateY(18px) scale(0.95); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

.tarot-slot-label {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--bu-navy);
}

.dark .tarot-slot-label {
  color: var(--bu-gold-light);
}

.orient-badge {
  padding: 0.16rem 0.55rem;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 700;
}

.orient-badge.is-up {
  background: rgba(201, 169, 110, 0.22);
  color: var(--bu-gold-dark);
  border: 1px solid var(--bu-gold);
}

.dark .orient-badge.is-up {
  color: var(--bu-gold-light);
}

.orient-badge.is-rev {
  background: rgba(185, 58, 45, 0.16);
  color: #b93a2d;
  border: 1px solid rgba(185, 58, 45, 0.45);
}

.dark .orient-badge.is-rev {
  color: #f39388;
}

.tarot-foil-card {
  padding: 10px;
  border-radius: 14px;
  background: linear-gradient(150deg, #0b1324 0%, #1b2c4e 55%, #0c1528 100%);
  border: 2px solid var(--bu-gold);
  box-shadow: 0 16px 36px rgba(10, 17, 32, 0.3);
}

.tf-frame {
  border: 1px solid rgba(221, 197, 148, 0.45);
  border-radius: 8px;
  padding: 0.7rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.tf-top {
  display: flex;
  justify-content: space-between;
  font-family: 'Cormorant Garamond', 'Georgia', serif;
  font-size: 0.78rem;
  letter-spacing: 0.14em;
  color: var(--bu-gold-light);
  font-weight: 700;
}

.tf-art {
  aspect-ratio: 4 / 4.4;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid rgba(201, 169, 110, 0.5);
  background: #060a14;
}

.tf-art img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  border: none !important;
  border-radius: 0 !important;
  transition: transform 0.5s ease;
}

.tf-art.is-reversed img {
  transform: rotate(180deg);
}

.tf-bottom {
  text-align: center;
  padding-top: 0.15rem;
}

.tf-arcana {
  font-family: 'Noto Serif SC', 'Georgia', serif;
  font-size: 1.08rem;
  font-weight: 700;
  color: var(--bu-gold-light);
  letter-spacing: 0.12em;
}

.tf-title {
  font-size: 0.82rem;
  color: rgba(244, 240, 232, 0.86);
  margin-top: 0.15rem;
}

.tarot-reading-box {
  padding: 1.05rem 1.15rem;
  border-radius: 12px;
  background: var(--bu-ivory);
  border: 1px solid var(--bu-border);
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  flex: 1;
}

.tr-keywords {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--bu-gold-dark);
}

.dark .tr-keywords {
  color: var(--bu-gold);
}

.tr-kw-label {
  color: var(--bu-text-light);
  font-weight: 600;
}

.tr-text {
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.68;
  color: var(--bu-text);
  flex: 1;
}

.tr-almanac {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-size: 0.8rem;
  padding: 0.55rem 0.7rem;
  border-radius: 8px;
  background: var(--vp-c-bg);
  border: 1px solid var(--bu-border);
}

.tr-good strong { color: #2b7a4b; }
.tr-bad strong { color: #b83b2e; }
.dark .tr-good strong { color: #67d195; }
.dark .tr-bad strong { color: #f28b80; }

.tr-link {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--bu-navy);
  text-decoration: none;
}

.dark .tr-link {
  color: var(--bu-gold-light);
}

.tr-link:hover {
  text-decoration: underline;
}

.tarot-done-bar {
  text-align: center;
  margin-top: 1.75rem;
}

.tarot-btn-primary {
  padding: 0.82rem 1.85rem;
  border-radius: 8px;
  border: 1px solid var(--bu-gold);
  background: linear-gradient(135deg, #1a2744, #2a3d66);
  color: var(--bu-gold-light);
  font-size: 0.94rem;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.tarot-btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 24px rgba(26, 39, 68, 0.26);
}

/* Gallery */
.tarot-gallery-tip {
  font-size: 0.9rem;
  color: var(--bu-text-light);
  margin: 0 0 1rem;
}

.tarot-gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(175px, 1fr));
  gap: 0.95rem;
}

.tarot-mini-card {
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid rgba(201, 169, 110, 0.4);
  background: var(--vp-c-bg);
  text-decoration: none !important;
  color: inherit;
  transition: transform 0.25s ease, border-color 0.25s ease;
}

.tarot-mini-card:hover {
  transform: translateY(-4px);
  border-color: var(--bu-gold);
}

.tarot-mini-img {
  position: relative;
  height: 150px;
  background: #0a1222;
}

.tarot-mini-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  border: none !important;
  border-radius: 0 !important;
}

.tarot-mini-num {
  position: absolute;
  top: 6px;
  left: 6px;
  padding: 0.1rem 0.45rem;
  border-radius: 3px;
  background: rgba(9, 16, 32, 0.85);
  color: var(--bu-gold-light);
  font-family: 'Cormorant Garamond', 'Georgia', serif;
  font-size: 0.72rem;
  font-weight: 700;
}

.tarot-mini-body {
  padding: 0.65rem 0.75rem;
}

.tarot-mini-title {
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--bu-navy);
}

.dark .tarot-mini-title {
  color: var(--bu-gold-light);
}

.tarot-mini-sub {
  font-size: 0.74rem;
  color: var(--bu-text-light);
  margin-top: 0.15rem;
}

@media (max-width: 820px) {
  .tarot-deck-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 0.65rem;
  }

  .tarot-revealed-grid.cols-3 {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .tarot-deck-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 0.55rem;
  }

  .tarot-sanctum-bar {
    flex-direction: column;
    align-items: stretch;
  }

  .tarot-mode-tabs,
  .tarot-bar-actions {
    justify-content: center;
  }
}
</style>
