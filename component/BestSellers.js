// EVERYTHING CORRECT AND MAIN CODE

// import React from 'react';
// import {
//   View,
//   Text,
//   Image,
//   TouchableOpacity,
//   TextInput,
//   StyleSheet,
//   ScrollView,
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import Ionicons from 'react-native-vector-icons/Ionicons';
// import BottomNav from './BottomNav';
// import Header from './Header'
// // Simple emoji icon fallback
// const Icon = ({ name, size, color }) => {
//   const iconMap = {
//     'menu': '☰',
//     'search': '🔍',
//   };
//   return <Text style={{ fontSize: size, color }}>{iconMap[name] || '?'}</Text>;
// };

// // Local assets
// const foodItems = [
//   { id: '1', name: 'Beef Burger', image: require('./assets/beef_burger.jpg') },
//   { id: '2', name: 'Shawarma', image: require('./assets/shawarma.jpg') },
//   { id: '3', name: 'Pizza', image: require('./assets/pizza.jpg') },
//   { id: '4', name: 'Cheesy Bread', image: require('./assets/Cheesy_bread.jpg') },
//   { id: '5', name: 'Amala', image: require('./assets/amala.png') },
//   { id: '6', name: 'Jollof Spaghetti', image: require('./assets/jollof_spaghetti.jpg') },
// ];

// const FoodItemCard = ({ item, onPress }) => (
//   <View style={styles.cardContainer}>
//     <Image source={item.image} style={styles.cardImage} />
//     <Text style={styles.cardTitle}>{item.name}</Text>
//     <TouchableOpacity style={styles.buyButton} onPress={onPress}>
//       <Text style={styles.buyButtonText}>Buy Now</Text>
//     </TouchableOpacity>
//   </View>
// );

// const BestSellers = ({ navigation }) => {
//   const goBack = () => {
//     console.log('Go back pressed');
//     // if (navigation?.goBack) navigation.goBack();
//   };

//   return (
//     <SafeAreaView style={styles.safeArea}>
//       <View style={styles.container}>
//         {/* Header */}
//         <Header 
//         title='Best Seller'
//         subtitle={`Everyone’s favourite dishes and \ntakeouts.`}
//         />

//         {/* Content */}
//         <ScrollView
//           contentContainerStyle={styles.scrollContent}
//           showsVerticalScrollIndicator={false}
//         >
//           <View style={styles.gridContainer}>
//             {foodItems.map((item) => (
//               <FoodItemCard key={item.id} item={item}
//                 onPress={() => {
//                   if (item.id === '1' || item.name === "Beef Burger") {
//                     navigation.navigate('BeefBurger', { item })
//                   } else if (item.id === '2' || item.name === 'Shawarma') {
//                     navigation.navigate('Shawarma')
//                   } else if (item.id === '3' || item.name === 'Pizza') {
//                     navigation.navigate('Pizza')
//                   } else if (item.id === '4' || item.name === "Cheesy Bread") {
//                     navigation.navigate('CheesyBread')
//                   } else if (item.id === '5' || item.name === "Amala") {
//                     navigation.navigate('Amala')
//                   } else if (item.id === '6' || item.name === "JollofSpaghetti") {
//                     navigation.navigate('JollofSpaghetti')
//                   }
//                 }}
//               />
//             ))}
//           </View>
//         </ScrollView>

//         {/* Bottom Navigation */}
//         <BottomNav />
//       </View>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   safeArea: {
//     flex: 1,
//     backgroundColor: '#F97B63',
//   },
//   container: {
//     flex: 1,
//     backgroundColor: '#FFF5F2',
//   },
//   scrollContent: {
//     paddingTop: 10,
//     paddingBottom: 100,
//   },
//   gridContainer: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-around',
//   },
//   cardContainer: {
//     width: '45%',
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   cardImage: {
//     width: 120,
//     height: 120,
//     borderRadius: 20,
//     marginBottom: 15,
//     resizeMode: 'cover',
//   },
//   cardTitle: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#333',
//     marginBottom: 10,
//     textAlign: 'center',
//   },
//   buyButton: {
//     backgroundColor: '#F97B63',
//     paddingVertical: 10,
//     paddingHorizontal: 30,
//     borderRadius: 20,
//   },
//   buyButtonText: {
//     color: '#FFF',
//     fontSize: 14,
//     fontWeight: 'bold',
//   },
// });

// export default BestSellers;













//Fetch images from API 


// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   Image,
//   TouchableOpacity,
//   StyleSheet,
//   ScrollView,
//   ActivityIndicator,
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import BottomNav from './BottomNav';
// import Header from './Header';

// const API_URL = "https://fooddelievery-backend.onrender.com/api/images/BestSeller";

// const FoodItemCard = ({ item, onPress }) => (
//   <View style={styles.cardContainer}>
//     <Image source={{ uri: item.url }} style={styles.cardImage} />

//     <Text style={styles.cardTitle}>{item.title}</Text>

//     <TouchableOpacity style={styles.buyButton} onPress={onPress}>
//       <Text style={styles.buyButtonText}>Buy Now</Text>
//     </TouchableOpacity>
//   </View>
// );

// const BestSellers = ({ navigation }) => {
//   const [foodItems, setFoodItems] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Fetch BestSeller images from backend
//   useEffect(() => {
//     const fetchImages = async () => {
//       try {
//         let response = await fetch(API_URL);
//         let data = await response.json();
//         setFoodItems(data);
//       } catch (error) {
//         console.log("API Fetch Error:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchImages();
//   }, []);

//   const handleNavigation = (item) => {
//     const title = item.title.toLowerCase();

//     if (title.includes("beef burger")) {
//       navigation.navigate("BeefBurger", { item });
//     } else if (title.includes("shawarma")) {
//       navigation.navigate("Shawarma", { item });
//     } else if (title.includes("pizza")) {
//       navigation.navigate("Pizza", { item });
//     } else if (title.includes("cheesy bread")) {
//       navigation.navigate("CheesyBread", { item });
//     } else if (title.includes("amala")) {
//       navigation.navigate("Amala", { item });
//     } else if (title.includes("jollof spaghetti")) {
//       navigation.navigate("JollofSpaghetti", { item });
//     }
//   };

//   return (
//     <SafeAreaView style={styles.safeArea}>
//       <View style={styles.container}>

//         <Header
//           title="Best Seller"
//           subtitle={`Everyone’s favourite dishes and \ntakeouts.`}
//         />

//         {loading ? (
//           <ActivityIndicator size="large" color="#F97B63" style={{ marginTop: 50 }} />
//         ) : (
//           <ScrollView contentContainerStyle={styles.scrollContent}>
//             <View style={styles.gridContainer}>
//               {foodItems.map((item) => (
//                 <FoodItemCard
//                   key={item._id}
//                   item={item}
//                   onPress={() => handleNavigation(item)}
//                 />
//               ))}
//             </View>
//           </ScrollView>
//         )}

//         <BottomNav />
//       </View>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   safeArea: {
//     flex: 1,
//     backgroundColor: '#F97B63',
//   },
//   container: {
//     flex: 1,
//     backgroundColor: '#FFF5F2',
//   },
//   scrollContent: {
//     paddingTop: 10,
//     paddingBottom: 100,
//   },
//   gridContainer: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-around',
//   },
//   cardContainer: {
//     width: '45%',
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   cardImage: {
//     width: 120,
//     height: 120,
//     borderRadius: 20,
//     marginBottom: 15,
//     resizeMode: 'cover',
//   },
//   cardTitle: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#333',
//     marginBottom: 10,
//     textAlign: 'center',
//   },
//   buyButton: {
//     backgroundColor: '#F97B63',
//     paddingVertical: 10,
//     paddingHorizontal: 30,
//     borderRadius: 20,
//   },
//   buyButtonText: {
//     color: '#FFF',
//     fontSize: 14,
//     fontWeight: 'bold',
//   },
// });

// export default BestSellers;









// for use new api which is contain all the data and then navigate data from this screen to another

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BottomNav from './BottomNav';
import Header from './Header';

const API_URL = "https://fooddelievery-backend.onrender.com/api/products/BestSeller";

const FoodItemCard = ({ item, onPress }) => (
  <View style={styles.cardContainer}>
    <Image source={{ uri: item.mainImage }} style={styles.cardImage} />

    <Text style={styles.cardTitle}>{item.title}</Text>

    <TouchableOpacity style={styles.buyButton} onPress={onPress}>
      <Text style={styles.buyButtonText}>Buy Now</Text>
    </TouchableOpacity>
  </View>
);

const BestSellers = ({ navigation }) => {
  const [foodItems, setFoodItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch BestSeller products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        let response = await fetch(API_URL);
        let data = await response.json();
        setFoodItems(data.products);
      } catch (error) {
        console.log("API Fetch Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleNavigation = (item) => {
    navigation.navigate("SingleProduct", { product: item });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>

        <Header
          title="Best Seller"
          subtitle={`Everyone’s favourite dishes and \ntakeouts.`}
        />

        {loading ? (
          <ActivityIndicator size="large" color="#F97B63" style={{ marginTop: 50 }} />
        ) : (
          <ScrollView contentContainerStyle={styles.scrollContent}>
            <View style={styles.gridContainer}>
              {foodItems?.map((item) => (
                <FoodItemCard
                  key={item._id}
                  item={item}
                  onPress={() => handleNavigation(item)}
                />
              ))}
            </View>
          </ScrollView>
        )}

        <BottomNav />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F97B63',
  },
  container: {
    flex: 1,
    backgroundColor: '#FFF5F2',
  },
  scrollContent: {
    paddingTop: 10,
    paddingBottom: 100,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
  },
  cardContainer: {
    width: '45%',
    alignItems: 'center',
    marginBottom: 20,
  },
  cardImage: {
    width: 120,
    height: 120,
    borderRadius: 20,
    marginBottom: 15,
    resizeMode: 'cover',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  buyButton: {
    backgroundColor: '#F97B63',
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 20,
  },
  buyButtonText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default BestSellers;
