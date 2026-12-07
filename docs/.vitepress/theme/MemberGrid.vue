<template>
  <div>
    <div v-for="group in groups" :key="group.title" class="member-group-block">
      <div class="member-group-header">
        <h3 class="member-group-title">{{ group.title }}</h3>
        <p v-if="group.subtitle" class="member-group-subtitle">{{ group.subtitle }}</p>
      </div>
      <div class="member-grid">
        <component
          :is="member.link ? 'a' : 'div'"
          v-for="member in group.members"
          :key="member.name"
          :href="member.link ? withBase(member.link) : undefined"
          class="member-card"
          :class="{ 'member-card--modal': !member.link }"
          @click="!member.link && openPreview(member)"
        >
          <div class="member-avatar">
            <img
              v-if="member.avatar"
              :src="withBase(member.avatar)"
              :alt="member.name"
              loading="lazy"
            />
            <span v-else>{{ member.name[0] }}</span>
          </div>
          <p class="member-name">{{ member.name }}</p>
          <span v-if="member.nickname" class="member-nickname">外号：{{ member.nickname }}</span>
          <p class="member-role">{{ member.role }}</p>
          <p class="member-quote">“{{ member.quote }}”</p>
          <span v-if="member.link" class="member-more">查看列传 →</span>
          <span v-else class="member-more member-more--zoom">点击放大包浆原图 🔍</span>
        </component>
      </div>
    </div>

    <!-- 群星图鉴点击放大弹窗 -->
    <div v-if="activeMember" class="bu-lightbox" @click="activeMember = null">
      <div class="bu-lightbox-card" @click.stop>
        <button class="bu-lightbox-close" @click="activeMember = null" aria-label="关闭">✕</button>
        <img
          v-if="activeMember.avatar"
          :src="withBase(activeMember.avatar)"
          :alt="activeMember.name"
          class="bu-lightbox-img"
        />
        <h4 class="bu-lightbox-name">
          {{ activeMember.name }}
          <span v-if="activeMember.nickname" class="member-nickname">外号：{{ activeMember.nickname }}</span>
        </h4>
        <p class="member-role">{{ activeMember.role }}</p>
        <p class="bu-lightbox-quote">“{{ activeMember.quote }}”</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { withBase } from 'vitepress'
import memberData from '../../data/member-grid.json'

const groups = memberData.groups
const activeMember = ref(null)

function openPreview(member) {
  activeMember.value = member
}
</script>
