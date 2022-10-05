const { i18n } = require('./next-i18next.config');

const isProd = process.env.NODE_ENV === 'production'

module.exports = {
  reactStrictMode: true,
  i18n: {
    locales: ['en', 'fr', 'es', 'ar', 'sw', 'zh-hans', 'ru', 'pt-br'],
    defaultLocale: 'en'
  },
  reloadOnPrerender:	false,
  assetPrefix: isProd ? 'https://cdn.unenvironment.org' : '',
  images: {
    domains: ['cdn.unenvironment.org', 'default', 'staging.unenvironment.xyz','assets.unenvironment.org'],
  },
}
