// App.tsx - VERSIÓN FINAL SIN ERRORES DE TYPESCRIPT
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CartProvider } from './src/context/CartContext';
import { HomeScreen } from './src/screens/home/HomeScreen';
import { ProductDetailScreen } from './src/screens/home/ProductDetailScreen';
import { ReviewsScreen } from './src/screens/home/ReviewsScreen';
import { CartScreen } from './src/screens/cart/CartScreen';
import { ProfileScreen } from './src/screens/profile/ProfileScreen';

const Stack = createNativeStackNavigator();

// Función wrapper para pantallas con parámetros
const ProductDetailWrapper = (props: any) => <ProductDetailScreen {...props} />;
const ReviewsWrapper = (props: any) => <ReviewsScreen {...props} />;

export default function App() {
  return (
    <CartProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen 
            name="Home" 
            component={HomeScreen}
            options={{ title: '🛍️ Nuestra Tienda' }}
          />
          <Stack.Screen 
            name="ProductDetail" 
            component={ProductDetailWrapper}
            options={{ title: '📱 Detalles del Producto' }}
          />
          <Stack.Screen 
            name="Reviews" 
            component={ReviewsWrapper}
            options={{ title: '⭐ Reseñas de Clientes' }}
          />
          <Stack.Screen 
            name="Cart" 
            component={CartScreen}
            options={{ title: '🛒 Carrito de Compras' }}
          />
          <Stack.Screen 
            name="Profile" 
            component={ProfileScreen}
            options={{ title: '👤 Mi Perfil' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </CartProvider>
  );
}