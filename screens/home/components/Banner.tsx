import React from 'react';
import { StyleSheet, View, Dimensions } from 'react-native';
import { Image } from 'expo-image';

const Banner = () => {
  return (
    <View style={styles.container}>
      <Image
        source={require('@/assets/images/banner.png')} // local image
        style={styles.banner}
        contentFit="cover" // Use "cover" for background-style behavior
      />
    </View>
  );
};

const screenWidth = Dimensions.get('window').width;

const styles = StyleSheet.create({
  container: {
    width: screenWidth,
    height: screenWidth * 0.3, // Reduced height for slimmer banner
    overflow: 'hidden',
  },
  banner: {
    width: '100%',
    height: '100%', // Match container height
  },
});

export default Banner;
