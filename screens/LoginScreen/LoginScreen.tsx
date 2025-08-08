// screens/Login.tsx
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const brand = '#9B6DFF';

export default function LoginScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>

      {/* Title */}
      <Text style={styles.title}>Sign In</Text>

      {/* Form */}
      <View style={styles.form}>
        <TextInput placeholder="Email" style={styles.input} keyboardType="email-address" />
        <TextInput placeholder="Password" style={styles.input} secureTextEntry />
      </View>

      {/* Forgot Password */}
      <Pressable onPress={() => {}}>
        <Text style={styles.forgot}>Forgot Password?</Text>
      </Pressable>

      {/* Spacer */}
      <View style={{ flex: 1 }} />

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.cta} onPress={() => {}}>
          <Text style={styles.ctaText}>Login</Text>
        </TouchableOpacity>
      </View>

      {/* Create Account Link */}
      <View style={styles.inlineText}>
        <Text style={styles.muted}>Don’t have an account? </Text>
       
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  header: { paddingHorizontal: 16, paddingTop: 8 },
  backBtn: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: '#F6F7FB',
    alignItems: 'center', justifyContent: 'center',
  },
  title: {
    fontSize: 28, fontWeight: '700', color: '#111',
    paddingHorizontal: 16, marginTop: 12,
  },
  form: {
    paddingHorizontal: 16,
    marginTop: 36,
    gap: 14,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: '#FAFAFA',
  },
  forgot: {
    textAlign: 'right',
    paddingHorizontal: 16,
    color: brand,
    marginTop: 8,
    fontWeight: '600',
  },
  inlineText: {
    flexDirection: 'row', justifyContent: 'center', alignItems: 'center',
    marginBottom: 12, paddingHorizontal: 16,
  },
  muted: { color: '#8F959E', fontSize: 14 },
  link: { color: '#111', fontSize: 14, fontWeight: '600' },
  footer: { paddingHorizontal: 0, paddingBottom: 0 },
  cta: {
    backgroundColor: brand, paddingVertical: 18, alignItems: 'center', justifyContent: 'center',
    borderTopLeftRadius: 0, borderTopRightRadius: 0,
  },
  ctaText: { color: '#fff', fontSize: 18, fontWeight: '700' },
});
