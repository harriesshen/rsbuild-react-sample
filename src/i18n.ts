import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import Backend from 'i18next-http-backend'; // 用於按需載入

i18n
  // 1. 啟用 HTTP 後端 (從 /public/locales/ 載入 JSON)
  .use(Backend)
  // 2. 啟用語言偵測
  .use(LanguageDetector)
  // 3. 將 i18n 實例傳遞給 react-i18next
  .use(initReactI18next)
  // 4. 初始化 i18next
  .init({
    // 預設語言
    fallbackLng: 'en',
    // 預設的命名空間 (會最先被載入)
    defaultNS: 'common',
    // 您要載入的命名空間
    ns: [
      'common',
      'validation',
      'homePage',
      'productDetail',
      'cartPage',
      'checkoutPage',
    ],
    debug: import.meta.env.DEV, // 開發模式下開啟 debug

    interpolation: {
      escapeValue: false, // React 已經會處理 XSS，所以關閉
    },

    // 語言偵測的設定
    detection: {
      order: ['localStorage', 'navigator'], // 優先從 localStorage 讀取
      caches: ['localStorage'],
    },

    // HTTP 後端的設定
    backend: {
      loadPath: '/locales/{{lng}}/{{ns}}.json', // JSON 檔案的路徑
    },
  });

export default i18n;
