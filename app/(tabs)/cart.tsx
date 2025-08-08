import Cart from '@/screens/cart';
import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function CartScreen() {
  return (
    <View style={styles.container}>
      <Cart />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingTop: 20,   
    paddingHorizontal: 8, 
    paddingBottom: 5,  
  },
});
