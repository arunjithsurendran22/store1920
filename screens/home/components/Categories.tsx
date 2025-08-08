import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const categories = [
  'All Jewelry',
  'Women',
  'Men',
  'Kids',
  'Appliances',
  'Electronics',
  'Beauty',
  'Home & Garden',
  'Sports',
  'Toys',
];

export default function Categories() {
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {categories.map((name, idx) => {
          const isSelected = idx === selectedIndex;
          return (
            <TouchableOpacity
              key={idx}
              activeOpacity={0.7}
              onPress={() => setSelectedIndex(idx)}
              style={styles.categoryItem}
            >
              <Text style={[styles.categoryText, isSelected && styles.selectedText]}>
                {name}
              </Text>
              {isSelected && <View style={styles.underline} />}
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    backgroundColor: '#fff',
  },
  scrollContainer: {
    paddingHorizontal: 16,
  },
  categoryItem: {
    marginRight: 20,
    alignItems: 'center',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '400',
    color: '#000',
  },
  selectedText: {
    fontWeight: '700',
  },
  underline: {
    marginTop: 4,
    height: 2,
    width: '100%',
    backgroundColor: '#F13C05', // your brand primary color
    borderRadius: 1,
  },
});
