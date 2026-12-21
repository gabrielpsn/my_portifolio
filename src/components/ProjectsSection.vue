<script setup lang="ts">
import { useI18n } from '../composables/useI18n'
import AppIcon from './AppIcon.vue'

const { t } = useI18n()
</script>

<template>
  <section id="projetos" class="section">
    <div class="container">
      <h2 v-reveal class="section__title">{{ t.projects.title }}</h2>
      <p v-reveal class="section__subtitle">{{ t.projects.subtitle }}</p>
      <div class="projects">
        <article v-for="(p, i) in t.projects.items" :key="i" v-reveal class="card project">
          <p class="project__context">{{ p.context }}</p>
          <h3>{{ p.title }}</h3>
          <p class="muted project__desc">{{ p.description }}</p>
          <ul class="tags">
            <li v-for="tag in p.tags" :key="tag">{{ tag }}</li>
          </ul>
          <a v-if="p.url" :href="p.url" class="project__link" target="_blank" rel="noopener noreferrer">
            {{ t.ui.visit }} <AppIcon name="external" />
          </a>
        </article>
      </div>
    </div>
  </section>
</template>
