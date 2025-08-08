import Categories from '@/screens/categories';
import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function CategoriesScreen() {
  return (
    <View style={styles.container}>
      <Categories /> 
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center',  backgroundColor:"white" ,
    paddingTop: 30,   
    paddingBottom: 5,  } ,

  text: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
});
