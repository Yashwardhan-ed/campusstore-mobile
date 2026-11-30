import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { categories } from '../../data/categories';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);

  return (
    <SafeAreaView style={styles.screen} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      <View style={styles.content}>
        <Text accessibilityRole="header" style={styles.title}>
          {category?.name ?? 'Category not found'}
        </Text>
        <Text style={styles.description}>
          {category ? 'Products coming next.' : 'Go back and choose a category from the catalog.'}
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f6f5ee' },
  content: { padding: 20, gap: 8, width: '100%', maxWidth: 640, alignSelf: 'center' },
  title: { color: '#183429', fontSize: 28, fontWeight: '800' },
  description: { color: '#43584e', fontSize: 15, lineHeight: 22 },
});
