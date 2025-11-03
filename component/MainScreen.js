import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  ScrollView,
  TextInput,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native'; // ✅ NEW import

// Reusable component for the category cards with images
const CategoryCard = ({ imageUri, title, rating, reviews, price, badgeText, onPress }) => (
  <TouchableOpacity style={styles.card} onPress={onPress}> {/* ✅ onPress added */}
    <ImageBackground
      source={{ uri: imageUri }}
      style={styles.cardImage}
      imageStyle={{ borderRadius: 20 }}
    >
      {badgeText && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{badgeText}</Text>
        </View>
      )}
    </ImageBackground>
    <Text style={styles.cardTitle}>{title}</Text>
    <View style={styles.cardDetails}>
      <Text style={styles.star}>★</Text>
      <Text style={styles.ratingText}>{rating}</Text>
      <Text style={styles.reviewsText}>({reviews} ratings)</Text>
      <Text style={styles.priceText}>- Starts at {price}</Text>
    </View>
  </TouchableOpacity>
);

const MainScreen = () => {
  const scrollRef = useRef(null);
  const navigation = useNavigation(); // ✅ get navigation instance

  const scrollToTop = () => {
    scrollRef.current?.scrollTo({ y: 0, animated: true });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor="#F9816B" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        ref={scrollRef}
        contentContainerStyle={{ paddingBottom: 10 }}
      >
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.headerTopRow}>
            <TouchableOpacity onPress={()=>navigation.openDrawer()}>
              <Icon name="menu" size={24} color="#FFF" />
            </TouchableOpacity>
            <TouchableOpacity onPress={()=>navigation.navigate('CartScreen')}>
              <Icon name="shopping-bag" size={24} color="#FFF" />
            </TouchableOpacity>
          </View>
          <Text style={styles.welcomeTitle}>Welcome</Text>
          <Text style={styles.welcomeSubtitle}>
            Homemade meals prepared with love. Richest ingredients.
          </Text>
          <View style={styles.searchContainer}>
            <Ionicons name="search" size={20} color="#9A9A9A" style={styles.searchIcon} />
            <TextInput
              placeholder="Search Menu"
              placeholderTextColor="#9A9A9A"
              style={styles.searchInput}
            />
          </View>
        </View>

        {/* Content Body Section */}
        <View style={styles.body}>
          <CategoryCard
            title="Main Dishes"
            imageUri="https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&q=80&w=2070"
            rating="4.9"
            reviews="355"
            price="₦2500"
            badgeText="FREE DRINK"
            onPress={() => navigation.navigate('MainDishes')} // ✅ navigate to MainDishes.js
          />

          {/* The rest of your cards remain unchanged */}
          <CategoryCard
            title="Best Sellers"
            imageUri="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=2070"
            rating="4.8"
            reviews="103"
            price="₦2000"
            onPress={() => navigation.navigate('BestSellers')}
          />
          <CategoryCard
            title="Discounted Offers"
            imageUri="https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&q=80&w=1547"
            rating="4.6"
            reviews="500"
            price="₦500"
            onPress={()=>navigation.navigate('DiscountedOffers')}
          />
          <CategoryCard
            title="Meal Plans"
            imageUri="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=1287"
            rating="5.0"
            reviews="203"
            price="₦30,000"
            onPress={()=>navigation.navigate('MealPlan')}
          />
        </View>

        {/* Back to Top */}
        <TouchableOpacity style={styles.backToTop} onPress={scrollToTop}>
          <FontAwesome name="long-arrow-up" size={16} color="#3F3D56" />
          <Text style={styles.backToTopText}> back to top</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9F7',
  },
  // Header Styles
  header: {
    backgroundColor: '#F9816B',
    paddingHorizontal: 25,
    paddingTop: 15,
    paddingBottom: 70,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  welcomeTitle: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: '#FFF',
    marginBottom: 30,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 50,
    paddingHorizontal: 15,
    paddingVertical: 5,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#3F3D56',
    paddingVertical: 10,
  },
  // Body Styles
  body: {
    backgroundColor: '#FFF9F7',
    paddingHorizontal: 25,
    marginTop: -40,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingTop: 30,
  },
  // Reusable Card Styles
  card: {
    marginLeft:20,
    marginBottom: 30,
    width: '100%',
    alignSelf: 'center',
  },
  cardImage: {
    width: '100%',
    height: 180,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    padding: 10,
  },
  badge: {
    backgroundColor: '#DF2C2C',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  badgeText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#3F3D56',
    marginTop: 10,
  },
  cardDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  star: {
    fontSize: 14,
    color: '#F9816B',
  },
  ratingText: {
    marginLeft: 4,
    fontSize: 14,
    fontWeight: 'bold',
    color: '#3F3D56',
  },
  reviewsText: {
    fontSize: 14,
    color: '#9A9A9A',
    marginLeft: 5,
  },
  priceText: {
    fontSize: 14,
    color: '#F9816B',
    marginLeft: 5,
  },
  backToTop: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
    marginBottom: 10,
  },
  backToTopText: {
    fontSize: 14,
    color: '#3F3D56',
    fontWeight: '600',
  },
});

export default MainScreen;
