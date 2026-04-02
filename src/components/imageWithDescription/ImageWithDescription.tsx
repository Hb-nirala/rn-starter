import React from 'react';
import {
  View,
  Image,
  StyleSheet,
  Dimensions,
  StyleProp,
  ImageStyle,
} from 'react-native';
import { palette } from '../../shared/theme';
import AppText from '../common/appText/AppText';

const ImageWithDescription = ({
  subTitle,
  title,
  description1,
  description2,
  imageStyle,
}: {
  subTitle?: string;
  title?: string;
  description1?: string;
  description2?: string;
  imageStyle?: StyleProp<ImageStyle>;
}) => {
  return (
    <View style={styles.container}>
      <Image
        style={[styles.imageStyle, imageStyle]}
        source={{
          uri: 'https://presidentirro.projectspreview.net/wp-content/uploads/elementor/thumbs/Untitled-design-44-2-recwu2te4egq13jgtq5qe9ig6dwgi5rw37or967mue.png',
        }}
        resizeMode="contain"
      />
      {subTitle ? (
        <AppText style={styles.subTitleTextStyle}>{subTitle}</AppText>
      ) : null}
      {title ? <AppText style={styles.TitleTextStyle}>{title}</AppText> : null}
      {description1 ? (
        <AppText style={styles.descriptionText1Style} color={palette.textMuted}>
          {description1}
        </AppText>
      ) : null}
      {description2 ? (
        <AppText style={styles.descriptionText2Style} color={palette.textMuted}>
          {description2}
        </AppText>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  subTitleTextStyle: {
    fontSize: 13,
    lineHeight: 16,
    margin: 5,
    fontWeight: 'bold',
  },
  TitleTextStyle: {
    fontSize: 20,
    lineHeight: 20,
    margin: 5,
    fontWeight: 'bold',
  },
  descriptionText1Style: {
    fontSize: 15,
    lineHeight: 20,
    margin: 5,
    fontWeight: 'regular',
  },
  descriptionText2Style: {
    fontSize: 15,
    lineHeight: 20,
    margin: 5,
    fontWeight: 'regular',
  },
  imageStyle: {
    width: '100%',
    height: Dimensions.get('screen').height * 0.63,
    // marginVertical: 20,
  },
});

export default ImageWithDescription;
