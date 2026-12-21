import { computed, ref, watchEffect } from 'vue'
import { en } from '../content/en'
import { pt } from '../content/pt'
import type { Locale } from '../content/types'

const STORAGE_KEY = 'locale'
const dictionaries = { pt, en }

function initialLocale(): Locale {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === 'pt' || saved === 'en') return saved
  return navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

const locale = ref<Locale>(initialLocale())
const t = computed(() => dictionaries[locale.value])

watchEffect(() => {
  localStorage.setItem(STORAGE_KEY, locale.value)
  document.documentElement.lang = t.value.meta.htmlLang
  document.title = t.value.meta.title
  document.querySelector('meta[name="description"]')?.setAttribute('content', t.value.meta.description)
})

export function useI18n() {
  const toggleLocale = () => {
    locale.value = locale.value === 'pt' ? 'en' : 'pt'
  }
  return { locale, t, toggleLocale }
}
