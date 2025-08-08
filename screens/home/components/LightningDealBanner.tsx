import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

const LightningDealBanner = () => {
  return (
    <TouchableOpacity style={styles.bannerContainer}>
      <Text style={styles.icon}>⚡</Text>
      <Text style={styles.boldText}>Lightning deals</Text>
      <Text style={styles.normalText}>Limited time offer</Text>
      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  bannerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EF1471', // hot pink background
    paddingVertical: 12,
    paddingHorizontal: 16,
    justifyContent: 'flex-start',
  },
  icon: {
    fontSize: 18,
    marginRight: 6,
    color: 'yellow',
  },
  boldText: {
    fontWeight: 'bold',
    color: '#fff',
    fontSize: 16,
    marginRight: 8,
  },
  normalText: {
    color: '#fff',
    fontSize: 16,
    marginRight: 8,
  },
  arrow: {
    color: '#fff',
    fontSize: 20,
    marginLeft: 'auto',
  },
});

export default LightningDealBanner;
