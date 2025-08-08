import CartItemCard from '@/components/cards/CartItemCard';
import React from 'react';
import { FlatList, StyleSheet } from 'react-native';

const sampleItems = [
  { id: '1', image: 'https://picsum.photos/100', title: 'Wireless Headphones', price: 150, quantity: 1 },
  { id: '2', image: 'https://picsum.photos/101', title: 'Smart Watch', price: 300, quantity: 2 },
  { id: '3', image: 'https://picsum.photos/102', title: 'Bluetooth Speaker', price: 120, quantity: 1 },
  { id: '4', image: 'https://picsum.photos/103', title: 'Gaming Mouse', price: 80, quantity: 1 },
  { id: '5', image: 'https://picsum.photos/104', title: 'Mechanical Keyboard', price: 200, quantity: 1 },
  { id: '6', image: 'https://picsum.photos/105', title: 'Fitness Tracker', price: 250, quantity: 1 },
  { id: '7', image: 'https://picsum.photos/106', title: 'USB-C Hub', price: 90, quantity: 1 },
];

const CartItemsList = () => (
  <FlatList
    data={sampleItems}
    keyExtractor={(item) => item.id}
    renderItem={({ item }) => (
      <CartItemCard
        image={item.image}
        title={item.title}
        price={item.price}
        quantity={item.quantity}
        onIncrease={() => console.log('Increase', item.id)}
        onDecrease={() => console.log('Decrease', item.id)}
        onRemove={() => console.log('Remove', item.id)}
      />
    )}
    contentContainerStyle={styles.list}
    showsVerticalScrollIndicator={true} // ✅ Scroll only inside list
  />
);

const styles = StyleSheet.create({
  list: { gap: 12, padding:10 },
});

export default CartItemsList;
