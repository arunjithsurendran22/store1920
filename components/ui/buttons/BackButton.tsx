import { Ionicons } from '@expo/vector-icons';
import { LinkProps, useRouter } from 'expo-router';
import React from 'react';
import {
    StyleSheet,
    TouchableOpacity,
    View,
    ViewStyle,
} from 'react-native';

type Props = {
  style?: ViewStyle;
  to?: LinkProps['href']; // ✅ Makes it strongly typed to allowed routes
};

const BackButton = ({ style, to }: Props) => {
  const router = useRouter();

  const handlePress = () => {
    if (to) {
      router.push(to);
    } else {
      router.back();
    }
  };

  return (
    <View style={[styles.wrapper, style]}>
      <TouchableOpacity onPress={handlePress} style={styles.btn}>
        <Ionicons name="chevron-back" size={28} color="#6e6e6e" />
      </TouchableOpacity>
    </View>
  );
};

export default BackButton;

const styles = StyleSheet.create({
  wrapper: {
    marginTop: 16,
    paddingHorizontal: 10,
  },
  btn: {
    padding: 4,
    alignSelf: 'flex-start',
  },
});
