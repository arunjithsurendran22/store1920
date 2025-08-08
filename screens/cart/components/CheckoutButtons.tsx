import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const CheckoutButtons = () => (
  <View>
    <TouchableOpacity style={styles.primaryButton}>
      <Text style={styles.primaryText}>Proceed to checkout</Text>
    </TouchableOpacity>
    <TouchableOpacity style={styles.secondaryButton}>
      <Text style={styles.secondaryText}>Express checkout with PayPal</Text>
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  primaryButton: {
    backgroundColor: '#ff4500',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  primaryText: { color: '#fff', fontWeight: '600', fontSize: 16 },
  secondaryButton: {
    borderWidth: 1,
    borderColor: '#0070ba',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  secondaryText: { color: '#0070ba', fontWeight: '600', fontSize: 16 },
});

export default CheckoutButtons;
