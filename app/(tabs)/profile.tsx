import { Feather, FontAwesome, MaterialIcons } from '@expo/vector-icons';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* Account Header */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>
        <View style={styles.rowBetween}>
          <Text style={styles.subText}>Log in to get exclusive offers</Text>
          <TouchableOpacity style={styles.loginBtn}>
            <Text style={styles.loginText}>Log In</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Language Switch */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Try Flipkart in your language</Text>
        <View style={styles.langRow}>
          {['English', 'हिंदी', 'తెలుగు', 'தமிழ்'].map((lang, idx) => (
            <TouchableOpacity key={idx} style={styles.langBtn}>
              <Text style={styles.langText}>{lang}</Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity style={styles.langBtn}>
            <Text style={[styles.langText, { color: '#2962FF' }]}>+8 more</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Account Settings */}
      <Section title="Account Settings" items={[
        { icon: <MaterialIcons name="language" size={20} color="#2962FF" />, label: 'Select Language' },
        { icon: <Feather name="bell" size={20} color="#2962FF" />, label: 'Notification Settings' },
        { icon: <Feather name="headphones" size={20} color="#2962FF" />, label: 'Help Center' },
      ]} />

      {/* Earn with Flipkart */}
      <Section title="Earn with Flipkart" items={[
        { icon: <Feather name="shopping-bag" size={20} color="#2962FF" />, label: 'Sell on Flipkart' },
      ]} />

      {/* Feedback & Info */}
      <Section title="Feedback & Information" items={[
        { icon: <Feather name="file-text" size={20} color="#2962FF" />, label: 'Terms, Policies and Licenses' },
        { icon: <FontAwesome name="question-circle-o" size={20} color="#2962FF" />, label: 'Browse FAQs' },
      ]} />
    </ScrollView>
  );
}

// 💡 Simplified to avoid JSX/TypeScript complaints
function Section({ title, items }: any) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {items.map((item: any, i: number) => (
        <TouchableOpacity key={i} style={styles.row}>
          <View style={styles.rowLeft}>
            {item.icon}
            <Text style={styles.rowLabel}>{item.label}</Text>
          </View>
          <Feather name="chevron-right" size={20} color="#C7C7CC" />
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  section: { backgroundColor: '#fff', padding: 16, marginTop: 10 },
  sectionTitle: { fontSize: 16, fontWeight: '600', marginBottom: 12 },
  subText: { fontSize: 14, color: '#555' },
  loginBtn: {
    backgroundColor: '#2962FF',
    paddingHorizontal: 20,
    paddingVertical: 6,
    borderRadius: 4,
  },
  loginText: { color: '#fff', fontWeight: '600' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  langRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  langBtn: {
    borderWidth: 1,
    borderColor: '#ddd',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 8,
    marginTop: 4,
  },
  langText: { fontSize: 14 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    alignItems: 'center',
  },
  rowLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  rowLabel: { fontSize: 15 },
});
