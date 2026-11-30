import { Tabs } from 'expo-router';
import { Image, StyleSheet } from 'react-native';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#143e33',
        tabBarInactiveTintColor: '#53645d',
        tabBarStyle: { backgroundColor: '#fffdf5', borderTopColor: '#dce3d9' },
        tabBarLabelStyle: { fontSize: 13, fontWeight: '700' },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => (
            <Image source={require('../../../assets/tab-home.png')} style={[styles.icon, { tintColor: color }]} accessible={false} />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color }) => (
            <Image source={require('../../../assets/tab-explore.png')} style={[styles.icon, { tintColor: color }]} accessible={false} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  icon: { width: 22, height: 22 },
});
