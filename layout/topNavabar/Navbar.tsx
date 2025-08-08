import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function TopNavbar() {
  const [searchText, setSearchText] = useState('');
  const [address, setAddress] = useState('Detecting location...');

  useEffect(() => {
    (async () => {
      // Ask for permission
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setAddress('Permission denied');
        return;
      }

      // Get coordinates
      let location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;

      // Reverse geocode -> address
      let [geo] = await Location.reverseGeocodeAsync({ latitude, longitude });

      if (geo) {
        const city = geo.city || geo.subregion || 'Unknown';
        const country = geo.country || '';
        setAddress(`${city}, ${country}`);
      }
    })();
  }, []);

  return (
    <>
      <StatusBar style="auto" />

      <View style={styles.container}>
        {/* Location Row */}
        <View style={styles.locationRow}>
          <Ionicons name="location-outline" size={20} color="#ff5a5f" />
          <Text style={styles.locationText}>{address}</Text>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <TextInput
            placeholder="Search"
            value={searchText}
            onChangeText={setSearchText}
            style={styles.searchInput}
            placeholderTextColor="#888"
          />
          <TouchableOpacity onPress={() => console.log('Search:', searchText)}>
            <Ionicons name="search" size={22} color="#000" />
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingTop: 20,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 10,
  },
  locationText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginLeft: 6,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eee',
    borderRadius: 8,
    height: 50,
    paddingHorizontal: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#333',
    paddingVertical: 0,
    marginRight: 8,
  },
});
