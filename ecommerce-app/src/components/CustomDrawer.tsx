// src/components/CustomDrawer.tsx - Versión simplificada
import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CURRENT_USER } from '../data/userData';
import { CATEGORIES } from '../data/categories';

interface CustomDrawerProps {
  navigation: any;
}

export const CustomDrawer: React.FC<CustomDrawerProps> = ({ navigation }) => {
  const handleHomePress = () => {
    navigation.navigate('Home');
  };

  const handleProfilePress = () => {
    navigation.navigate('Profile');
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.header} onPress={handleProfilePress}>
        <Image
          source={{ uri: CURRENT_USER.avatar }}
          style={styles.avatar}
        />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{CURRENT_USER.name}</Text>
          <Text style={styles.userEmail}>{CURRENT_USER.email}</Text>
        </View>
      </TouchableOpacity>

      <ScrollView style={styles.menu}>
        <TouchableOpacity style={styles.menuItem} onPress={handleHomePress}>
          <Ionicons name="home-outline" size={22} color="#3B82F6" />
          <Text style={styles.menuText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('Cart')}>
          <Ionicons name="cart-outline" size={22} color="#3B82F6" />
          <Text style={styles.menuText}>Cart</Text>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>CATEGORIES</Text>
        {CATEGORIES.map((category) => (
          <TouchableOpacity
            key={category.id}
            style={styles.menuItem}
            onPress={handleHomePress}
          >
            <Ionicons name={category.icon as any} size={22} color="#8B5CF6" />
            <Text style={styles.menuText}>{category.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 50,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 2,
  },
  userEmail: {
    fontSize: 14,
    color: '#6B7280',
  },
  menu: {
    flex: 1,
    paddingVertical: 8,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#9CA3AF',
    paddingHorizontal: 20,
    paddingVertical: 8,
    textTransform: 'uppercase',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  menuText: {
    fontSize: 16,
    color: '#1F2937',
    marginLeft: 12,
  },
});