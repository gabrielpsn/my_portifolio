<script setup lang="ts">
import { useI18n } from '../composables/useI18n'
import { profile } from '../content/profile'
import { useWhatsApp } from '../composables/useWhatsApp'
import AppIcon from './AppIcon.vue'

const { t } = useI18n()
const whatsappUrl = useWhatsApp()
</script>

<template>
  <section id="top" class="hero">
    <div class="container hero__inner">
      <div v-reveal class="hero__text">
        <p class="badge"><span class="badge__dot" />{{ t.hero.availability }}</p>
        <h1>
          {{ t.hero.greeting }} <span class="gradient-text">{{ profile.name }}</span>
        </h1>
        <p class="hero__role">{{ t.hero.role }}</p>
        <p class="hero__stack">{{ t.hero.stack }}</p>
        <p class="hero__location"><AppIcon name="pin" />{{ t.hero.location }}</p>

        <div class="hero__cta">
          <a href="#projetos" class="btn btn--primary">{{ t.hero.ctaProjects }}</a>
          <a href="#contato" class="btn">{{ t.hero.ctaContact }}</a>
          <a :href="t.hero.cvFile" class="btn btn--ghost" download>
            <AppIcon name="download" />{{ t.hero.ctaCv }}
          </a>
        </div>

        <ul class="socials">
          <li>
            <a class="icon-btn" :href="profile.github" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><AppIcon name="github" /></a>
          </li>
          <li>
            <a class="icon-btn" :href="profile.linkedin" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><AppIcon name="linkedin" /></a>
          </li>
          <li>
            <a class="icon-btn" :href="whatsappUrl" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><AppIcon name="whatsapp" /></a>
          </li>
          <li>
            <a class="icon-btn" :href="`mailto:${profile.email}`" aria-label="E-mail"><AppIcon name="mail" /></a>
          </li>
        </ul>
      </div>

      <div v-reveal class="hero__visual" aria-hidden="true">
        <div class="avatar"><span>{{ profile.initials }}</span></div>
        <pre class="code-card"><code><span class="tk-k">const</span> dev = {
  name: <span class="tk-s">'{{ profile.name }}'</span>,
  stack: [<span class="tk-s">'Laravel'</span>, <span class="tk-s">'Vue 3'</span>,
          <span class="tk-s">'JavaScript'</span>, <span class="tk-s">'Node.js'</span>],
  years: <span class="tk-n">11</span>,
  remote: <span class="tk-k">true</span>,
}</code></pre>
      </div>
    </div>

    <div class="container">
      <ul class="stats">
        <li v-for="stat in t.stats" :key="stat.value" v-reveal class="stat">
          <strong class="gradient-text">{{ stat.value }}</strong>
          <span>{{ stat.label }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>
