import { brandPrimary } from '@/constants/Colors';
import { Product } from '@/types/Product';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

type Props = {
  excludeId: string | undefined;
};

export const RelatedProducts = ({ excludeId }: Props) => {
  const [products, setProducts] = useState<Product[]>([]);
  const router = useRouter();

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then((data: Product[]) => {
        const filtered = data.filter(p => p.id.toString() !== excludeId);
        setProducts(filtered.slice(0, 8)); // limit to 8 related products
      });
  }, [excludeId]);

  const handlePress = (id: number) => {
    router.push(`/(tabs)/products/${id}`);
  };

  return (
    <View style={styles.wrapper}>
      <Text style={styles.heading}>Related Products</Text>
      <FlatList
        horizontal
        data={products}
        keyExtractor={(item) => item.id.toString()}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => handlePress(item.id)}>
            <Image source={{ uri: item.image }} style={styles.image} resizeMode="contain" />
            <Text numberOfLines={2} style={styles.title}>{item.title}</Text>
            <Text style={styles.price}>AED {item.price.toFixed(2)}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  list: {
    gap: 12,
  },
  card: {
    width: 140,
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#fff',
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 100,
  },
  title: {
    fontSize: 13,
    fontWeight: '500',
    marginTop: 6,
    color: '#444',
  },
  price: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 4,
    color: brandPrimary,
  },
});
