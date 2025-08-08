import React, { useState } from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const categories = [
  { id: '1', title: 'Recommended' },
  { id: '2', title: 'Automotive & Industrial' },
  { id: '3', title: 'Electronics' },
  { id: '4', title: 'Fashion' },
  { id: '5', title: 'Home & Kitchen' },
  { id: '6', title: 'Beauty & Personal Care' },
];

const SummerSavings = () => {
  const [selectedId, setSelectedId] = useState('1'); // Default selected tab

  const renderCategory = ({ item }: { item: typeof categories[0] }) => {
    const isSelected = selectedId === item.id;

    return (
      <TouchableOpacity
        onPress={() => setSelectedId(item.id)}
        style={[styles.categoryBtn, isSelected && styles.selectedBtn]}
      >
        <Text style={[styles.categoryText, isSelected && styles.selectedText]}>
          {item.title}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header with icons */}
      <View style={styles.headerRow}>
        <Image source={require('@/assets/icons/discount.png')} style={styles.icon} />
        <Text style={styles.headerText}>SUMMER SAVINGS</Text>
        <Image source={require('@/assets/icons/discount.png')} style={styles.icon} />
      </View>

      {/* Subheader */}
      <Text style={styles.subHeaderText}>
        <Text style={styles.boldBlack}>BROWSE WHAT EXCITES YOU</Text>
      </Text>
      

      {/* FlatList for selectable tabs */}
      <FlatList
        data={categories}
        horizontal
        keyExtractor={(item) => item.id}
        renderItem={renderCategory}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
    backgroundColor: '#fff',
   
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  icon: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
    marginHorizontal: 4,
  },
  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FF7A00',
  },
  subHeaderText: {
    textAlign: 'center',
    marginBottom: 12,

  },
  boldBlack: {
    fontSize: 18,
    fontWeight: '900',
    color: '#000',
  },
  listContent: {
    paddingHorizontal: 16,
  },
  categoryBtn: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 30,
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginRight: 12,
    backgroundColor: '#fff',
  },
  selectedBtn: {
    backgroundColor: '#E53E1C',
    borderColor: '#E53E1C',
  },
  categoryText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#333',
  },
  selectedText: {
    color: '#fff',
  },
});

export default SummerSavings;
