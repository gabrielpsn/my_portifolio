<script setup lang="ts">
import AboutSection from './components/AboutSection.vue'
import AppHeader from './components/AppHeader.vue'
import ContactSection from './components/ContactSection.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import HeroSection from './components/HeroSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import { useI18n } from './composables/useI18n'
import { profile } from './content/profile'

const { t } = useI18n()
const year = new Date().getFullYear()
</script>

<template>
  <a class="skip" href="#main">{{ t.ui.skip }}</a>
  <AppHeader />
  <main id="main">
    <HeroSection />
    <AboutSection />
    <ExperienceSection />
    <ProjectsSection />
    <SkillsSection />
    <ContactSection />
  </main>
  <footer class="footer">
    <div class="container">
      <p>© {{ year }} {{ profile.fullName }}. {{ t.ui.footer }}</p>
    </div>
  </footer>
</template>
