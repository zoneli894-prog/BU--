<template>
  <div class="member-detail-header">
    <div class="member-detail-ornament member-detail-ornament--tl" aria-hidden="true"></div>
    <div class="member-detail-ornament member-detail-ornament--br" aria-hidden="true"></div>
    <div class="member-detail-avatar">
      <img v-if="resolvedAvatar" :src="withBase(resolvedAvatar)" :alt="name" />
      <span v-else>{{ name[0] }}</span>
    </div>
    <div class="member-detail-info">
      <div class="member-detail-eyebrow">BROTHER UNION · IMPERIAL ARCHIVE DOSSIER</div>
      <div class="member-detail-title-row">
        <h1 class="member-detail-name">{{ name }}</h1>
        <span v-if="resolvedNickname" class="member-detail-nickname">名号 · {{ resolvedNickname }}</span>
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
  position: relative;
  display: flex;
  align-items: center;
  gap: 2rem;
  padding: 2.1rem 2.25rem;
  border-radius: 14px;
  background:
    radial-gradient(circle at 12% 20%, rgba(201, 169, 110, 0.22), transparent 52%),
    linear-gradient(135deg, #0b1324 0%, #162440 55%, #0e182c 100%);
  border: 1px solid rgba(201, 169, 110, 0.45);
  box-shadow:
    0 18px 44px rgba(10, 17, 32, 0.24),
    inset 0 0 0 1px rgba(255, 255, 255, 0.05);
  margin: 0.5rem 0 2.25rem;
  overflow: hidden;
}

.member-detail-ornament {
  position: absolute;
  width: 24px;
  height: 24px;
  pointer-events: none;
  opacity: 0.65;
}

.member-detail-ornament--tl {
  top: 10px;
  left: 10px;
  border-top: 2px solid var(--bu-gold);
  border-left: 2px solid var(--bu-gold);
}

.member-detail-ornament--br {
  bottom: 10px;
  right: 10px;
  border-bottom: 2px solid var(--bu-gold);
  border-right: 2px solid var(--bu-gold);
}

.member-detail-avatar {
  width: 128px;
  height: 128px;
  border-radius: 50%;
  background: linear-gradient(135deg, #1b2c4e, #0c1426);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--bu-gold);
  font-size: 2.5rem;
  font-weight: 700;
  border: 3px solid var(--bu-gold);
  box-shadow:
    0 0 0 5px rgba(201, 169, 110, 0.16),
    0 10px 28px rgba(0, 0, 0, 0.42);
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
  min-width: 0;
}

.member-detail-eyebrow {
  font-family: 'Cormorant Garamond', 'Georgia', serif;
  font-size: 0.72rem;
  letter-spacing: 0.28em;
  color: rgba(221, 197, 148, 0.72);
  margin-bottom: 0.45rem;
}

.member-detail-title-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 0.4rem;
}

.member-detail-name {
  font-family: 'Noto Serif SC', 'Georgia', serif;
  font-size: 2.05rem;
  font-weight: 700;
  color: #fff !important;
  margin: 0 !important;
  padding: 0 !important;
  border: none !important;
  line-height: 1.2;
  letter-spacing: 0.04em;
}

.member-detail-nickname {
  display: inline-block;
  padding: 0.22rem 0.8rem;
  border-radius: 999px;
  background: rgba(201, 169, 110, 0.18);
  border: 1px solid rgba(201, 169, 110, 0.55);
  color: var(--bu-gold-light);
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.04em;
}

.member-detail-role {
  font-size: 0.96rem;
  color: var(--bu-gold);
  font-weight: 600;
  margin: 0 0 0.65rem;
  letter-spacing: 0.03em;
}

.member-detail-quote {
  font-size: 0.98rem;
  color: rgba(236, 232, 223, 0.86);
  font-style: italic;
  margin: 0;
  line-height: 1.65;
}

@media (max-width: 768px) {
  .member-detail-header {
    flex-direction: column;
    text-align: center;
    padding: 1.65rem 1.25rem;
    gap: 1.25rem;
  }

  .member-detail-title-row {
    justify-content: center;
  }

  .member-detail-avatar {
    width: 104px;
    height: 104px;
    font-size: 2rem;
  }

  .member-detail-name {
    font-size: 1.65rem;
  }
}
</style>
