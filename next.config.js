
const createNextIntlPlugin = require('next-intl/plugin');

// i18n dosyasının yerini belirtiyoruz
const withNextIntl = createNextIntlPlugin('./src/i18n.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {};

module.exports = withNextIntl(nextConfig);
