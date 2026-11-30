import { Image, Pressable, StyleSheet, Text } from 'react-native';
import type { Category } from '../data/categories';

const categoryImages: Record<string, number> = {
  stationery: require('../../assets/stationery.png'),
  snacks: require('../../assets/snacks.png'),
  study: require('../../assets/study.png'),
  bottles: require('../../assets/bottles.png'),
  room: require('../../assets/room.png'),
};

type CategoryCardProps = {
  category: Category;
  onPress: () => void;
};

export default function CategoryCard({ category, onPress }: CategoryCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={category.name}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <Image source={categoryImages[category.image]} style={styles.image} resizeMode="cover" accessible={false} />
      <Text style={styles.name}>{category.name}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { width: '48%', borderRadius: 16, borderWidth: 1, borderColor: '#dce3d9', overflow: 'hidden', backgroundColor: 'white' },
  pressed: { opacity: 0.7 },
  image: { width: '100%', height: 92, backgroundColor: '#e3eadc' },
  name: { color: '#183429', fontWeight: '700', fontSize: 15, padding: 12 },
});
