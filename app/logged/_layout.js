import { Stack, Tabs } from 'expo-router';

// <Tabs.Screen name="index" options={{ title: 'logged' }} />
// <Tabs.Screen name="(tabs)" />

/*
    <Tabs>
      <Tabs.Screen name="index" options={{ 
        title: 'Pokemon',
        headerShown: false
        }} />
      
    </Tabs>

    <Stack>
    <Stack.Screen name="main" options={{ title: 'logged'}} />
  </Stack>

  <Tabs.Screen name="profile" options={{ 
      title: 'Cuenta'
      }} 
    />
    <Tabs.Screen name="cart" options={{ 
      title: 'Carrito'
      }} 
    />
    <Tabs.Screen name="collection" options={{ 
      title: 'Colección'
      }} 
    />
*/

export default function TabLayout() {
  return (

  <Tabs>
    <Tabs.Screen name="index" options={{ 
      title: 'Pokemon'
      }} 
    />
    <Tabs.Screen 
    name="(tabs)"
    options={{ 
      title: 'menu'
    }} 
      
    />

    
  </Tabs>

  );
}
