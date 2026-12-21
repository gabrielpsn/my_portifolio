<script setup lang="ts">
import { useI18n } from '../composables/useI18n'
import { profile } from '../content/profile'
import { useWhatsApp } from '../composables/useWhatsApp'
import AppIcon from './AppIcon.vue'

const { t } = useI18n()
const whatsappUrl = useWhatsApp()
</script>

<template>
  <section id="contato" class="section">
    <div v-reveal class="container contact">
      <h2 class="section__title">{{ t.contact.title }}</h2>
      <p class="lead">{{ t.contact.text }}</p>
      <a :href="`mailto:${profile.email}`" class="contact__email gradient-text">{{ profile.email }}</a>
      <div class="contact__links">
        <a class="btn btn--whatsapp" :href="whatsappUrl" target="_blank" rel="noopener noreferrer"><AppIcon name="whatsapp" />WhatsApp</a>
        <a class="btn" :href="profile.linkedin" target="_blank" rel="noopener noreferrer"><AppIcon name="linkedin" />LinkedIn</a>
        <a class="btn" :href="profile.github" target="_blank" rel="noopener noreferrer"><AppIcon name="github" />GitHub</a>
        <a class="btn btn--primary" :href="t.hero.cvFile" download><AppIcon name="download" />{{ t.hero.ctaCv }}</a>
      </div>
    </div>
  </section>
</template>
