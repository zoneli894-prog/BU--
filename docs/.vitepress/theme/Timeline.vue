<template>
  <div>
    <div class="bu-timeline" :class="{ 'reveal-armed': revealArmed }">
      <div
        v-for="(item, index) in events"
        :key="index"
        class="timeline-item"
        :class="{ visible: visibleItems.has(index) }"
        :style="{ transitionDelay: staggerDelay(index) }"
      >
        <div class="timeline-card">
          <div class="timeline-card-head">
            <span class="timeline-year">{{ item.year }}</span>
            <span v-if="item.tag" class="timeline-tag">{{ item.tag }}</span>
          </div>
          <h3 class="timeline-title">{{ item.title }}</h3>
          <p class="timeline-desc">{{ item.desc }}</p>
          <figure v-if="item.image" class="timeline-figure" @click="zoomItem = item">
            <img :src="withBase(item.image)" :alt="item.title" loading="lazy" />
            <figcaption v-if="item.caption">{{ item.caption }}（点击放大）</figcaption>
          </figure>
        </div>
      </div>
    </div>

    <div v-if="zoomItem" class="bu-lightbox" @click="zoomItem = null">
      <div class="bu-lightbox-card bu-lightbox-card--wide" @click.stop>
        <button class="bu-lightbox-close" @click="zoomItem = null" aria-label="关闭">✕</button>
        <img :src="withBase(zoomItem.image)" :alt="zoomItem.title" class="bu-lightbox-img bu-lightbox-img--wide" />
        <h4 class="bu-lightbox-name">{{ zoomItem.year }} · {{ zoomItem.title }}</h4>
        <p v-if="zoomItem.caption" class="bu-lightbox-quote">{{ zoomItem.caption }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { withBase } from 'vitepress'
import timelineData from '../../data/timeline.json'

const events = timelineData.nodes
const visibleItems = ref(new Set())
const revealArmed = ref(false)
const zoomItem = ref(null)

function staggerDelay(index) {
  return `${Math.min(index, 4) * 80}ms`
}

let observer = null

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  observer = new IntersectionObserver(
    (entries) => {
      let next = visibleItems.value
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const idx = Number(entry.target.dataset.index)
        if (next.has(idx)) return
        if (next === visibleItems.value) next = new Set(next)
        next.add(idx)
      })
      if (next !== visibleItems.value) visibleItems.value = next
    },
    { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
  )

  const items = document.querySelectorAll('.timeline-item')
  if (!reduced) revealArmed.value = true

  items.forEach((el, i) => {
    el.dataset.index = i
    if (!reduced) observer.observe(el)
  })
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>
