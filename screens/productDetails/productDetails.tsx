import { Product } from '@/types/Product'; // ✅ update path as needed
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { ProductDetailsCarousel } from './components/ProductDetailsCarousel';
import { ProductInfo } from './components/ProductInfo';
import { RelatedProducts } from './components/RelatedProducts';

type Props = {
  productId?: string | string[];
};

export default function ProductDetails({ productId = '1' }: Props) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${productId}`)
      .then(res => res.json())
      .then((data: Product) => {
        setProduct(data);
        setLoading(false);
      });
  }, [productId]);

  if (loading || !product) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#ff6600" />
      </View>
    );
  }

  const images: string[] = Array(4).fill(product.image);

  return (
    <ScrollView contentContainerStyle={styles.scrollContent}>
      <ProductDetailsCarousel
        images={images}
        activeIndex={activeIndex}
        setActiveIndex={setActiveIndex}
      />
      <ProductInfo
        product={product}
        quantity={quantity}
        setQuantity={setQuantity}
      />
      <RelatedProducts excludeId={product.id.toString()} /> 
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 50,
    backgroundColor: '#fff',
    marginTop:40,
    paddingVertical:30
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
