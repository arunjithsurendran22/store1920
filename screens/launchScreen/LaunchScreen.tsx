// screens/LaunchScreen.tsx
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';

export default function LaunchScreen() {
    const router = useRouter();
  const scale = useRef(new Animated.Value(0.5)).current; // start small
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(500), // wait before starting
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 1500, // fade-in
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 1,
          duration: 2000, // slow scale
          easing: Easing.out(Easing.back(1.5)), // gentle bounce
          useNativeDriver: true,
        }),
      ]),
    ]).start(() => {
      // Navigate to Login after animation finishes
      router.navigate('/login') 
    });
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={{ opacity, transform: [{ scale }] }}>
        <Image
          source={require('@/assets/icons/logoWhite.png')}
          style={styles.logo}
          contentFit="contain"
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#9B6DFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 140,
    height: 140,
  },
});
