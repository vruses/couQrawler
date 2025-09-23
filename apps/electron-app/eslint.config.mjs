import antfu from '@repo/eslint-config'

export default antfu({
  typescript: true,
  pnpm: true,
}).overrideRules({
  'node/prefer-global/process': 'off', // Allow using `process.env`
})
