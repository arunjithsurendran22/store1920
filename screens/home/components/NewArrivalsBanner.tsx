import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

const NewArrivalsBanner = () => {
  return (
    <View style={styles.container}>
      <Image 
        source={require('@/assets/images/newarraivals.png')} 
        style={styles.iconImage} 
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#377DFF',
  },
  iconImage: {
    width: 380,      // adjust as needed
    height: 38,      // adjust as needed
    resizeMode: 'contain',
  },
});

export default NewArrivalsBanner;
