import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const OrderSummary = () => {
  const total = 250;
  const discount = 50;

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Order Summary</Text>
      <View style={styles.row}>
        <Text style={styles.label}>Item(s) total:</Text>
        <Text style={styles.strike}>AED {total.toFixed(2)}</Text>
      </View>
      <View style={styles.row}>
        <Text style={[styles.label, styles.discount]}>Item(s) discount:</Text>
        <Text style={styles.discount}>-AED {discount.toFixed(2)}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalValue}>AED {(total - discount).toFixed(2)}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginTop: 16, paddingVertical: 16, borderTopWidth: 1, borderColor: '#ddd' },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  label: { fontSize: 14, color: '#555' },
  strike: { fontSize: 14, color: '#aaa', textDecorationLine: 'line-through' },
  discount: { fontSize: 14, fontWeight: '600', color: 'red' },
  totalLabel: { fontSize: 16, fontWeight: 'bold' },
  totalValue: { fontSize: 16, fontWeight: 'bold', color: '#000' },
});

export default OrderSummary;
