import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '../../components/CategoryCard';
import { categories } from '../../data/categories';

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const trimmedQuery = searchQuery.trim();

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.hero}>
          <View style={styles.headerRow}>
            <Text style={styles.brand}>CampusStore</Text>
            <Text style={styles.location}>North Quad</Text>
          </View>
          <Text style={styles.tagline}>Ready for your next class.</Text>
        </View>

        <View style={styles.searchRow}>
          <TextInput
            accessibilityLabel="Search campus essentials"
            placeholder="Try notebooks, snacks, bottles…"
            placeholderTextColor="#52655e"
            style={styles.input}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <Pressable accessibilityRole="button" accessibilityLabel="Clear search" onPress={() => setSearchQuery('')} style={styles.clear}>
              <Text style={styles.clearText}>Clear</Text>
            </Pressable>
          )}
        </View>
        {trimmedQuery.length > 0 && (
          <Text style={styles.preview}>Searching for: {trimmedQuery}</Text>
        )}

        <View style={styles.section}>
          <Text accessibilityRole="header" style={styles.title}>Shop by Category</Text>
          <Text style={styles.description}>
            Find essentials for lecture halls, library sessions and hostel rooms.
          </Text>
          <View style={styles.grid}>
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                onPress={() => router.push({ pathname: '/category/[id]', params: { id: category.id } })}
              />
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f6f5ee' },
  content: { padding: 20, gap: 20, width: '100%', maxWidth: 640, alignSelf: 'center' },
  hero: { backgroundColor: '#143e33', borderRadius: 24, padding: 20, gap: 18 },
  headerRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  brand: { color: '#fffdf5', fontSize: 22, fontWeight: '800' },
  location: { color: '#203c30', backgroundColor: '#dceab4', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5, fontSize: 12, fontWeight: '700' },
  tagline: { color: '#fffdf5', fontSize: 34, lineHeight: 39, fontWeight: '800' },
  searchRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'white', borderRadius: 14, borderWidth: 1, borderColor: '#c9d4cb' },
  input: { flex: 1, minHeight: 50, paddingHorizontal: 14, color: '#183429', fontSize: 15 },
  clear: { minHeight: 48, paddingHorizontal: 14, justifyContent: 'center' },
  clearText: { color: '#275740', fontWeight: '700' },
  preview: { color: '#275740', fontSize: 14 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12, marginTop: 6 },
  section: { gap: 8 },
  title: { color: '#183429', fontSize: 24, fontWeight: '800' },
  description: { color: '#43584e', fontSize: 15, lineHeight: 22 },
});
