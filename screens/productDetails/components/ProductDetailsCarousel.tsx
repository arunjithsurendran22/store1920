import { brandPrimary } from '@/constants/Colors';
import React from 'react';
import { Dimensions, FlatList, Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';


const { width } = Dimensions.get('window');

type Props = {
  images: string[];
  activeIndex: number;
  setActiveIndex: (index: number) => void;
};

export const ProductDetailsCarousel = ({ images, activeIndex, setActiveIndex }: Props) => {
  return (
    <View style={styles.wrapper}>
      <Carousel
        loop
        width={width}
        height={360}
        data={images}
        scrollAnimationDuration={500}
        onSnapToItem={setActiveIndex}
        renderItem={({ item }) => (
          <Image source={{ uri: item }} style={styles.carouselImage} resizeMode="contain" />
        )}
      />
      <FlatList
        horizontal
        data={images}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item, index }) => (
          <TouchableOpacity onPress={() => setActiveIndex(index)}>
            <Image
              source={{ uri: item }}
              style={[styles.thumbnail, index === activeIndex && styles.activeThumbnail]}
              resizeMode="contain" 
            />
          </TouchableOpacity>
        )}
        style={styles.thumbnailList}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: { backgroundColor: '#fff', paddingBottom: 10 },
  carouselImage: { width: '100%', height: 360 },
  thumbnailList: { marginVertical: 8, paddingHorizontal: 12 },
  thumbnail: {
    width: 60,
    height: 60,
    marginRight: 10,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#ccc',
    padding:5
  

  },
  activeThumbnail: {
    borderColor: brandPrimary,
    borderWidth: 2,
  },
});