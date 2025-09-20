// @ts-check
import antfu from '@repo/eslint-config'
import nuxt from './.nuxt/eslint.config.mjs'

export default antfu(
  {
    formatters: true,
  },
)
  .append(nuxt())
