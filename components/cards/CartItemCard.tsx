import React from 'react';
import { Image, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface CartItemCardProps {
  image: string;
  title: string;
  price: number;
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
}

const CartItemCard: React.FC<CartItemCardProps> = ({
  image,
  title,
  price,
  quantity,
  onIncrease,
  onDecrease,
  onRemove,
}) => {
  return (
    <View style={styles.card}>
      {/* Product Image */}
      <Image source={{ uri: image }} style={styles.image} />

      {/* Info Section */}
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>{title}</Text>
        <Text style={styles.price}>AED {price.toFixed(2)}</Text>

        {/* Quantity Actions */}
        <View style={styles.actions}>
          <TouchableOpacity onPress={onDecrease} style={styles.qtyBtn}>
            <Text style={styles.qtyBtnText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.qtyText}>{quantity}</Text>
          <TouchableOpacity onPress={onIncrease} style={styles.qtyBtn}>
            <Text style={styles.qtyBtnText}>+</Text>
          </TouchableOpacity>
        </View>

        {/* Remove Button */}
        <TouchableOpacity onPress={onRemove}>
          <Text style={styles.remove}>Remove</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    marginBottom: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,

    // ✅ 4-sided shadow effect
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
      },
      android: {
        elevation: 6,
      },
    }),
  },
  image: { 
    width: 80, 
    height: 80, 
    borderRadius: 8,
    backgroundColor: '#f5f5f5', 
  },
  info: { flex: 1, marginLeft: 12 },
  title: { fontSize: 16, fontWeight: '600', color: '#111' },
  price: { fontSize: 15, fontWeight: '600', color: '#007a00', marginVertical: 6 },

  actions: { flexDirection: 'row', alignItems: 'center', marginVertical: 4 },
  qtyBtn: { 
    width: 32, 
    height: 32, 
    backgroundColor: '#f0f0f0',
    alignItems: 'center', 
    justifyContent: 'center', 
    borderRadius: 8,
  },
  qtyBtnText: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  qtyText: { marginHorizontal: 10, fontSize: 15, fontWeight: '500', color: '#333' },

  remove: { color: '#e63946', fontSize: 13, fontWeight: '500', marginTop: 6 },
});

export default CartItemCard;
