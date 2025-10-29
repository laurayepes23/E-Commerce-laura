// src/navigation/types.ts
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Home: undefined;
  ProductDetail: { productId: number };
  Reviews: { productId: number };
  Cart: undefined;
  Profile: undefined;
};

// Tipos para las props de navegación
export type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Home'
>;

export type ProductDetailScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'ProductDetail'
>;

export type ReviewsScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Reviews'
>;

export type CartScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Cart'
>;

export type ProfileScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Profile'
>;