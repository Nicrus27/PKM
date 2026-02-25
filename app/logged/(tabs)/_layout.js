import { Stack, Tabs } from 'expo-router';

export default function TabLayout() {
  return (

  <Tabs>
    <Tabs.Screen name="cart" options={{ 
      title: 'carrito'
      }} 
    />
    <Tabs.Screen name="collection" options={{ 
      title: 'coleccion'
      }} 
    />
    <Tabs.Screen name="profile" options={{ 
      title: 'perfil'
      }} 
    />

  </Tabs>

  );
}
