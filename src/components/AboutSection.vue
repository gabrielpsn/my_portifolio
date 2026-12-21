<script setup lang="ts">
import { useI18n } from '../composables/useI18n'
import AppIcon from './AppIcon.vue'

const { t } = useI18n()
</script>

<template>
  <section id="sobre" class="section">
    <div class="container about">
      <div v-reveal>
        <h2 class="section__title">{{ t.about.title }}</h2>
        <p v-for="(p, i) in t.about.paragraphs" :key="i" class="lead">{{ p }}</p>
      </div>
      <aside v-reveal class="about__aside">
        <div class="card">
          <h3>{{ t.education.title }}</h3>
          <p class="strong">{{ t.education.degree }}</p>
          <p class="muted">{{ t.education.school }} · {{ t.education.year }}</p>
        </div>
        <div class="card">
          <h3><AppIcon name="globe" />{{ t.about.languagesTitle }}</h3>
          <ul class="plain-list">
            <li v-for="lang in t.about.languages" :key="lang">{{ lang }}</li>
          </ul>
        </div>
      </aside>
    </div>
  </section>
</template>
