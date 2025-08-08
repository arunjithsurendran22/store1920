import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Props = {
  product: any;
  quantity: number;
  setQuantity: (val: number) => void;
};

export const ProductInfo = ({ product, quantity, setQuantity }: Props) => {
  return (
    <View style={styles.content}>
      <Text style={styles.title}>{product.title}</Text>
      <Text style={styles.price}>AED {product.price.toFixed(2)}</Text>
      <Text style={styles.description}>{product.description}</Text>

      <View style={styles.quantityRow}>
        <Text style={{ fontWeight: '600' }}>Quantity:</Text>
        <View style={styles.counter}>
          <TouchableOpacity
            onPress={() => quantity > 1 && setQuantity(quantity - 1)}
            style={styles.qtyBtn}
          >
            <Text style={styles.qtyText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.qtyValue}>{quantity}</Text>
          <TouchableOpacity
            onPress={() => setQuantity(quantity + 1)}
            style={styles.qtyBtn}
          >
            <Text style={styles.qtyText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity style={styles.addToCartBtn}>
        <Text style={styles.addToCartText}>Add to Cart</Text>
      </TouchableOpacity>

      <View style={styles.highlights}>
        <Text style={styles.bullet}>✅ COD fees 30% OFF</Text>
        <Text style={styles.bullet}>🚚 Free shipping for this item</Text>
        <Text style={styles.bullet}>✔ AED20.00 CREDIT FOR DELAY</Text>
        <Text style={styles.bullet}>✔ 15-DAY NO UPDATE REFUND</Text>
        <Text style={styles.bullet}>🔐 Safe payments • Secure privacy</Text>
        <Text style={styles.bullet}>✔ FREE RETURNS WITHIN 30 DAYS</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  content: { padding: 16 },
  title: { fontSize: 18, fontWeight: 'bold', marginTop: 8 },
  price: { fontSize: 16, color: '#007aff', marginVertical: 6 },
  description: { fontSize: 14, color: '#444', marginBottom: 12 },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  counter: { flexDirection: 'row', alignItems: 'center' },
  qtyBtn: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    backgroundColor: '#eee',
  },
  qtyText: { fontSize: 18 },
  qtyValue: { marginHorizontal: 12, fontSize: 16 },
  addToCartBtn: {
    marginTop: 16,
    backgroundColor: '#ff6600',
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
  },
  addToCartText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  highlights: { marginTop: 20 },
  bullet: { fontSize: 13, marginBottom: 6, color: '#444' },
});
