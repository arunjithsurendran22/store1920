import ProductDetails from '@/screens/productDetails';
import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function ProductDetailPage() {
  const { id } = useLocalSearchParams();
  const productId = Array.isArray(id) ? id[0] : id;

  return (
    <View style={styles.container}>
      {/* 👇 Fixed Back to Home */}
      <ProductDetails productId={productId} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
