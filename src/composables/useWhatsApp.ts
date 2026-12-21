import { computed } from 'vue'
import { profile } from '../content/profile'
import { useI18n } from './useI18n'

/** Link do WhatsApp com uma mensagem inicial no idioma ativo. */
export function useWhatsApp() {
  const { t } = useI18n()
  return computed(
    () => `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(t.value.ui.whatsappMessage)}`,
  )
}
