import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import type { Product } from '../data/products';

const productImages: Record<string, number> = {
  notebook: require('../../assets/notebook.png'),
  pencils: require('../../assets/pencils.png'),
  cookies: require('../../assets/cookies.png'),
  'trail-mix': require('../../assets/trail-mix.png'),
  lamp: require('../../assets/lamp.png'),
  headphones: require('../../assets/headphones.png'),
  'steel-bottle': require('../../assets/steel-bottle.png'),
  flask: require('../../assets/flask.png'),
  laundry: require('../../assets/laundry.png'),
  hooks: require('../../assets/hooks.png'),
};

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <View style={styles.card}>
      <Image source={productImages[product.image]} style={styles.image} resizeMode="cover" accessible={false} />
      <View style={styles.details}>
        <Text numberOfLines={2} style={styles.name}>{product.name}</Text>
        <Text style={styles.quantity}>{product.quantity}</Text>
        <Text style={styles.price}>₹{product.price}</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Add ${product.name}`}
          onPress={() => onAdd(product)}
          style={({ pressed }) => [styles.add, pressed && styles.pressed]}
        >
          <Text style={styles.addText}>ADD</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, borderRadius: 16, borderWidth: 1, borderColor: '#dce3d9', overflow: 'hidden', backgroundColor: 'white' },
  image: { width: '100%', height: 110, backgroundColor: '#e3eadc' },
  details: { flex: 1, padding: 12, gap: 6 },
  name: { color: '#183429', fontSize: 16, fontWeight: '700', lineHeight: 21 },
  quantity: { color: '#52655e', fontSize: 13 },
  price: { color: '#183429', fontSize: 18, fontWeight: '800', marginTop: 'auto' },
  add: { alignItems: 'center', justifyContent: 'center', borderRadius: 9, minHeight: 44, backgroundColor: '#dceab4' },
  addText: { color: '#143e33', fontSize: 14, fontWeight: '800' },
  pressed: { opacity: 0.7 },
});
