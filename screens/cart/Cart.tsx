import React from 'react';
import { StyleSheet, View } from 'react-native';
import CartHeader from './components/CartHeader';
import CartItemsList from './components/CartItemsList';
import CheckoutButtons from './components/CheckoutButtons';
import OrderSummary from './components/OrderSummary';

const Cart = () => {
  return (
    <View style={styles.container}>
      {/* Header */}
      <CartHeader />
      {/* Scrollable Cart Items */}
      <View style={styles.cartListWrapper}>
        <CartItemsList />
      </View>
      {/* Order Summary */}
      <OrderSummary />
      {/* Checkout Buttons */}
      <View style={styles.btn}>
        <CheckoutButtons />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#fff' },
  cartListWrapper: {
    height: 300, 
    marginVertical: 10,
  },
  btn:{
    marginTop:40
  }
});

export default Cart;
