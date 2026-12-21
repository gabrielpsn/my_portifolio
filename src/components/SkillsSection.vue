<script setup lang="ts">
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()
</script>

<template>
  <section id="habilidades" class="section section--alt">
    <div class="container">
      <h2 v-reveal class="section__title">{{ t.skills.title }}</h2>
      <div class="skills">
        <div v-for="group in t.skills.groups" :key="group.name" v-reveal class="card">
          <h3>{{ group.name }}</h3>
          <ul class="tags">
            <li v-for="item in group.items" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
