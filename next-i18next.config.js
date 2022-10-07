module.exports = {
    i18n: {
        locales: ['en', 'fr', 'es', 'ar', 'sw', 'pt-br', 'ru', 'zh-hans', 'zh-Hans', 'pt-BR'],
        defaultLocale: 'en',
        localeDetection: false,
    },
    fallbackLng: {
        'zh-hans': ['zh', 'zh-Hans'],
        'pt-br': ['pt-BR']
    },
    nonExplicitSupportedLngs: true,
    trailingSlash: true,
};