import { defineConfig } from '@twind/core'
import presetAutoprefix from '@twind/preset-autoprefix'
import presetTailwind from '@twind/preset-tailwind'

export const BRAND = '#CC1316'
export const BRAND_DARK = '#A50F12'

export default defineConfig({
  presets: [presetAutoprefix(), presetTailwind()],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#CC1316', dark: '#A50F12', light: '#F8E5E5' },
        cream: '#F7F1E8',
        ink: '#211C18',
        muted: '#7A716A',
      },
      fontFamily: {
        display: ['Fredoka', 'ui-rounded', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
})
