import { useRouter } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Product = {
  id: string;
  title: string;
  price: string;
  image: string;
  originalPrice?: string;
  discountPercent?: string;
  sold?: number;
};

type Props = {
  product: Product;
  onPress?: () => void;
};

export function ProductCard({ product, onPress }: Props) {
  const router = useRouter();
  return (
    <TouchableOpacity style={styles.card} onPress={() => router.push(`/products/${product.id}`)} activeOpacity={0.9} >
      <View style={styles.inner}>
        {/* Product Image */}
        <Image source={{ uri: product.image }} style={styles.image} resizeMode="contain" />

        {/* Product Title */}
        <Text numberOfLines={2} style={styles.title}>
          {product.title}
        </Text>

        {/* Rating + Sold */}
        <View style={styles.row}>
          <Text style={styles.stars}>★★★★★</Text>
          <Text style={styles.sold}>Sold: {product.sold ?? 0}</Text>
        </View>

        {/* Price and Cart */}
        <View style={styles.priceCartRow}>
          <View>
            <View style={styles.priceRow}>
              <Text style={styles.originalPrice}>
                Đ {product.originalPrice ?? (parseFloat(product.price) + 10).toFixed(2)}
              </Text>
              <Text style={styles.discountedPrice}>Đ {product.price}</Text>
            </View>
            <View style={styles.discountTag}>
              <Text style={styles.discountText}>{product.discountPercent ?? '-24% OFF'}</Text>
            </View>
          </View>

          {/* Cart Icon next to price */}
          <TouchableOpacity style={styles.cartIcon}>
            <Text style={styles.cartText}>🛒</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 8,
    marginBottom: 12,
    height: 250, // ✅ fixed height but tighter
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  inner: {
    flex: 1,
    width: '100%',
  },
  image: {
    width: '100%',
    height: 120,
    borderRadius: 6,
  },
  title: {
    fontSize: 13,
    fontWeight: '500',
    textAlign: 'center',
    marginVertical: 6,
    height: 35,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  stars: {
    fontSize: 12,
    color: '#ccc',
  },
  sold: {
    fontSize: 12,
    color: '#444',
  },
  priceCartRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 6,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  originalPrice: {
    fontSize: 12,
    color: '#888',
    textDecorationLine: 'line-through',
    marginRight: 6,
  },
  discountedPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    marginRight: 6,
  },
  discountTag: {
    backgroundColor: '#D32F2F',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  discountText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '600',
  },
  cartIcon: {
    backgroundColor: '#f3f3f3',
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartText: {
    fontSize: 18,
  },
});
