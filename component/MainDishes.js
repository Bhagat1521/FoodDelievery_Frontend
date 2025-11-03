import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BottomNav from './BottomNav';
import Header from './Header'



// Local assets
const foodItems = [
  { id: '1', name: 'Fried Rice', image: require('../component/assets/Fried/fried_rice.jpg') },
  { id: '2', name: 'Jollof Rice', image: require('./assets/jollof_rice.jpg') },
  { id: '3', name: 'White Rice', image: require('./assets/white_rice.png') },
  { id: '4', name: 'Pasta Rigatoni', image: require('./assets/pasta_rigatoni.jpg') },
  { id: '5', name: 'Amala', image: require('./assets/amala.png') },
  { id: '6', name: 'Butterfly Pasta', image: require('./assets/butterfly_pasta.jpg') },
];

// [CHANGED] accept onPress so parent can control navigation
const FoodItemCard = ({ item, onPress }) => (
  <View style={styles.cardContainer}>
    <Image source={item.image} style={styles.cardImage} />
    <Text style={styles.cardTitle}>{item.name}</Text>
    <TouchableOpacity style={styles.buyButton} onPress={onPress}>
      <Text style={styles.buyButtonText}>Buy Now</Text>
    </TouchableOpacity>
  </View>
);

const MainDishes = ({ navigation }) => {
 

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <Header
        title='Main Dishes'
        subtitle={`Find the best selling dishes.All\n meals are prepared fresh.`}
        />

        {/* Content */}
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.gridContainer}>
            {foodItems.map((item) => (
              <FoodItemCard
                key={item.id}
                item={item}
                // [ADDED] navigate to FriedRice screen ONLY for the Fried Rice item
                onPress={() => {
                  if (item.id === '1' || item.name === 'Fried Rice') {
                    navigation.navigate('FriedRice', { item }); // pass item if you need it
                  } else if (item.id === '2' || item.name === 'Jollof Rice') {
                    navigation.navigate('JollofRice', { item });
                  } else if (item.id === '3' || item.name === 'White Rice') {
                    navigation.navigate('WhiteRice', { item })
                  }
                  else if (item.id === '4' || item.name === 'Pasta Rigatoni') {
                    navigation.navigate('PastaRigatoni', { item })
                  } else if (item.id === '5' || item.name === 'Amala') {
                    navigation.navigate('Amala', { item })
                  } else if (item.id === '6' || item.name === 'Butterfly Pasta') {
                    navigation.navigate('ButterFlyPasta', { item })
                  }
                }}
              />
            ))}
          </View>
        </ScrollView>

        {/* Bottom Navigation */}
        <BottomNav />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F97B63' },
  container: { flex: 1, backgroundColor: '#FFF5F2' },
  scrollContent: { paddingTop: 10, paddingBottom: 100 },
  gridContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-around' },
  cardContainer: { width: '45%', alignItems: 'center', marginBottom: 20 },
  cardImage: { width: 120, height: 120, borderRadius: 20, marginBottom: 15, resizeMode: 'cover' },
  cardTitle: { fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 10, textAlign: 'center' },
  buyButton: { backgroundColor: '#F97B63', paddingVertical: 10, paddingHorizontal: 30, borderRadius: 20 },
  buyButtonText: { color: '#FFF', fontSize: 14, fontWeight: 'bold' },
  
});

export default MainDishes;
