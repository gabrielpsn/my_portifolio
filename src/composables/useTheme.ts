import { ref, watch } from 'vue'

type Theme = 'light' | 'dark'

// O tema inicial já é aplicado por um script no index.html, antes do Vue carregar.
const theme = ref<Theme>(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')

watch(theme, (value) => {
  document.documentElement.dataset.theme = value
  localStorage.setItem('theme', value)
})

export function useTheme() {
  const toggleTheme = () => {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
  }
  return { theme, toggleTheme }
}
