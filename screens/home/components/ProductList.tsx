import { ProductCard } from '@/components/cards/ProductCard';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Dimensions, ScrollView, StyleSheet, View } from 'react-native';
import { Link } from 'expo-router';

const windowWidth = Dimensions.get('window').width;
const CARD_MARGIN = 12;
const CARD_WIDTH = (windowWidth - CARD_MARGIN * 3) / 2;

type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
};

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch('https://fakestoreapi.com/products?limit=8');
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  if (loading) {
    return (
      <View style={[styles.container, styles.loading]}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.grid}>
          {products.map((product) => (
            <View key={product.id} style={[styles.cardWrapper, { width: CARD_WIDTH }]}>
              <ProductCard
                product={{
                  id: product.id.toString(),
                  title: product.title,
                  price: product.price.toFixed(2),
                  image: product.image,
                }}
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 8,
    backgroundColor: '#fff',  // fixed background color
  },
  loading: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingHorizontal: CARD_MARGIN,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  cardWrapper: {
    marginBottom: CARD_MARGIN,
  },
});
