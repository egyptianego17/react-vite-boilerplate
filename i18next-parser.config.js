export default {
  locales: ['en', 'fr', 'ar'],
  input: ['src/**/*.{ts,tsx}'],
  output: 'public/locales/$LOCALE/$NAMESPACE.json',
  keepRemoved: false,
}
