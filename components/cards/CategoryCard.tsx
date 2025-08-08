import { Image } from 'expo-image';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface CategoryCardProps {
  title: string;
  image: string;
  onPress?: () => void;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ title, image, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.imageWrapper}>
        <Image source={{ uri: image }} style={styles.image} contentFit="cover" />
      </View>
      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 90, // fixed width for perfect grid
    alignItems: 'center',
    marginBottom: 10,
  },
  imageWrapper: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    overflow: 'hidden',
    marginBottom: 5,
    backgroundColor: '#e0e0e0',
  },
  image: { width: '100%', height: '100%' },
  title: { fontSize: 11, fontWeight: '500', color: '#333', textAlign: 'center' },
});

export default CategoryCard;
