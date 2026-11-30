import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '../../components/ProductCard';
import { categories } from '../../data/categories';
import { products, type Product } from '../../data/products';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  function handleAdd(product: Product) {
    Alert.alert(product.name, 'Cart is coming soon.');
  }

  return (
    <SafeAreaView style={styles.screen} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      {category ? (
        <FlatList
          data={categoryProducts}
          renderItem={({ item }) => (
            <View style={styles.productCell}>
              <ProductCard product={item} onAdd={handleAdd} />
            </View>
          )}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.content}
          ListHeaderComponent={
            <View style={styles.header}>
              <Text accessibilityRole="header" style={styles.title}>{category.name}</Text>
              <Text style={styles.description}>
                {categoryProducts.length} {categoryProducts.length === 1 ? 'item' : 'items'}
              </Text>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text accessibilityRole="header" style={styles.emptyTitle}>No products yet</Text>
              <Text style={styles.description}>Check back for new campus essentials in this category.</Text>
            </View>
          }
        />
      ) : (
        <View style={styles.content}>
          <Text accessibilityRole="header" style={styles.title}>Category not found</Text>
          <Text style={styles.description}>Go back and choose a category from the catalog.</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f6f5ee' },
  content: { padding: 20, gap: 12, width: '100%', maxWidth: 640, alignSelf: 'center' },
  row: { justifyContent: 'space-between', alignItems: 'stretch' },
  productCell: { width: '48%' },
  header: { gap: 4 },
  empty: { padding: 16, gap: 6, backgroundColor: 'white', borderRadius: 14 },
  emptyTitle: { color: '#183429', fontSize: 18, fontWeight: '700' },
  title: { color: '#183429', fontSize: 28, fontWeight: '800' },
  description: { color: '#43584e', fontSize: 15, lineHeight: 22 },
});
