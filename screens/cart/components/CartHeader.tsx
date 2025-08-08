import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const CartHeader = () => (
  <View style={styles.container}>
    <Ionicons name="cart-outline" size={24} color="#111" style={styles.icon} />
    <View>
      <Text style={styles.title}>Shopping Cart</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  icon: { marginRight: 8 },
  title: { fontSize: 20, fontWeight: '700', color: '#111' },
  subtitle: { fontSize: 13, color: '#777' },
});

export default CartHeader;
