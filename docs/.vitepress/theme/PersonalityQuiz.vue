<template>
  <div class="bu-quiz">
    <!-- Intro Stage -->
    <div v-if="stage === 'intro'" class="quiz-card quiz-intro">
      <div class="quiz-eyebrow">IMPERIAL ARCHIVE · PERSONALITY ORACLE</div>
      <h2 class="quiz-heading">你是哪种 BU 人格？</h2>
      <p class="quiz-lead">
        高2024届3班三大阵营并立——<strong>BU 本部</strong>、<strong>梁山好汉</strong>与<strong>皇家保皇派</strong>。
        系统将从三班抽象题库（共 {{ QUESTION_BANK.length }} 题）中随机抽取 <strong>{{ QUESTIONS_PER_ROUND }} 道灵魂考题</strong>，鉴定你的本命好汉与归属阵营！
      </p>

      <div class="faction-preview">
        <div class="fp-chip fp-bu">
          <span class="fp-dot"></span>
          <span><strong>BU 阵营</strong> · 建国元老 / 六部尚书 / 团建群星</span>
        </div>
        <div class="fp-chip fp-liangshan">
          <span class="fp-dot"></span>
          <span><strong>梁山阵营</strong> · 文基廷 / 丁瑞 / 黄陈磷瑜</span>
        </div>
        <div class="fp-chip fp-royalist">
          <span class="fp-dot"></span>
          <span><strong>保皇阵营</strong> · 徐晨洛 / 陈延顺</span>
        </div>
      </div>

      <button class="quiz-btn-primary" @click="startQuiz">
        <span>开始人格鉴定（随机抽 {{ QUESTIONS_PER_ROUND }} 题）</span>
      </button>
    </div>

    <!-- Question Stage -->
    <div v-else-if="stage === 'playing'" class="quiz-card quiz-question-box">
      <div class="quiz-progress-head">
        <span class="quiz-step-label">第 {{ currentIndex + 1 }} / {{ activeQuestions.length }} 题</span>
        <span class="quiz-step-tag">{{ currentQuestion.scene }}</span>
      </div>
      <div class="quiz-progress-track">
        <div class="quiz-progress-fill" :style="{ width: progressPct + '%' }"></div>
      </div>

      <h3 class="quiz-q-title">{{ currentQuestion.prompt }}</h3>

      <div class="quiz-options">
        <button
          v-for="(opt, idx) in currentQuestion.options"
          :key="idx"
          class="quiz-option-btn"
          @click="selectOption(opt)"
        >
          <span class="quiz-opt-letter">{{ ['A', 'B', 'C', 'D'][idx] }}</span>
          <span class="quiz-opt-text">{{ opt.text }}</span>
        </button>
      </div>

      <div class="quiz-footer-bar">
        <button v-if="currentIndex > 0" class="quiz-btn-ghost" @click="goPrev">← 返回上一题</button>
        <span v-else class="quiz-hint">请凭第一直觉作答，严禁查阅顺哥圣旨</span>
        <button class="quiz-btn-ghost" @click="startQuiz">重新抽题</button>
      </div>
    </div>

    <!-- Result Stage -->
    <div v-else-if="stage === 'result' && topResult" class="quiz-card quiz-result">
      <div class="result-stamp">BU 皇家档案馆 · 人格鉴定书</div>

      <div class="result-hero">
        <div class="result-avatar-ring" :class="'ring-' + topResult.factionKey">
          <img :src="withBase(topResult.avatar)" :alt="topResult.name" />
        </div>
        <div class="result-meta">
          <div class="result-faction-badge" :class="'faction-' + topResult.factionKey">
            <span>{{ FACTION_META[topResult.factionKey].icon }}</span>
            <span>{{ FACTION_META[topResult.factionKey].label }}</span>
          </div>
          <h2 class="result-name">
            {{ topResult.name }}
            <span class="result-nick">「{{ topResult.nickname }}」</span>
          </h2>
          <p class="result-role">{{ topResult.role }}</p>
          <p class="result-match">灵魂契合度：<strong>{{ topResult.matchPct }}%</strong></p>
        </div>
      </div>

      <blockquote class="result-verdict">
        {{ topResult.verdict }}
      </blockquote>

      <div class="result-faction-note" :class="'note-' + topResult.factionKey">
        <strong>阵营批注：</strong>{{ FACTION_META[topResult.factionKey].desc }}
      </div>

      <!-- 4 Core Dimension Bars -->
      <div class="trait-bars">
        <div v-for="bar in traitBars" :key="bar.key" class="trait-row">
          <div class="trait-head">
            <span>{{ bar.label }}</span>
            <span>{{ bar.value }}%</span>
          </div>
          <div class="trait-track">
            <div class="trait-fill" :style="{ width: bar.value + '%' }"></div>
          </div>
        </div>
      </div>

      <div class="result-actions">
        <a :href="withBase(topResult.link)" class="quiz-btn-primary">
          查看 {{ topResult.name }} 的人物介绍页 →
        </a>
        <button class="quiz-btn-secondary" @click="copySummary">
          {{ copied ? '✓ 已复制鉴定结果' : '复制战绩炫耀' }}
        </button>
        <button class="quiz-btn-ghost" @click="startQuiz">
          换一批题再测一次
        </button>
      </div>

      <!-- Runner-ups -->
      <div class="runner-ups" v-if="runnerUps.length">
        <div class="runner-title">其他高契合度潜伏人格</div>
        <div class="runner-grid">
          <a
            v-for="r in runnerUps"
            :key="r.name"
            :href="withBase(r.link)"
            class="runner-card"
          >
            <img :src="withBase(r.avatar)" :alt="r.name" class="runner-avatar" />
            <div class="runner-info">
              <div class="runner-name">{{ r.name }} <small>({{ r.nickname }})</small></div>
              <div class="runner-sub">
                <span class="runner-f-tag" :class="'faction-' + r.factionKey">{{ FACTION_META[r.factionKey].short }}</span>
                <span>契合 {{ r.matchPct }}%</span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { withBase } from 'vitepress'

const QUESTIONS_PER_ROUND = 7

// 阵营定义严格按要求划分：
// 保皇：徐晨洛、陈延顺
// 梁山：文基廷、丁瑞、黄陈磷瑜
// BU：其余全部成员
const FACTION_META = {
  bu: {
    label: 'BU 阵营 · Brother Union 本部',
    short: 'BU 阵营',
    icon: '🛡️',
    desc: '你是纯血 Brother Union 嫡系战力！信奉“始于三班，忠于整活”，团建必冲前排，群聊永不掉链子。',
  },
  liangshan: {
    label: '梁山阵营 · 梁山好汉派',
    short: '梁山阵营',
    icon: '⚔️',
    desc: '你身上流淌着令保皇派寝食难安的梁山豪侠之血！敢在酿酒课公开处刑班主任，也能顶着王霸之气刷穿卷子。',
  },
  royalist: {
    label: '保皇阵营 · 皇家保皇派',
    short: '保皇阵营',
    icon: '👑',
    desc: '你自带「半胱氨酸（cys）」皇权光环或深度保皇战略眼光！深谙“联B抗梁”与“先抑后扬祝周末愉快”的顶层博弈之道。',
  },
}

// 6个维度: [chaos整活, academic学霸, chill淡定, royalist保皇/权威, liangshan梁山反骨, social社牛团建]
const CHARACTERS = [
  // === 保皇阵营（徐晨洛、陈延顺）===
  {
    name: '徐晨洛',
    nickname: '城北徐公 / 徐工',
    role: '保皇部部长 · BU 2048 总设计师',
    factionKey: 'royalist',
    avatar: '/images/avatars/xu-chenluo.jpg',
    link: '/members/xu_chenluo',
    vec: [7, 7, 5, 10, 1, 7],
    verdict: '表面冷静搞技术、手搓 BU 2048，实则运筹帷幄提出“联BU抗梁山”的保皇第一谋士！披上红围巾你就是全场最高质量侧颜。',
  },
  {
    name: '陈延顺',
    nickname: 'cys / 半胱氨酸 / 顺哥',
    role: '三班班主任 · 圣旨颁布者',
    factionKey: 'royalist',
    avatar: '/images/avatars/chen-yanshun.jpg',
    link: '/members/chen-yanshun',
    vec: [4, 9, 6, 10, 0, 5],
    verdict: '自带威严光环的秩序掌舵人！前一秒“纵有千言万语无从说起”，后一秒丝滑切回“祝大家周末愉快”——嘴硬心软，关键时刻总能把大家破防。',
  },
  // === 梁山阵营（文基廷、丁瑞、黄陈磷瑜）===
  {
    name: '文基廷',
    nickname: '梁山猛将 · 处刑勇士',
    factionKey: 'liangshan',
    role: '梁山驻三班特使',
    avatar: '/images/avatars/wen-jiting.jpg',
    link: '/members/wen-jiting',
    vec: [9, 6, 4, 0, 10, 7],
    verdict: '三班胆量天花板！别人只在群里口嗨，你敢直接把老板聊天记录投上大屏幕讲《注意看，这个男人》——梁山头号先锋非你莫属。',
  },
  {
    name: '丁瑞',
    nickname: '王霸之气 · 钢管舞季军',
    factionKey: 'liangshan',
    role: '梁山好汉 · 百科同名传奇',
    avatar: '/images/avatars/ding-rui.jpg',
    link: '/members/ding-rui',
    vec: [6, 5, 9, 1, 9, 4],
    verdict: '端坐课桌单手举杯，自带三分薄凉三分漫不经心的王霸之气！看似佛系躺平，实则深藏梁山绝技与跨界百科传说。',
  },
  {
    name: '黄陈磷瑜',
    nickname: '凶狠你黄哥',
    factionKey: 'liangshan',
    role: '梁山猛将 · 叼笔极限刷题王',
    avatar: '/images/avatars/huangchen-linyu.jpg',
    link: '/members/huangchen-linyu',
    vec: [5, 9, 4, 1, 9, 4],
    verdict: '嘴叼中性笔眼神杀穿整张卷子，回头却藏着一抹狡黠的笑！把学霸狠劲和梁山锋芒完美合一的狠角色。',
  },
  // === BU 阵营（其余全部成员）===
  {
    name: '吴诗迪',
    nickname: '老吴 / 唔西迪西',
    factionKey: 'bu',
    role: 'BU 创始人 · 名誉主席',
    avatar: '/images/avatars/wu-shidi.jpg',
    link: '/members/wu-shidi',
    vec: [8, 6, 6, 3, 4, 9],
    verdict: '天生具有开宗立派的江湖号召力！姐妹帮覆灭也不慌，拍拍尘土就能把 BU 拉起来，甚至团建自带「BROTHER UNION」文化衫镇场。',
  },
  {
    name: '段旭东',
    nickname: '老段 / 段diao',
    factionKey: 'bu',
    role: '联合创始人 · 英语147战神',
    avatar: '/images/avatars/duan-xudong.jpg',
    link: '/members/duan-xudong',
    vec: [5, 10, 8, 4, 3, 6],
    verdict: '六边形隐藏大佬！嘴叼棒棒糖双手插兜就能把英语考到 147、操行拿 118，平时深藏不露，出手必拿第一。',
  },
  {
    name: '李镇佑',
    nickname: '李美女',
    factionKey: 'bu',
    role: 'BU 现任主席',
    avatar: '/images/avatars/li-zhenyou.jpg',
    link: '/members/li-zhenyou',
    vec: [5, 6, 7, 5, 2, 9],
    verdict: '颜值与凝聚力双在线的天然团队核心！哪怕在野史小说里惨遭编排，现实里照样一声号令把散落各地的兄弟拉回团建圆桌。',
  },
  {
    name: '魏江鸣',
    nickname: '小红',
    factionKey: 'bu',
    role: 'BU 副主席 · 理综四科前五',
    avatar: '/images/avatars/wei-jiangming.jpg',
    link: '/members/wei-jiangming',
    vec: [6, 10, 5, 3, 4, 6],
    verdict: '连签名都自带谐音梗的硬核卷王！仰望苍穹 45 度气势绝不输人，烧烤撸串和数理化生前五你全都要。',
  },
  {
    name: '黎宇骋',
    nickname: '黎宇聘 / 英语136战神',
    factionKey: 'bu',
    role: 'BU 秘书长 · 全科领奖钉子户',
    avatar: '/images/avatars/li-yucheng.jpg',
    link: '/members/li-yucheng',
    vec: [3, 10, 7, 6, 2, 5],
    verdict: '极其靠谱的细节控与全科猛将！手握小本本专治已读不回，唯一雷点是别再把你的名字念成“黎宇聘”了！',
  },
  {
    name: '谢事成',
    nickname: 'xsc / 人类高质量男性',
    factionKey: 'bu',
    role: 'BU 宣传部部长',
    avatar: '/images/avatars/xie-shicheng.jpg',
    link: '/members/xie-shicheng',
    vec: [9, 6, 4, 3, 4, 8],
    verdict: '天生的镜头捕捉者与抽象传播大师！无论是在视频角落探出半张眼镜脸，还是被兄弟做成 AI 写真，你永远处于快乐风暴中心。',
  },
  {
    name: '蒋诗瀚',
    nickname: '蒋狗 / jsh',
    factionKey: 'bu',
    role: 'BU 外联部部长 · 开心PK大使',
    avatar: '/images/avatars/jiang-shihan.jpg',
    link: '/members/jiang-shihan',
    vec: [9, 5, 3, 2, 5, 10],
    verdict: 'BU 永动机级气氛组组长！KTV 麦霸、电瓶车三剑客、麻将烤肉全勤王——只要你在场，冷场两个字就不存在。',
  },
  {
    name: '杨仲燚',
    nickname: '德布罗燚 / 狒狒',
    factionKey: 'bu',
    role: 'BU 活动部部长',
    avatar: '/images/avatars/yang-zhongyi.jpg',
    link: '/members/yang-zhongyi',
    vec: [10, 5, 6, 2, 4, 9],
    verdict: '人形表情包制造机与物理物质波代言人！从双绿荧光棒打光到麻将桌仰头闭目悟道，你甚至不用刻意演戏，站着就是名场面。',
  },
  {
    name: '张彭博',
    nickname: '张老大爷 / 张伯伯',
    factionKey: 'bu',
    role: 'BU 技术部部长 · 英语145',
    avatar: '/images/avatars/zhang-pengbo.jpg',
    link: '/members/zhang-pengbo',
    vec: [5, 9, 10, 3, 3, 3],
    verdict: '看破红尘的冷面老干部！波澜不惊间随手考个英语 145、偷偷把白板桌面换成全班 .ico，主打一个极致松弛与降维打击。',
  },
  {
    name: '赖哲君',
    nickname: '赖总',
    factionKey: 'bu',
    role: 'BU 财务部部长',
    avatar: '/images/avatars/lai-zhejun.jpg',
    link: '/members/lai-zhejun',
    vec: [4, 7, 8, 5, 2, 8],
    verdict: '乐观从容的顶级精算大师！只要笑得够灿烂，AA 账单和人生难题都能轻松化解，是团建局最让人安心的定海神针。',
  },
  {
    name: '罗文浩',
    nickname: '荆轲',
    factionKey: 'bu',
    role: '《荆轲刺秦王》领衔主演',
    avatar: '/images/avatars/luo-wenhao.jpg',
    link: '/members/luo-wenhao',
    vec: [9, 5, 5, 1, 7, 6],
    verdict: '静若闭目养神，动若教鞭刺秦！你心里住着一位戏精侠客，一旦气氛到位，随手拿起一根教鞭就能演完一部史诗大片。',
  },
  {
    name: '李泚钰',
    nickname: '丑丑',
    factionKey: 'bu',
    role: '《荆轲刺秦王》秦王本尊',
    avatar: '/images/avatars/li-ciyu.jpg',
    link: '/members/li-ciyu',
    vec: [8, 6, 6, 5, 3, 7],
    verdict: '儒雅外表下的顶级配合型戏精！哪怕被教鞭追着绕讲台走也能丝滑入戏，发现偷拍镜头那秒的破功笑容更是直击灵魂。',
  },
  {
    name: '张致远',
    nickname: 'giao巫',
    factionKey: 'bu',
    role: '刺秦VIP吃瓜席 · 《黄大神传》正神',
    avatar: '/images/avatars/zhang-zhiyuan.jpg',
    link: '/members/zhang-zhiyuan',
    vec: [7, 8, 9, 4, 3, 6],
    verdict: '洞察力拉满的黄金前排吃瓜宗师！别人还在演戏，你第一个发现门缝里的偷拍镜头并露出看穿一切的神秘微笑。',
  },
  {
    name: '黄柯锦',
    nickname: '岱神 / 黄大神',
    factionKey: 'bu',
    role: '资阳江湖传说总男主',
    avatar: '/images/avatars/huang-kejin.jpg',
    link: '/members/huang-kejin',
    vec: [7, 8, 6, 2, 6, 8],
    verdict: '自带主角光环的江湖传说！现实里是理综学霸，在哥们口耳相传的野史里却被封为呼风唤雨的神秘大佬。',
  },
  {
    name: '李科瑶',
    nickname: '李总 / 嗑药 / 迈克尔·杰科瑶',
    factionKey: 'bu',
    role: '艺体节唱跳天王 · 前初一班长',
    avatar: '/images/avatars/li-keyao.jpg',
    link: '/members/li-keyao',
    vec: [8, 6, 4, 5, 3, 10],
    verdict: '从小就是班长与校园电视台宠儿的天生舞台之王！只要音乐响起、灯光打下，全场焦点自动锁定在你身上。',
  },
  {
    name: '秦煦杨',
    nickname: '秦哥',
    factionKey: 'bu',
    role: '艺体节圣光司仪 · 初代团建主角',
    avatar: '/images/avatars/qin-xuyang.jpg',
    link: '/members/qin-xuyang',
    vec: [7, 6, 5, 6, 2, 9],
    verdict: '自带圣光与排面的气场担当！既能西装领结优雅控场，也能一条薄荷绿长裤走出六亲不认的初代团建名场面。',
  },
  {
    name: '张景涵',
    nickname: '小眼睛',
    factionKey: 'bu',
    role: '三班淡定哥 · 沙发躺平大师',
    avatar: '/images/avatars/zhang-jinghan.jpg',
    link: '/members/zhang-jinghan',
    vec: [4, 5, 10, 3, 3, 5],
    verdict: '松弛感登峰造极的江湖隐士！泰山崩于前而眼不睁大，团建时别人卷生卷死，你盖条毯子躺沙发看透红尘。',
  },
]

// 18道丰富BU情境题库（每轮随机抽7题）
// delta: [chaos, academic, chill, royalist, liangshan, social]
const QUESTION_BANK = [
  {
    scene: '生物酿酒课',
    prompt: '高二生物酿酒课轮到你上台放 PPT，此时你手机里正好存着班主任昨晚发群里的“小酌几杯”截图，你会？',
    options: [
      { text: '直接大屏置顶《注意看，这个男人》当众科普肝硬化！', d: [3, 1, 0, -2, 5, 2] },
      { text: '战略保留截图，私下交给保皇部换取顺哥免作业金牌', d: [1, 2, 1, 5, -2, 1] },
      { text: '专心讲解酵母菌无氧呼吸方程式，顺便多品两杯果酒', d: [0, 4, 2, 1, 0, 1] },
      { text: '坐在台下狂拍视频并做成长图表情包发 BU 群', d: [3, 0, 1, 0, 1, 3] },
    ],
  },
  {
    scene: '周末圣旨降临',
    prompt: '周六傍晚班级群突然弹出顺哥 `@全体成员` 圣旨：“这次考试值得深刻反思……祝大家周末愉快，明天见！”你的第一反应是？',
    options: [
      { text: '秒回“收到！顺哥辛苦了！”并顺手复盘自己卷子', d: [0, 3, 0, 5, -1, 1] },
      { text: '截屏发小群研究顺哥的语言艺术，顺便给大伙配一段 Rap', d: [4, 0, 1, 0, 2, 3] },
      { text: '嘴叼一根中性笔淡定刷完两套理综压压惊', d: [0, 4, 1, 0, 3, 0] },
      { text: '已读不回，盖好被子继续在沙发上优雅躺平', d: [1, 0, 5, -1, 1, 0] },
    ],
  },
  {
    scene: '课间十分钟',
    prompt: '下课铃刚响，班主任刚走，你看到讲台上有人抄起一根金属伸缩教鞭准备演《荆轲刺秦王》，你会？',
    options: [
      { text: '冲上讲台客串秦王，极限绕讲台走并配合演完全剧！', d: [4, 0, 0, 1, 2, 3] },
      { text: '稳坐左前排 VIP 席憋笑吃瓜，顺便第一时间盯紧门缝防偷拍', d: [2, 2, 4, 1, 0, 2] },
      { text: '赶紧溜到前门门缝外举起手机，拍下 25 秒影史孤本', d: [4, 1, 1, 0, 1, 3] },
      { text: '头也不抬，把桌面图标偷偷换成全班同学的 .ico 大头贴', d: [2, 3, 4, 0, 1, 0] },
    ],
  },
  {
    scene: '希沃白板换头案',
    prompt: '晚自习前大家密谋给教室希沃电脑做一波大整活，你负责哪个环节？',
    options: [
      { text: '负责高清抠图并批量打包成 `.ico`，技术兜底面不改色', d: [2, 4, 3, 1, 0, 0] },
      { text: '负责把风放哨，顺哥一到走廊立刻咳嗽暗号提示', d: [1, 1, 2, 3, 1, 2] },
      { text: '自告奋勇贡献自己最抽象的紫光大笑照设为“此电脑”图标', d: [4, 0, 1, 0, 1, 4] },
      { text: '直接把顺哥和梁山兄弟排成对阵图，起名《三班宇宙》', d: [3, 1, 0, 1, 4, 2] },
    ],
  },
  {
    scene: '高三艺体节',
    prompt: '高三艺体节晚会全班上阵整活，台下荧光棒闪成海洋，你在现场的状态是？',
    options: [
      { text: '西装领结或迈克尔太空步直接登台，今晚全场焦点必须是我！', d: [3, 0, 0, 2, 0, 5] },
      { text: '左右手各举一根绿荧光棒顶在下巴底下，主动奉献年度神图', d: [5, 0, 1, 0, 1, 3] },
      { text: '裹上红围巾站在角落露个侧颜，意外收获“高质量男性”美名', d: [2, 2, 2, 4, 0, 2] },
      { text: '在观众席淡定吃瓜拍照，把兄弟们的黑历史全存进硬盘', d: [2, 2, 4, 0, 1, 1] },
    ],
  },
  {
    scene: 'BU 暑期团建 · 烤肉局',
    prompt: '2025 暑期团建户外围炉自助烧烤，铁盘滋滋冒油，你会抢占哪个生态位？',
    options: [
      { text: '组织大伙举杯碰碗、清点人数与预算，确保没人饿着', d: [1, 2, 2, 2, 0, 4] },
      { text: '低头猛干五大串五花肉，顺便在旁边冷静点评局势', d: [1, 2, 4, 0, 2, 1] },
      { text: '号召全员合影时把旁边的哥们直接横向公主抱抬起来！', d: [4, 0, 0, 0, 2, 5] },
      { text: '端杯冰水淡定围观，顺便把大家吃相抓拍发群里', d: [3, 1, 3, 1, 0, 2] },
    ],
  },
  {
    scene: '染·钟楼谜团推理战',
    prompt: '团建开盘大型桌游《染·钟楼谜团》，你被抽到邪恶阵营恶魔牌，你会怎么演？',
    options: [
      { text: '全程演技大爆发疯狂甩锅，把全场注意力都吸引到自己脸上', d: [4, 1, 0, 0, 3, 4] },
      { text: '逻辑缜密盘出三套假视野，像写压轴题一样把好人绕晕', d: [1, 5, 2, 2, 1, 1] },
      { text: '一脸无辜装萌新划水，靠超绝松弛感活到最后一轮', d: [1, 0, 5, 0, 1, 2] },
      { text: '拉拢核心玩家搞统一战线，提出“联我抗他”战略', d: [2, 2, 1, 4, 1, 3] },
    ],
  },
  {
    scene: '麻将房深夜激战',
    prompt: '2026 盛夏团建麻将房打到凌晨，牌局陷入僵局，镜头扫过来时你在干嘛？',
    options: [
      { text: '仰头靠在椅背上闭目悟道、灵魂出窍，主打一个禅意打牌', d: [4, 0, 5, 0, 1, 1] },
      { text: '左手算番数右手算概率，气场全开准备清一色自摸', d: [1, 4, 2, 1, 2, 2] },
      { text: '一边打牌一边插科打诨带节奏，输赢不重要开心最重要', d: [3, 0, 1, 0, 1, 5] },
      { text: '坐沙发上掏出电脑或手机淡定围观，随时准备替补上场', d: [0, 2, 4, 2, 2, 1] },
    ],
  },
  {
    scene: '古文翻译奇案',
    prompt: '语文老师要求默写《阿房宫赋》，同桌递来一份写着《Goose Side Male Father》的英文谐音手稿，你会？',
    options: [
      { text: '立刻掏出红色印章在正中间盖个大大的「BU」认证并装裱！', d: [5, 1, 0, 1, 1, 3] },
      { text: '顺手把落款补成 `written by Belly Wood` 再传给后排', d: [4, 2, 1, 0, 2, 2] },
      { text: '笑完三秒后老老实实把中文原文背得滚瓜烂熟拿满分', d: [0, 5, 2, 2, 0, 1] },
      { text: '一脸严肃收缴手稿：“写得很好，下次别写了，祝周末愉快”', d: [1, 2, 1, 5, -2, 1] },
    ],
  },
  {
    scene: '派系风云抉择',
    prompt: '如果穿越回 2022 年高一三班，面临「BU」「梁山好汉」「保皇派」三足鼎立，你最想怎么玩？',
    options: [
      { text: '扛起 BU 大旗，广交同窗、搞团建出周边，把组织做大做强！', d: [2, 1, 1, 1, 0, 5] },
      { text: '直奔梁山聚义厅！不服就干、专整大活，主打一个硬刚权威！', d: [3, 1, 1, -3, 6, 2] },
      { text: '加入保皇部！表面维稳争取半胱氨酸援助，背地里联B抗梁！', d: [2, 2, 1, 6, -2, 2] },
      { text: '三边都不得罪，安心考年级前 100 名顺便前排吃三家瓜', d: [0, 4, 4, 1, 0, 1] },
    ],
  },
  {
    scene: '深夜 QQ 社死事件',
    prompt: '凌晨请教老师一道化学题“氢气需要尾气处理吗？”，结果你忘记关掉中二自动回复「找尸体办事，等下出棺」，你会？',
    options: [
      { text: '当场截图发 BU 群造福人类：社死我一个，快乐全三班！', d: [5, 0, 1, 0, 1, 4] },
      { text: '光速撤回加三百字诚恳致歉，顺便把化学方程式默三遍', d: [0, 4, 0, 4, -1, 1] },
      { text: '内心毫无波澜，甚至觉得“等下出棺”挺有王霸之气', d: [2, 1, 5, -1, 4, 0] },
      { text: '第二天假装无事发生，照常淡定走进教室刷题', d: [0, 3, 4, 1, 1, 0] },
    ],
  },
  {
    scene: '团建穿搭美学',
    prompt: '明天就要拍 BU 线下团建大合照了，你打开衣柜会挑选哪套战袍？',
    options: [
      { text: '印着硕大「BROTHER UNION」字样的组织限定文化衫！', d: [2, 0, 1, 1, 0, 5] },
      { text: '白色 NBA 鸭舌帽配一条极其骚气的荧光薄荷绿长裤', d: [4, 0, 0, 1, 1, 4] },
      { text: '随便抓一件纯色白 T 或黑卫衣，舒服省事最重要', d: [0, 2, 5, 1, 1, 1] },
      { text: '穿最板正的衬衫外套，拍照站位必须讲究排面与格局', d: [0, 3, 1, 5, 0, 2] },
    ],
  },
  {
    scene: '月考放榜时刻',
    prompt: '期中考试成绩出炉，你荣登单科前五要上台领奖拍合照，你的领奖姿势是？',
    options: [
      { text: '嘴叼棒棒糖棍、双手插兜，露出漫不经心的战神微笑', d: [2, 5, 3, 0, 1, 1] },
      { text: '高举大拇指并露齿灿笑，把领奖台变成喜剧片片场', d: [3, 3, 0, 0, 1, 4] },
      { text: '拎着奖品面无表情目视镜头，浑身散发老干部气场', d: [1, 4, 5, 1, 1, 0] },
      { text: '一丝不苟站好军姿，顺手帮旁边的同学整理站位', d: [0, 3, 1, 5, 0, 2] },
    ],
  },
  {
    scene: 'KTV 麦霸争夺战',
    prompt: '毕业首聚 KTV 包间灯光亮起，话筒递到你手里，你会点什么歌？',
    options: [
      { text: '直接开麦劲歌热舞引爆全场，把包间变成个人演唱会！', d: [3, 0, 0, 1, 1, 5] },
      { text: '点一首艺体节合唱曲《你从未离去》，让哥几个瞬间破防', d: [1, 1, 1, 3, 0, 4] },
      { text: '婉拒话筒，默默在角落炫西瓜喝饮料顺便拍大家跑调瞬间', d: [2, 1, 5, 0, 1, 1] },
      { text: '抢过麦用班主任口吻来一段即兴《蜗牛劝学 Rap》！', d: [5, 1, 0, 2, 3, 3] },
    ],
  },
  {
    scene: '江湖野史写作',
    prompt: '如果让你主笔《资阳风云》续集野史小说，你会给自己安排什么戏份？',
    options: [
      { text: '当然是呼风唤雨、让各方大佬都忌惮三分的神秘总男主！', d: [3, 1, 1, 0, 4, 4] },
      { text: '手握尚方宝剑与组织机密的幕后大总管/军师', d: [1, 3, 2, 5, 0, 2] },
      { text: '路过吃瓜但意外掌握全场核心线索的隐世扫地僧', d: [1, 3, 5, 0, 1, 1] },
      { text: '专门负责在每章结尾制造离谱反转的喜剧担当', d: [5, 0, 1, 0, 2, 4] },
    ],
  },
  {
    scene: 'BU 2048 冲榜',
    prompt: '徐公喊大家试玩新版《BU 2048》，你连玩三把最高合到 1024 却突然死局，你会？',
    options: [
      { text: '立刻钻研角落单调递增算法，非把 2048 合出来登顶榜一不可！', d: [0, 5, 1, 2, 1, 1] },
      { text: '疯狂按“悔棋”按钮并把截图发群里艾特作者要求调低难度', d: [3, 0, 1, 0, 3, 4] },
      { text: '笑两声直接退出：“玩游戏重在参与，榜一留给卷王们”', d: [1, 0, 5, 0, 0, 2] },
      { text: '顺手检查一下游戏 UI 和排行榜接口有没有 bug 可以提 PR', d: [1, 4, 2, 3, 0, 1] },
    ],
  },
  {
    scene: '电瓶车出游',
    prompt: '团建转场去下一家店还有两公里，路边正好停着几辆共享电瓶车，你会？',
    options: [
      { text: '一马当先跨上车头，带兄弟上演「电瓶车三剑客」街头疾驰！', d: [4, 0, 0, 0, 2, 5] },
      { text: '淡定打辆网约车吹空调，优雅且准时抵达终点等他们', d: [0, 2, 5, 2, 0, 2] },
      { text: '一边慢悠悠散步一边聊天，享受难得相聚的街头漫步', d: [1, 1, 4, 1, 0, 3] },
      { text: '提醒所有人戴头盔守交规，安全第一绝不能出岔子', d: [0, 3, 1, 5, -1, 2] },
    ],
  },
  {
    scene: '群聊日常生态',
    prompt: 'BU 大群连续三天没人说话突然冷清下来，你会怎么破冰？',
    options: [
      { text: '甩一张兄弟 AI 变装照或刚截的团建黑历史表情包直接炸群！', d: [5, 0, 0, 0, 2, 4] },
      { text: '发起投票：“寒暑假团建时间地点统计，已读不回记小本本”', d: [0, 3, 1, 4, 0, 4] },
      { text: '发一条硬核冷笑话或离谱新闻链接，静等有缘人接梗', d: [3, 2, 3, 0, 2, 2] },
      { text: '继续潜水暗中观察，等大伙聊到 99+ 再出来发个“？”', d: [1, 1, 5, 0, 1, 0] },
    ],
  },
]

const stage = ref('intro')
const activeQuestions = ref([])
const currentIndex = ref(0)
const answers = ref([])
const copied = ref(false)

const currentQuestion = computed(() => activeQuestions.value[currentIndex.value])
const progressPct = computed(() =>
  activeQuestions.value.length
    ? Math.round(((currentIndex.value + 1) / activeQuestions.value.length) * 100)
    : 0
)

function shuffle(arr) {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function startQuiz() {
  activeQuestions.value = shuffle(QUESTION_BANK).slice(0, QUESTIONS_PER_ROUND)
  currentIndex.value = 0
  answers.value = []
  copied.value = false
  stage.value = 'playing'
}

function selectOption(opt) {
  answers.value[currentIndex.value] = opt.d
  if (currentIndex.value + 1 < activeQuestions.value.length) {
    currentIndex.value++
  } else {
    stage.value = 'result'
  }
}

function goPrev() {
  if (currentIndex.value > 0) {
    currentIndex.value--
  }
}

const userVector = computed(() => {
  const base = [2, 2, 2, 1.5, 1.5, 2]
  for (const d of answers.value) {
    if (!d) continue
    for (let i = 0; i < 6; i++) {
      base[i] = Math.max(0.2, base[i] + d[i])
    }
  }
  return base
})

const rankedResults = computed(() => {
  if (stage.value !== 'result') return []
  const u = userVector.value
  const uNorm = Math.hypot(...u) || 1

  const scored = CHARACTERS.map((c) => {
    const cNorm = Math.hypot(...c.vec) || 1
    let dot = 0
    for (let i = 0; i < 6; i++) dot += u[i] * c.vec[i]
    const cos = dot / (uNorm * cNorm)
    // Add slight faction-axis bonus so strong royalist / liangshan picks feel crisp
    let bonus = 0
    if (c.factionKey === 'royalist' && u[3] >= 9) bonus += 0.06
    if (c.factionKey === 'liangshan' && u[4] >= 8) bonus += 0.06
    const raw = Math.min(0.99, Math.max(0.55, cos + bonus))
    const matchPct = Math.round(62 + (raw - 0.55) / 0.44 * 36)
    return { ...c, score: cos + bonus, matchPct: Math.min(99, Math.max(66, matchPct)) }
  })

  return scored.sort((a, b) => b.score - a.score)
})

const topResult = computed(() => rankedResults.value[0] || null)
const runnerUps = computed(() => rankedResults.value.slice(1, 3))

const traitBars = computed(() => {
  const u = userVector.value
  const maxVal = Math.max(...u, 10)
  const pct = (v) => Math.min(99, Math.max(18, Math.round((v / maxVal) * 95)))
  return [
    { key: 'chaos', label: '整活抽象指数', value: pct(u[0]) },
    { key: 'academic', label: '硬核战神指数', value: pct(u[1]) },
    { key: 'chill', label: '松弛吃瓜指数', value: pct(u[2]) },
    { key: 'social', label: '团建社牛指数', value: pct(u[5]) },
  ]
})

async function copySummary() {
  if (!topResult.value) return
  const r = topResult.value
  const f = FACTION_META[r.factionKey].label
  const text = `【BU 人格鉴定书】我的本命好汉是：${r.name}（${r.nickname}）｜所属阵营：${f}｜灵魂契合度 ${r.matchPct}%！来测测你是谁：https://zoneli894-prog.github.io/BU--/games/personality`
  try {
    await navigator.clipboard.writeText(text)
    copied.value = true
    setTimeout(() => { copied.value = false }, 2200)
  } catch {
    copied.value = false
  }
}
</script>

<style scoped>
.bu-quiz {
  max-width: 780px;
  margin: 1.5rem auto 2.5rem;
}

.quiz-card {
  position: relative;
  border-radius: 16px;
  padding: 2.1rem 2rem;
  background:
    radial-gradient(circle at 88% 12%, rgba(201, 169, 110, 0.14), transparent 50%),
    var(--vp-c-bg);
  border: 1px solid rgba(201, 169, 110, 0.45);
  box-shadow: 0 14px 40px rgba(15, 26, 46, 0.09);
}

.quiz-eyebrow {
  font-family: 'Cormorant Garamond', 'Georgia', serif;
  font-size: 0.74rem;
  letter-spacing: 0.28em;
  color: var(--bu-gold-dark);
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.quiz-heading {
  font-family: 'Noto Serif SC', 'Georgia', serif;
  font-size: 1.9rem !important;
  margin: 0 0 0.75rem !important;
  padding: 0 !important;
  border: none !important;
  color: var(--bu-navy);
}

.dark .quiz-heading {
  color: var(--bu-gold-light);
}

.quiz-lead {
  font-size: 0.96rem;
  line-height: 1.75;
  color: var(--bu-text-light);
  margin: 0 0 1.4rem;
}

.faction-preview {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  margin-bottom: 1.75rem;
}

.fp-chip {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.65rem 0.95rem;
  border-radius: 10px;
  font-size: 0.86rem;
  border: 1px solid var(--bu-border);
  background: var(--bu-ivory);
}

.fp-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
}

.fp-bu .fp-dot { background: #264886; }
.fp-liangshan .fp-dot { background: #c0392b; }
.fp-royalist .fp-dot { background: #c9a96e; }

.quiz-btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  padding: 0.85rem 1.75rem;
  border: none;
  border-radius: 8px;
  background: linear-gradient(135deg, #1a2744 0%, #2a3d66 100%);
  color: var(--bu-gold-light) !important;
  font-size: 0.96rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-decoration: none !important;
  cursor: pointer;
  border: 1px solid rgba(201, 169, 110, 0.55);
  box-shadow: 0 8px 22px rgba(26, 39, 68, 0.22);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.quiz-btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 28px rgba(26, 39, 68, 0.3);
}

.quiz-btn-secondary {
  padding: 0.82rem 1.3rem;
  border-radius: 8px;
  border: 1px solid var(--bu-gold);
  background: transparent;
  color: var(--bu-navy);
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s;
}

.dark .quiz-btn-secondary {
  color: var(--bu-gold-light);
}

.quiz-btn-secondary:hover {
  background: rgba(201, 169, 110, 0.16);
}

.quiz-btn-ghost {
  padding: 0.55rem 0.95rem;
  border-radius: 6px;
  border: 1px solid var(--bu-border);
  background: transparent;
  color: var(--bu-text-light);
  font-size: 0.84rem;
  cursor: pointer;
  transition: border-color 0.2s, color 0.2s;
}

.quiz-btn-ghost:hover {
  border-color: var(--bu-gold);
  color: var(--bu-navy);
}

.dark .quiz-btn-ghost:hover {
  color: var(--bu-gold-light);
}

/* Progress & Questions */
.quiz-progress-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.55rem;
}

.quiz-step-label {
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--bu-gold-dark);
}

.quiz-step-tag {
  font-size: 0.76rem;
  padding: 0.18rem 0.65rem;
  border-radius: 999px;
  background: var(--bu-navy);
  color: var(--bu-gold-light);
  font-weight: 600;
}

.quiz-progress-track {
  height: 6px;
  border-radius: 999px;
  background: var(--bu-ivory-dark);
  overflow: hidden;
  margin-bottom: 1.5rem;
}

.quiz-progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--bu-gold-dark), var(--bu-gold-light));
  transition: width 0.35s ease;
}

.quiz-q-title {
  font-family: 'Noto Serif SC', 'Georgia', serif;
  font-size: 1.24rem !important;
  line-height: 1.55;
  margin: 0 0 1.35rem !important;
  color: var(--bu-navy);
}

.dark .quiz-q-title {
  color: #f3eee3;
}

.quiz-options {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.quiz-option-btn {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  width: 100%;
  text-align: left;
  padding: 0.95rem 1.15rem;
  border-radius: 10px;
  border: 1px solid var(--bu-border);
  background: var(--bu-ivory);
  color: var(--bu-text);
  font-size: 0.94rem;
  line-height: 1.5;
  cursor: pointer;
  transition: transform 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;
}

.quiz-option-btn:hover {
  transform: translateX(4px);
  border-color: var(--bu-gold);
  background: var(--vp-c-bg);
  box-shadow: 0 4px 16px rgba(26, 39, 68, 0.08);
}

.quiz-opt-letter {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--bu-navy);
  color: var(--bu-gold-light);
  font-weight: 700;
  font-size: 0.82rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.quiz-footer-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1.5rem;
  padding-top: 1rem;
  border-top: 1px solid var(--bu-border);
  gap: 0.75rem;
  flex-wrap: wrap;
}

.quiz-hint {
  font-size: 0.8rem;
  color: var(--bu-text-light);
}

/* Result Card */
.result-stamp {
  display: inline-block;
  font-size: 0.74rem;
  letter-spacing: 0.2em;
  font-weight: 700;
  color: var(--bu-gold-dark);
  border: 1px solid rgba(201, 169, 110, 0.55);
  padding: 0.22rem 0.8rem;
  border-radius: 4px;
  margin-bottom: 1.3rem;
}

.result-hero {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 1.35rem;
}

.result-avatar-ring {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
  border: 4px solid var(--bu-gold);
  box-shadow: 0 10px 28px rgba(15, 26, 46, 0.22);
}

.result-avatar-ring.ring-liangshan {
  border-color: #d35443;
}

.result-avatar-ring.ring-royalist {
  border-color: #e0b868;
  box-shadow: 0 0 0 4px rgba(224, 184, 104, 0.22), 0 10px 28px rgba(15, 26, 46, 0.24);
}

.result-avatar-ring img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  border: none !important;
  border-radius: 0 !important;
}

.result-faction-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.26rem 0.85rem;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.faction-bu {
  background: #1a2d54;
  color: #e7cf98;
}

.faction-liangshan {
  background: #8f231b;
  color: #ffe2b8;
}

.faction-royalist {
  background: linear-gradient(135deg, #c9a14a, #ecd18e);
  color: #10192b;
}

.result-name {
  font-family: 'Noto Serif SC', 'Georgia', serif;
  font-size: 1.8rem !important;
  margin: 0 0 0.25rem !important;
  padding: 0 !important;
  border: none !important;
  color: var(--bu-navy);
}

.dark .result-name {
  color: var(--bu-gold-light);
}

.result-nick {
  font-size: 1rem;
  font-weight: 600;
  color: var(--bu-gold-dark);
}

.result-role {
  margin: 0 0 0.25rem;
  font-size: 0.9rem;
  color: var(--bu-text-light);
}

.result-match {
  margin: 0;
  font-size: 0.88rem;
  color: var(--bu-text);
}

.result-verdict {
  margin: 0 0 1rem !important;
  font-size: 0.98rem;
  line-height: 1.75;
}

.result-faction-note {
  padding: 0.85rem 1.05rem;
  border-radius: 10px;
  font-size: 0.88rem;
  line-height: 1.65;
  margin-bottom: 1.35rem;
  background: var(--bu-ivory);
  border-left: 4px solid var(--bu-navy);
}

.result-faction-note.note-liangshan {
  border-left-color: #c0392b;
}

.result-faction-note.note-royalist {
  border-left-color: #c9a96e;
}

.trait-bars {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.85rem 1.4rem;
  margin-bottom: 1.6rem;
}

.trait-head {
  display: flex;
  justify-content: space-between;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--bu-text);
  margin-bottom: 0.3rem;
}

.trait-track {
  height: 8px;
  border-radius: 999px;
  background: var(--bu-ivory-dark);
  overflow: hidden;
}

.trait-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--bu-navy), var(--bu-gold));
}

.result-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: center;
  margin-bottom: 1.75rem;
}

.runner-ups {
  border-top: 1px solid var(--bu-border);
  padding-top: 1.15rem;
}

.runner-title {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--bu-text-light);
  letter-spacing: 0.08em;
  margin-bottom: 0.75rem;
}

.runner-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.85rem;
}

.runner-card {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.7rem 0.9rem;
  border-radius: 10px;
  border: 1px solid var(--bu-border);
  background: var(--bu-ivory);
  text-decoration: none !important;
  color: inherit;
  transition: border-color 0.2s, transform 0.2s;
}

.runner-card:hover {
  border-color: var(--bu-gold);
  transform: translateY(-2px);
}

.runner-avatar {
  width: 46px;
  height: 46px;
  border-radius: 50% !important;
  object-fit: cover;
  border: 2px solid var(--bu-gold) !important;
  flex-shrink: 0;
}

.runner-name {
  font-weight: 700;
  font-size: 0.92rem;
  color: var(--bu-navy);
}

.dark .runner-name {
  color: var(--bu-gold-light);
}

.runner-sub {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.76rem;
  color: var(--bu-text-light);
  margin-top: 0.15rem;
}

.runner-f-tag {
  padding: 0.08rem 0.45rem;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 600;
}

@media (max-width: 680px) {
  .quiz-card {
    padding: 1.4rem 1.15rem;
  }

  .result-hero {
    flex-direction: column;
    text-align: center;
    gap: 1rem;
  }

  .trait-bars,
  .runner-grid {
    grid-template-columns: 1fr;
  }

  .result-actions {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
