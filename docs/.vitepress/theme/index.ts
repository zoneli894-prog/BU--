import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import './custom.css'
import Home from './Home.vue'
import Timeline from './Timeline.vue'
import OrgChart from './OrgChart.vue'
import MemberGrid from './MemberGrid.vue'
import MemberDetail from './MemberDetail.vue'
import ArticleList from './ArticleList.vue'
import PersonalityQuiz from './PersonalityQuiz.vue'
import BuTarot from './BuTarot.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('Home', Home)
    app.component('Timeline', Timeline)
    app.component('OrgChart', OrgChart)
    app.component('MemberGrid', MemberGrid)
    app.component('MemberDetail', MemberDetail)
    app.component('ArticleList', ArticleList)
    app.component('PersonalityQuiz', PersonalityQuiz)
    app.component('BuTarot', BuTarot)
  },
} satisfies Theme
