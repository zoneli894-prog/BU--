<template>
  <div class="member-detail-header">
    <div class="member-detail-avatar">
      <img v-if="resolvedAvatar" :src="withBase(resolvedAvatar)" :alt="name" />
      <span v-else>{{ name[0] }}</span>
    </div>
    <div class="member-detail-info">
      <div class="member-detail-title-row">
        <h1 class="member-detail-name">{{ name }}</h1>
        <span v-if="resolvedNickname" class="member-detail-nickname">江湖名号：{{ resolvedNickname }}</span>
      </div>
      <p class="member-detail-role">{{ role }}</p>
      <p class="member-detail-quote">“{{ quote }}”</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { withBase, useData } from 'vitepress'

const props = defineProps({
  name: { type: String, required: true },
  role: { type: String, required: true },
  quote: { type: String, required: true },
  avatar: { type: String, default: '' },
  nickname: { type: String, default: '' },
})

const { frontmatter } = useData()
const resolvedAvatar = computed(() => props.avatar || frontmatter.value.avatar || '')
const resolvedNickname = computed(() => props.nickname || frontmatter.value.nickname || '')
</script>

<style scoped>
.member-detail-header {
  display: flex;
  align-items: center;
  gap: 2rem;
  padding: 2rem 0 2.5rem;
  border-bottom: 2px solid var(--bu-border);
  margin-bottom: 2rem;
}

.member-detail-avatar {
  width: 128px;
  height: 128px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--bu-navy), var(--bu-navy-light));
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--bu-gold);
  font-size: 2.5rem;
  font-weight: 700;
  border: 4px solid var(--bu-gold);
  box-shadow: 0 8px 24px rgba(26, 39, 68, 0.16);
  flex-shrink: 0;
  overflow: hidden;
}

.member-detail-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.member-detail-info {
  flex: 1;
}

.member-detail-title-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 0.35rem;
}

.member-detail-name {
  font-size: 2rem;
  font-weight: 800;
  color: var(--bu-navy);
  margin: 0;
  line-height: 1.2;
}

.member-detail-nickname {
  display: inline-block;
  padding: 0.2rem 0.75rem;
  border-radius: 999px;
  background: var(--bu-navy);
  color: var(--bu-gold);
  font-size: 0.82rem;
  font-weight: 600;
  letter-spacing: 0.03em;
}

.member-detail-role {
  font-size: 1rem;
  color: var(--bu-gold-dark);
  font-weight: 600;
  margin: 0 0 0.75rem;
}

.member-detail-quote {
  font-size: 1rem;
  color: var(--bu-text-light);
  font-style: italic;
  margin: 0;
  line-height: 1.6;
}

.dark .member-detail-name {
  color: var(--bu-gold-light);
}

@media (max-width: 768px) {
  .member-detail-header {
    flex-direction: column;
    text-align: center;
  }

  .member-detail-title-row {
    justify-content: center;
  }

  .member-detail-avatar {
    width: 108px;
    height: 108px;
    font-size: 2rem;
  }

  .member-detail-name {
    font-size: 1.6rem;
  }
}
</style>
