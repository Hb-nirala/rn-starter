import { StyleProp, TextStyle, ViewStyle } from 'react-native';
import { useLanguage } from '../../context/languageContext';

export const useRTLStyles = () => {
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  console.log('language', language, isRTL);

  const textStyle: StyleProp<TextStyle> = {
    writingDirection: isRTL ? 'rtl' : 'ltr',
    textAlign: isRTL ? 'right' : 'left',
  };

  const row: StyleProp<ViewStyle> = {
    flexDirection: isRTL ? 'row-reverse' : 'row',
  };

  return {
    isRTL,
    textStyle,
    row,
  };
};
