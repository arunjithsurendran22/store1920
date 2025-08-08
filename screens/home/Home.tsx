import TopNavbar from '@/layout/topNavabar/Navbar';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Categories from './components/Categories';
import LightningDealBanner from './components/LightningDealBanner';
import ProductCategoriesCarousel from './components/ProductCategoriesCarousel';
import ProductList from './components/ProductList';
import SecureCheckout from './components/SecureCheckout';
import SummerSavings from './components/SummerSavings';

export default function Home() {
  return (
    <View style={styles.container}>
      {/* Categories stays fixed on top */}
      <TopNavbar />
      <Categories />

      {/* Scrollable content below */}
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* <Banner /> */}
        <SecureCheckout />
        <LightningDealBanner />
        <ProductCategoriesCarousel />
        {/* <NewArrivalsBanner /> */}
        <SummerSavings />
        <ProductList />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    paddingBottom: 40, // extra spacing for bottom content
  },
});
