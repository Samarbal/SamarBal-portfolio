import js from '@eslint/js'
import tseslint from 'typescript-eslint'

export default tseslint.config(
  { ignores: ['dist', 'node_modules', '.qa-refine'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
)
