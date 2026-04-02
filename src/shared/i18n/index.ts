import { I18n } from 'i18n-js';
import { I18nManager } from 'react-native';

import en from './en.json';
import ar from './ar.json';

const i18n = new I18n({ en, ar });

i18n.enableFallback = true;
i18n.defaultLocale = 'en';
i18n.locale = 'en';

export const setI18nConfig = (lang: 'en' | 'ar') => {
  i18n.locale = lang;

  const isRTL = lang === 'ar';

  if (I18nManager.isRTL !== isRTL) {
    I18nManager.allowRTL(isRTL);
    I18nManager.forceRTL(isRTL);
  }
};

export default i18n;
