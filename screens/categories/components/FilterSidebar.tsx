import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

interface Category {
  id: string;
  title: string;
  image: string;
}

interface FilterSidebarProps {
  onFilterSelect: (filterId: string) => void;
}

const categories: Category[] = [
  {
    id: '1',
    title: 'For You',
    image: 'https://cdn-icons-png.flaticon.com/512/4825/4825051.png',
  },
  {
    id: '2',
    title: 'Fashion',
    image: 'https://cdn-icons-png.flaticon.com/512/892/892458.png',
  },
  {
    id: '3',
    title: 'Appliances',
    image: 'https://cdn-icons-png.flaticon.com/512/1043/1043401.png',
  },
  {
    id: '4',
    title: 'Mobiles',
    image: 'https://cdn-icons-png.flaticon.com/512/747/747376.png',
  },
  {
    id: '5',
    title: 'Electronics',
    image: 'https://cdn-icons-png.flaticon.com/512/751/751381.png',
  },
  {
    id: '6',
    title: 'Smart Gadgets',
    image: 'https://cdn-icons-png.flaticon.com/512/3062/3062634.png',
  },
  {
    id: '7',
    title: 'Home',
    image: 'https://cdn-icons-png.flaticon.com/512/1946/1946436.png',
  },
  {
    id: '8',
    title: 'Beauty & Personal Care',
    image: 'https://cdn-icons-png.flaticon.com/512/3558/3558903.png',
  },
  {
    id: '9',
    title: 'Toys, Baby, Books...',
    image: 'https://cdn-icons-png.flaticon.com/512/4057/4057982.png',
  },
];

const FilterSidebar: React.FC<FilterSidebarProps> = ({ onFilterSelect }) => {
  const [selectedId, setSelectedId] = useState<string>('1');

  const handleSelect = (id: string) => {
    setSelectedId(id);
    onFilterSelect(id);
  };

  return (
    <View style={styles.sidebar}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {categories.map((cat) => {
          const isActive = selectedId === cat.id;
          return (
            <TouchableOpacity
              key={cat.id}
              style={[styles.tab, isActive && styles.activeTab]}
              onPress={() => handleSelect(cat.id)}
            >
              <Image source={{ uri: cat.image }} style={styles.icon} />
              <Text style={[styles.label, isActive && styles.activeLabel]}>
                {cat.title}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  sidebar: {
    width: '24%', // 👈 Keep this width
    backgroundColor: '#f1f1f1',
    paddingTop: 8,
  },
  tab: {
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 0, // 👈 No side padding
    marginVertical: 4,
  },
  activeTab: {
    backgroundColor: '#fff',
    borderLeftWidth: 4,
    borderLeftColor: '#2962FF',
  },
  icon: {
    width: 36,
    height: 36,
    marginBottom: 4,
    resizeMode: 'contain',
  },
  label: {
    fontSize: 10,
    color: '#555',
    textAlign: 'center',
    paddingHorizontal: 4,
  },
  activeLabel: {
    color: '#2962FF',
    fontWeight: 'bold',
  },
});

export default FilterSidebar;
