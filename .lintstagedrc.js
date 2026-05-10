export default {
  // TypeScript/TSX files
  '*.{ts,tsx}': [
    // Type check (only staged files)
    () => 'tsc --noEmit',
    // Lint and auto-fix
    'eslint --fix',
    // Format
    'prettier --write',
  ],

  // JavaScript files
  '*.{js,jsx}': [
    'eslint --fix',
    'prettier --write',
  ],

  // JSON, CSS, MD files
  '*.{json,css,scss,md}': [
    'prettier --write',
  ],
}
