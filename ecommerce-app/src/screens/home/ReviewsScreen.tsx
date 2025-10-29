// src/screens/home/ReviewsScreen.tsx
import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ReviewCard } from '../../components/ReviewCard';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';

type ReviewsScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList
>;

interface Props {
  navigation: ReviewsScreenNavigationProp;
  route: {
    params: {
      productId: number;
    };
  };
}

const MOCK_REVIEWS = [
  {
    id: 1,
    productId: 1,
    userName: 'John Doe',
    userAvatar: 'https://i.pravatar.cc/150?img=1',
    rating: 5,
    comment: 'Amazing phone! The camera quality is outstanding and the battery life is excellent. Definitely worth the price.',
    date: '2025-01-15',
    helpful: 45,
  },
  {
    id: 2,
    productId: 1,
    userName: 'Sarah Smith',
    userAvatar: 'https://i.pravatar.cc/150?img=2',
    rating: 4,
    comment: 'Great phone but a bit pricey. The titanium design looks premium and feels great in hand.',
    date: '2025-01-10',
    helpful: 23,
  },
  {
    id: 3,
    productId: 1,
    userName: 'Mike Johnson',
    userAvatar: 'https://i.pravatar.cc/150?img=3',
    rating: 5,
    comment: 'Best phone I have ever owned. The performance is incredible and the display is stunning.',
    date: '2025-01-08',
    helpful: 67,
  },
  {
    id: 4,
    productId: 1,
    userName: 'Emma Wilson',
    userAvatar: 'https://i.pravatar.cc/150?img=4',
    rating: 4,
    comment: 'Very satisfied with my purchase. The camera system is professional grade.',
    date: '2025-01-05',
    helpful: 12,
  },
];

export const ReviewsScreen: React.FC<Props> = ({ navigation, route }) => {
  const { productId } = route.params;

  const calculateAverageRating = () => {
    const total = MOCK_REVIEWS.reduce((sum, review) => sum + review.rating, 0);
    return (total / MOCK_REVIEWS.length).toFixed(1);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Ionicons
        key={index}
        name={index < rating ? 'star' : 'star-outline'}
        size={20}
        color="#FFD700"
      />
    ));
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Customer Reviews</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.ratingSummary}>
        <View style={styles.overallRating}>
          <Text style={styles.averageRating}>{calculateAverageRating()}</Text>
          <View style={styles.starsContainer}>
            {renderStars(Number(calculateAverageRating()))}
          </View>
          <Text style={styles.totalReviews}>{MOCK_REVIEWS.length} reviews</Text>
        </View>
        
        <View style={styles.ratingBreakdown}>
          {[5, 4, 3, 2, 1].map((stars) => {
            const count = MOCK_REVIEWS.filter(review => review.rating === stars).length;
            const percentage = (count / MOCK_REVIEWS.length) * 100;
            
            return (
              <View key={stars} style={styles.ratingRow}>
                <Text style={styles.ratingLabel}>{stars} stars</Text>
                <View style={styles.progressBar}>
                  <View 
                    style={[
                      styles.progressFill,
                      { width: `${percentage}%` }
                    ]} 
                  />
                </View>
                <Text style={styles.ratingCount}>({count})</Text>
              </View>
            );
          })}
        </View>
      </View>

      <FlatList
        data={MOCK_REVIEWS}
        renderItem={({ item }) => <ReviewCard review={item} />}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.reviewsList}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  placeholder: {
    width: 32,
  },
  ratingSummary: {
    backgroundColor: '#fff',
    padding: 16,
    margin: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  overallRating: {
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  averageRating: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  starsContainer: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  totalReviews: {
    fontSize: 14,
    color: '#6B7280',
  },
  ratingBreakdown: {
    gap: 8,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  ratingLabel: {
    fontSize: 14,
    color: '#6B7280',
    width: 60,
  },
  progressBar: {
    flex: 1,
    height: 8,
    backgroundColor: '#F3F4F6',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FFD700',
    borderRadius: 4,
  },
  ratingCount: {
    fontSize: 12,
    color: '#9CA3AF',
    width: 40,
  },
  reviewsList: {
    paddingBottom: 16,
  },
});