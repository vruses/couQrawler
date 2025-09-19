import antfu from '@repo/eslint-config'

export default antfu({
  typescript: true,
}).overrideRules({
  'no-console': 'off',
  'node/prefer-global/process': 'off', // Allow using `process.env`
})
