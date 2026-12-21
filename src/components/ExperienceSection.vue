<script setup lang="ts">
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()
</script>

<template>
  <section id="experiencia" class="section section--alt">
    <div class="container">
      <h2 v-reveal class="section__title">{{ t.experience.title }}</h2>
      <ol class="timeline">
        <li v-for="job in t.experience.jobs" :key="job.role + job.period" v-reveal class="timeline__item">
          <span class="timeline__period">{{ job.period }}</span>
          <h3>{{ job.role }}</h3>
          <p class="timeline__org">{{ job.company }}</p>
          <ul class="bullets">
            <li v-for="(b, i) in job.bullets" :key="i">{{ b }}</li>
          </ul>
        </li>
      </ol>
    </div>
  </section>
</template>
