import { Tabs } from 'expo-router';
import { Droplets, Recycle, Settings, Calculator } from 'lucide-react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#3498db',
        tabBarInactiveTintColor: '#7f8c8d',
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopWidth: 1,
          borderTopColor: '#ecf0f1',
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'محطة التحلية',
          tabBarIcon: ({ size, color }) => (
            <Droplets size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="treatment"
        options={{
          title: 'محطة المعالجة',
          tabBarIcon: ({ size, color }) => (
            <Recycle size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="ro-system"
        options={{
          title: 'التناضح العكسي',
          tabBarIcon: ({ size, color }) => (
            <Settings size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="chemicals"
        options={{
          title: 'الحسابات',
          tabBarIcon: ({ size, color }) => (
            <Calculator size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}