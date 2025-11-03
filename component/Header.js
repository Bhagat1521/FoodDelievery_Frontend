// // Header.js
// import React from 'react';
// import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
// import Ionicons from 'react-native-vector-icons/Ionicons';
// import { useNavigation } from '@react-navigation/native';
// const Icon = ({ name, size, color }) => {
//   const iconMap = {
//     menu: '☰',
//     search: '🔍',
//   };
//   return <Text style={{ fontSize: size, color }}>{iconMap[name] || '?'}</Text>;
// };

// // [CHANGED] add props for title & subtitle
// const Header = ({ title = 'Main Dishes', subtitle = '' }) => {
//   const navigation =useNavigation()
//   const goBack = () => {
//     console.log('Go back pressed');
//   };

//   return (
//     <View style={styles.header}>
//       <View style={styles.headerTopRow}>
//         <TouchableOpacity onPress={navigation.openDrawer()} style={styles.iconButton}>
//           <Icon name="menu" size={26} color="#FFF" />
//         </TouchableOpacity>
//         <TouchableOpacity style={[styles.iconButton, styles.cartBtn]} onPress={()=> navigation.navigate('CartScreen')}>
//           <Ionicons name="cart-outline" size={22} color="#FF6E5A" />
//         </TouchableOpacity>
//       </View>

//       {/* [CHANGED] use dynamic props */}
//       <Text style={styles.headerTitle}>{title}</Text>
//       {subtitle ? <Text style={styles.headerSubtitle}>{subtitle}</Text> : null}

//       <View style={styles.searchContainer}>
//         <Icon name="search" size={20} color="#999" />
//         <TextInput
//           placeholder="Search Menu"
//           placeholderTextColor="#999"
//           style={styles.searchInput}
//         />
//       </View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   header: {
//     backgroundColor: '#F97B63',
//     paddingHorizontal: 20,
//     paddingTop: 10,
//     paddingBottom: 20,
//     borderBottomLeftRadius: 30,
//     borderBottomRightRadius: 30,
//   },
//   headerTopRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 15,
//   },
//   headerTitle: {
//     fontSize: 28,
//     fontWeight: 'bold',
//     color: '#FFF',
//     textAlign: 'center',
//     marginBottom: 5,
//   },
//   headerSubtitle: {
//     fontSize: 16,
//     color: '#FFF',
//     textAlign: 'center',
//     marginBottom: 20,
//   },
//   searchContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#FFF',
//     borderRadius: 50,
//     paddingHorizontal: 15,
//     height: 50,
//     gap: 10,
//   },
//   searchInput: {
//     flex: 1,
//     fontSize: 16,
//     color: '#333',
//   },
//   cartBtn: {
//     backgroundColor: '#fff',
//     borderRadius: 20,
//     padding: 8,
//     elevation: 3,
//   },
// });

// export default Header;





import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather'; // Using Feather for consistency
import { useNavigation } from '@react-navigation/native';

// The Header component now accepts props to control its appearance and behavior.
const Header = ({ title, subtitle, showBackButton = false, showSearch = true }) => {
  const navigation = useNavigation();

  return (
    <View style={styles.header}>
      <View style={styles.headerTopRow}>
        {/*
          ✅ This is the main fix.
          It checks if it should show a back button.
          If not, it shows the menu button and correctly calls navigation.openDrawer().
        */}
        {showBackButton ? (
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconButton}>
            <Feather name="arrow-left" size={26} color="#FFF" />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={() => navigation.openDrawer()} style={styles.iconButton}>
            <Feather name="menu" size={26} color="#FFF" />
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={[styles.iconButton, styles.cartBtn]}
          onPress={() => navigation.navigate('CartScreen')}
        >
          <Ionicons name="cart-outline" size={22} color="#FF6E5A" />
        </TouchableOpacity>
      </View>

      {/* Dynamic title and subtitle */}
      <Text style={styles.headerTitle}>{title}</Text>
      {subtitle ? <Text style={styles.headerSubtitle}>{subtitle}</Text> : null}

      {/* Search bar can now be hidden via props */}
      {showSearch && (
        <View style={styles.searchContainer}>
          <Feather name="search" size={20} color="#999" style={{ marginLeft: 5 }} />
          <TextInput
            placeholder="Search Menu"
            placeholderTextColor="#999"
            style={styles.searchInput}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#F97B63',
    paddingHorizontal: 20,
    paddingTop: 15, // Adjusted for safe area
    paddingBottom: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  iconButton: {
    padding: 5, // Makes the touch area larger
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFF',
    textAlign: 'center',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#FFF',
    textAlign: 'center',
    marginBottom: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 50,
    paddingHorizontal: 15,
    height: 50,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    marginLeft: 10,
  },
  cartBtn: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 8,
    elevation: 3,
  },
});

export default Header;
