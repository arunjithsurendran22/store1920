import LoginScreen from '@/screens/LoginScreen';
import React from 'react';
import { StyleSheet, View } from 'react-native';

const login = () => {
  return (
    <View style={styles.container}>
      <LoginScreen />
    </View>
  );
}

export default login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff', // white background
  },
});
