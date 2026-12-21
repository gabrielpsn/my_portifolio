<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from '../composables/useI18n'
import { useTheme } from '../composables/useTheme'
import { profile } from '../content/profile'
import AppIcon from './AppIcon.vue'

const { t, locale, toggleLocale } = useI18n()
const { theme, toggleTheme } = useTheme()
const open = ref(false)

const links = computed(() => [
  { href: '#sobre', label: t.value.nav.about },
  { href: '#experiencia', label: t.value.nav.experience },
  { href: '#projetos', label: t.value.nav.projects },
  { href: '#habilidades', label: t.value.nav.skills },
  { href: '#contato', label: t.value.nav.contact },
])
</script>

<template>
  <header class="nav">
    <div class="container nav__inner">
      <a href="#top" class="nav__logo">{{ profile.initials }}<span>.</span></a>

      <nav :aria-label="t.nav.about">
        <ul id="nav-links" class="nav__links" :class="{ 'is-open': open }">
          <li v-for="link in links" :key="link.href">
            <a :href="link.href" @click="open = false">{{ link.label }}</a>
          </li>
        </ul>
      </nav>

      <div class="nav__actions">
        <button class="icon-btn lang-btn" type="button" :aria-label="t.ui.langSwitch" :title="t.ui.langSwitch" @click="toggleLocale">
          {{ locale === 'pt' ? 'EN' : 'PT' }}
        </button>
        <button class="icon-btn" type="button" :aria-label="t.ui.themeToggle" :title="t.ui.themeToggle" @click="toggleTheme">
          <AppIcon :name="theme === 'dark' ? 'sun' : 'moon'" />
        </button>
        <button
          class="icon-btn nav__menu"
          type="button"
          :aria-label="t.ui.menu"
          :aria-expanded="open"
          aria-controls="nav-links"
          @click="open = !open"
        >
          <AppIcon :name="open ? 'close' : 'menu'" />
        </button>
      </div>
    </div>
  </header>
</template>
