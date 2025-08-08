import CategoryCard from '@/components/cards/CategoryCard';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import FilterSidebar from './components/FilterSidebar';

const Categories = () => {
  const [categories, setCategories] = useState<any[]>([]);
  const [filteredCategories, setFilteredCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCategories = async () => {
    try {
      const res = await fetch('https://fakestoreapi.com/products/categories');
      const data = await res.json();
      const formatted = data.map((cat: string, index: number) => ({
        id: index.toString(),
        title: cat.charAt(0).toUpperCase() + cat.slice(1),
        image: `https://picsum.photos/seed/${cat}/200/200`,
      }));
      setCategories(formatted);
      setFilteredCategories(formatted);
    } catch (err) {
      console.log('Error fetching categories:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleFilterSelect = (filter: string) => {
    setFilteredCategories(
      filter === 'All'
        ? categories
        : categories.filter((cat) => cat.title.toLowerCase().includes(filter.toLowerCase()))
    );
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#007a00" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FilterSidebar onFilterSelect={handleFilterSelect} />
      <View style={styles.categoryWrapper}>
        <Text style={styles.heading}>Shop by Category</Text>
        <FlatList
          data={filteredCategories}
          keyExtractor={(item) => item.id}
          numColumns={3}
          columnWrapperStyle={styles.row}
          contentContainerStyle={{ paddingHorizontal: 5 }}
          renderItem={({ item }) => (
            <CategoryCard
              title={item.title}
              image={item.image}
              onPress={() => console.log(`Tapped on ${item.title}`)}
            />
          )}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, flexDirection: 'row', backgroundColor: '#fff' },
  categoryWrapper: { flex: 1, marginTop: 10 },
  heading: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, marginLeft: 8, color: '#333' },
  row: { justifyContent: 'flex-start', gap: 5 }, // 🔥 tightly packed cards
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});

export default Categories;
