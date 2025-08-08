import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

const SecureCheckout = () => {
  return (
    <View style={styles.container}>
      {/* Top banner */}
      <View style={styles.topBanner}>
        {/* Free Shipping block */}
        <View style={styles.shippingSection}>
          <Text style={styles.icon}>✅</Text>
          <View>
            <Text style={styles.titleTextDark}>Free Shipping</Text>
            <Text style={styles.subtitleTextDark}>On unlimited orders</Text>
          </View>
        </View>

        <View style={styles.verticalDivider} />

        {/* Secure Checkout block with gradient */}
        <LinearGradient
          colors={['#66BB6A', '#388E3C']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.secureBox}
        >
          <View style={styles.checkoutSection}>
            <Text style={styles.lockIcon}>🔒</Text>
            <View>
              <Text style={styles.titleText}>Secure Checkout</Text>
              <Text style={styles.subtitleText}>100% protected</Text>
            </View>
          </View>
        </LinearGradient>
      </View>

      {/* Bottom green button */}
      <TouchableOpacity style={styles.bottomBanner} activeOpacity={0.8}>
        <Image 
          source={require('@/assets/icons/Background.png')} 
          style={styles.imageIcon} 
          contentFit="contain" 
        />
        <Text style={styles.bottomText}>Why choose Store1920</Text>
        <View style={styles.spacer} />
        <Text style={styles.bottomSubText}>Free returns ›</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: width * 0.04,
    paddingVertical: width * 0.03,
  },
  topBanner: {
    flexDirection: 'row',
    backgroundColor: '#fdece7',
    padding: width * 0.04,
    borderTopLeftRadius: width * 0.05,
    borderTopRightRadius: width * 0.05,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  shippingSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  checkoutSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  secureBox: {
    padding: width * 0.025,
    borderRadius: width * 0.03,
    flex: 1,
  },
  icon: {
    fontSize: width * 0.06,
    marginRight: width * 0.02,
  },
  lockIcon: {
    fontSize: width * 0.06,
    color: '#fff',
    marginRight: width * 0.02,
  },
  imageIcon: {
    width: width * 0.06,
    height: width * 0.06,
    marginRight: width * 0.02,
  },
  titleText: {
    fontWeight: 'bold',
    color: '#fff',
    fontSize: 12,
  },
  subtitleText: {
    color: '#f0f0f0',
    fontSize: width * 0.035,
  },
  titleTextDark: {
    fontWeight: 'bold',
    color: '#007a00',
    fontSize: width * 0.04,
  },
  subtitleTextDark: {
    color: '#555',
    fontSize: width * 0.035,
  },
  verticalDivider: {
    width: 1,
    backgroundColor: '#ccc',
    height: '70%',
    marginHorizontal: width * 0.04,
  },
  bottomBanner: {
    backgroundColor: '#007a00',
    marginTop: width * 0.04,
    padding: width * 0.04,
    borderRadius: width * 0.04,
    flexDirection: 'row',
    alignItems: 'center',
  },
  bottomText: {
    color: '#fff',
    fontSize: width * 0.04,
    fontWeight: 'bold',
    marginLeft: width * 0.02,
  },
  bottomSubText: {
    color: '#fff',
    fontSize: width * 0.035,
  },
  spacer: {
    flex: 1,
  },
});

export default SecureCheckout;
