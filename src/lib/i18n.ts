/**
 * react-i18next 초기화 설정
 */

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// 번역 리소스 import
import enCommon from '@/locales/en/common.json';
import enProduct from '@/locales/en/product.json';
import jaCommon from '@/locales/ja/common.json';
import zhCNCommon from '@/locales/zh-CN/common.json';
import frCommon from '@/locales/fr/common.json';
import esCommon from '@/locales/es/common.json';
import arCommon from '@/locales/ar/common.json';
import ruCommon from '@/locales/ru/common.json';

const resources = {
  en: {
    common: enCommon,
    product: enProduct,
  },
  ja: {
    common: jaCommon,
  },
  'zh-CN': {
    common: zhCNCommon,
  },
  fr: {
    common: frCommon,
  },
  es: {
    common: esCommon,
  },
  ar: {
    common: arCommon,
  },
  ru: {
    common: ruCommon,
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en', // 기본 언어
    fallbackLng: 'en',
    defaultNS: 'common',
    ns: ['common', 'product'],
    interpolation: {
      escapeValue: false, // React에서는 XSS 보호가 기본
    },
  });

export default i18n;
