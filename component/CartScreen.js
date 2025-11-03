// import { useNavigation } from '@react-navigation/native';
// import React, { useState } from 'react';
// import {
//   SafeAreaView,
//   View,
//   Text,
//   StyleSheet,
//   TextInput,
//   TouchableOpacity,
//   ScrollView,
// } from 'react-native';
// // --- Static Data for UI Rendering ---
// const initialCartItems = [
//   {
//     id: '1',
//     name: 'Spaghetti Rigatoni',
//     price: 2000,
//     quantity: 1,
//   },
//   {
//     id: '2',
//     name: 'Peppered Stew',
//     price: 1140,
//     quantity: 5,
//   },
// ];

// // --- Reusable Cart Item Component ---
// const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
//   return (
//     <View style={styles.itemContainer}>
//       <View style={styles.itemNameContainer}>
//         <Text style={styles.itemName}>{item.name}</Text>
//         <View style={styles.quantityControl}>
//           <TouchableOpacity
//             style={styles.quantityButton}
//             onPress={() => onUpdateQuantity(item.id, 'decrement')}>
//             <Text style={styles.quantityButtonText}>-</Text>
//           </TouchableOpacity>

//           <Text style={styles.quantityText}>{item.quantity}</Text>

//           <TouchableOpacity
//             style={styles.quantityButton}
//             onPress={() => onUpdateQuantity(item.id, 'increment')}>
//             <Text style={styles.quantityButtonText}>+</Text>
//           </TouchableOpacity>
//         </View>
//       </View>

//       <View style={styles.itemPriceContainer}>
//         <Text style={styles.itemPrice}>₦{item.price * item.quantity}</Text>
//         <TouchableOpacity
//           style={styles.removeItem}
//           onPress={() => onRemove(item.id)}>
//           <Text style={styles.removeItemText}>×</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// };

// export default function CartScreen() {
//   const navigation = useNavigation();
//   const [cartItems, setCartItems] = useState(initialCartItems);
//   const [voucherCode, setVoucherCode] = useState('');

//   const handleUpdateQuantity = (itemId, type) => {
//     // Quantity update logic
//     setCartItems(prev =>
//       prev.map(item =>
//         item.id === itemId
//           ? {
//               ...item,
//               quantity:
//                 type === 'increment'
//                   ? item.quantity + 1
//                   : Math.max(1, item.quantity - 1),
//             }
//           : item,
//       ),
//     );
//   };

//   const handleRemoveItem = itemId => {
//     setCartItems(prev => prev.filter(item => item.id !== itemId));
//   };

//   // --- Calculation Logic ---
//   const purchaseTotal = cartItems.reduce(
//     (total, item) => total + item.price * item.quantity,
//     0,
//   );
//   const vat = purchaseTotal * 0.05;
//   const subTotal = purchaseTotal + vat;

//   return (
//     <SafeAreaView style={styles.safeArea}>
//       <View style={styles.container}>
//         {/* --- Header --- */}
//         <View style={styles.header}>
//           <TouchableOpacity style={styles.closeButton} onPress={()=>navigation.goBack()}>
//             <Text style={styles.closeButtonText}>×</Text>
//           </TouchableOpacity>
//         </View>

//         <ScrollView contentContainerStyle={styles.scrollView}>
//           <Text style={styles.title}>Your Shopping Cart</Text>
//           <View style={styles.titleDivider} />

//           {/* --- Cart Items Card --- */}
//           <View style={styles.cartCard}>
//             {cartItems.map(item => (
//               <CartItem
//                 key={item.id}
//                 item={item}
//                 onUpdateQuantity={handleUpdateQuantity}
//                 onRemove={handleRemoveItem}
//               />
//             ))}

//             <View style={styles.summaryDivider} />

//             {/* --- Summary Section --- */}
//             <View style={styles.summaryRow}>
//               <Text style={styles.summaryLabel}>Purchase Total</Text>
//               <Text style={styles.summaryValue}>₦{purchaseTotal}</Text>
//             </View>

//             <View style={styles.summaryRow}>
//               <Text style={[styles.summaryLabel, styles.voucherLabel]}>
//                 Voucher Code?
//               </Text>
//               <TextInput
//                 style={styles.voucherInput}
//                 placeholder="Enter Here"
//                 placeholderTextColor="#999"
//                 value={voucherCode}
//                 onChangeText={setVoucherCode}
//               />
//             </View>

//             <View style={styles.summaryRow}>
//               <Text style={styles.summaryLabel}>Vat 5%</Text>
//               <Text style={styles.summaryValue}>₦{vat.toFixed(0)}</Text>
//             </View>

//             {/* --- Sub Total --- */}
//             <View style={styles.subTotalContainer}>
//               <Text style={styles.subTotalLabel}>Sub Total</Text>
//               <Text style={styles.subTotalValue}>
//                 ₦{subTotal.toFixed(0)}
//               </Text>
//             </View>
//           </View>

//           {/* --- Footer Actions --- */}
//           <TouchableOpacity style={styles.continueShopping} onPress={()=>navigation.navigate('MainScreen')}>
//             <Text style={styles.continueShoppingText}>← Continue Shopping</Text>
//           </TouchableOpacity>

//           <TouchableOpacity style={styles.checkoutButton} onPress={()=>navigation.navigate("CheckoutScreen")}>
//             <Text style={styles.checkoutButtonText}>Checkout</Text>
//           </TouchableOpacity>
//         </ScrollView>
//       </View>
//     </SafeAreaView>
//   );
// }

// // --- Styles ---
// const styles = StyleSheet.create({
//   safeArea: {
//     flex: 1,
//     backgroundColor: '#FEFDFC',
//   },
//   container: {
//     flex: 1,
//     paddingHorizontal: 20,
//   },
//   scrollView: {
//     paddingBottom: 40,
//   },
//   header: {
//     paddingTop: 10,
//     alignItems: 'flex-start',
//   },
//   closeButton: {
//     padding: 4,
//   },
//   closeButtonText: {
//     fontSize: 32,
//     fontWeight: 'bold',
//     color: '#000',
//   },
//   title: {
//     fontSize: 28,
//     fontWeight: 'bold',
//     color: '#333',
//     marginTop: 20,
//     marginLeft: 5,
//     marginBottom: 20,
//   },
//   titleDivider: {
//     height: 1.5,
//     backgroundColor: '#E0E0E0',
//     marginTop: 8,
//     marginBottom: 25,
//     marginHorizontal: 5,
//   },
//   cartCard: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 16,
//     padding: 20,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.05,
//     shadowRadius: 10,
//     elevation: 2,
//   },
//   itemContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 25,
//   },
//   itemNameContainer: {
//     flex: 1,
//   },
//   itemName: {
//     fontSize: 16,
//     color: '#444',
//     marginBottom: 10,
//   },
//   quantityControl: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   quantityButton: {
//     paddingHorizontal: 10,
//   },
//   quantityButtonText: {
//     fontSize: 20,
//     color: '#888',
//   },
//   quantityText: {
//     fontSize: 16,
//     color: '#fff',
//     backgroundColor: '#DEDEDE',
//     paddingVertical: 4,
//     paddingHorizontal: 12,
//     borderRadius: 6,
//     fontWeight: 'bold',
//     marginHorizontal: 5,
//   },
//   itemPriceContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   itemPrice: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#333',
//   },
//   removeItem: {
//     marginLeft: 15,
//   },
//   removeItemText: {
//     fontSize: 22,
//     color: '#FF7A59',
//     fontWeight: 'bold',
//   },
//   summaryDivider: {
//     height: 1,
//     backgroundColor: '#F0F0F0',
//     marginVertical: 15,
//   },
//   summaryRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 15,
//   },
//   summaryLabel: {
//     fontSize: 15,
//     color: '#555',
//   },
//   voucherLabel: {
//     color: '#FF7A59',
//     fontWeight: '600',
//   },
//   summaryValue: {
//     fontSize: 15,
//     color: '#333',
//     fontWeight: '600',
//   },
//   voucherInput: {
//     borderWidth: 1,
//     borderColor: '#E0E0E0',
//     borderRadius: 8,
//     paddingVertical: 8,
//     paddingHorizontal: 12,
//     width: 120,
//     textAlign: 'center',
//   },
//   subTotalContainer: {
//     backgroundColor: '#FF7A59',
//     borderRadius: 10,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     padding: 15,
//     marginTop: 10,
//     marginHorizontal: -5,
//   },
//   subTotalLabel: {
//     fontSize: 16,
//     color: '#fff',
//     fontWeight: 'bold',
//   },
//   subTotalValue: {
//     fontSize: 16,
//     color: '#fff',
//     fontWeight: 'bold',
//   },
//   continueShopping: {
//     marginTop: 25,
//     marginLeft: 5,
//   },
//   continueShoppingText: {
//     fontSize: 15,
//     color: '#FF7A59',
//     fontWeight: '600',
//   },
//   checkoutButton: {
//     backgroundColor: '#FF7A59',
//     borderRadius: 30,
//     paddingVertical: 18,
//     alignItems: 'center',
//     marginTop: 30,
//     marginBottom: 40,
//     shadowColor: '#FF7A59',
//     shadowOffset: { width: 0, height: 8 },
//     shadowOpacity: 0.3,
//     shadowRadius: 10,
//     elevation: 5,
//   },
//   checkoutButtonText: {
//     color: '#fff',
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
// });



import { useNavigation } from '@react-navigation/native';
import React, { useContext } from 'react';
import { SafeAreaView, View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { CartContext } from '../component/CartContext'; // <-- import
import Ionicons from "react-native-vector-icons/Ionicons";

const CartItem = ({ item, updateQuantity, removeFromCart }) => {
  return (
    <View style={styles.itemContainer}>
      <View style={styles.itemNameContainer}>
        <Text style={styles.itemName}>{item.name}</Text>
        <View style={styles.quantityControl}>
          <TouchableOpacity style={styles.quantityButton} onPress={() => updateQuantity(item.id, item.quantity - 1)}>
            <Text style={styles.quantityButtonText}>-</Text>
          </TouchableOpacity>

          <Text style={styles.quantityText}>{item.quantity}</Text>

          <TouchableOpacity style={styles.quantityButton} onPress={() => updateQuantity(item.id, item.quantity + 1)}>
            <Text style={styles.quantityButtonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.itemPriceContainer}>
        <Text style={styles.itemPrice}>₦{item.price * item.quantity}</Text>
        <TouchableOpacity style={styles.removeItem} onPress={() => removeFromCart(item.id)}>
          <Text style={styles.removeItemText}>×</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default function CartScreen() {
  const navigation = useNavigation();
  const { cartItems, updateQuantity, removeFromCart } = useContext(CartContext);

  const purchaseTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  const vat = purchaseTotal * 0.05;
  const subTotal = purchaseTotal + vat;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.closeButton} onPress={() => navigation.goBack()}>
            <Text style={styles.closeButtonText}>×</Text>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scrollView}>
          <Text style={styles.title}>Your Shopping Cart</Text>
          <View style={styles.titleDivider} />

          <View style={styles.cartCard}>
            {cartItems.map(item => (
              <CartItem
                key={item.id}
                item={item}
                updateQuantity={updateQuantity}
                removeFromCart={removeFromCart}
              />
            ))}

            <View style={styles.summaryDivider} />
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Purchase Total</Text>
              <Text style={styles.summaryValue}>₦{purchaseTotal}</Text>
            </View>

            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, styles.voucherLabel]}>Vat 5%</Text>
              <Text style={styles.summaryValue}>₦{vat.toFixed(0)}</Text>
            </View>

            <View style={styles.subTotalContainer}>
              <Text style={styles.subTotalLabel}>Sub Total</Text>
              <Text style={styles.subTotalValue}>₦{subTotal.toFixed(0)}</Text>
            </View>
          </View>
          {/* --- Footer Actions --- */}
          <TouchableOpacity style={styles.continueShopping} onPress={() => navigation.navigate('MainScreen')}>
            <Text style={styles.continueShoppingText}>← Continue Shopping</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.checkoutButton} onPress={() => navigation.navigate("CheckoutScreen")}>
            <Text style={styles.checkoutButtonText}>Checkout</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

// --- styles same as before

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FEFDFC',
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  scrollView: {
    paddingBottom: 40,
  },
  header: {
    paddingTop: 10,
    alignItems: 'flex-start',
  },
  closeButton: {
    padding: 4,
  },
  closeButtonText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 20,
    marginLeft: 5,
    marginBottom: 20,
  },
  titleDivider: {
    height: 1.5,
    backgroundColor: '#E0E0E0',
    marginTop: 8,
    marginBottom: 25,
    marginHorizontal: 5,
  },
  cartCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  itemNameContainer: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    color: '#444',
    marginBottom: 10,
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantityButton: {
    paddingHorizontal: 10,
  },
  quantityButtonText: {
    fontSize: 20,
    color: '#888',
  },
  quantityText: {
    fontSize: 16,
    color: '#fff',
    backgroundColor: '#c1bcbcff',
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 6,
    fontWeight: 'bold',
    marginHorizontal: 5,
  },
  itemPriceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  removeItem: {
    marginLeft: 15,
  },
  removeItemText: {
    fontSize: 22,
    color: '#FF7A59',
    fontWeight: 'bold',
  },
  summaryDivider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginVertical: 15,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  summaryLabel: {
    fontSize: 15,
    color: '#555',
  },
  voucherLabel: {
    color: '#FF7A59',
    fontWeight: '600',
  },
  summaryValue: {
    fontSize: 15,
    color: '#333',
    fontWeight: '600',
  },
  voucherInput: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    width: 120,
    textAlign: 'center',
  },
  subTotalContainer: {
    backgroundColor: '#FF7A59',
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    marginTop: 10,
    marginHorizontal: -5,
  },
  subTotalLabel: {
    fontSize: 16,
    color: '#fff',
    fontWeight: 'bold',
  },
  subTotalValue: {
    fontSize: 16,
    color: '#fff',
    fontWeight: 'bold',
  },
  continueShopping: {
    marginTop: 25,
    marginLeft: 5,
  },
  continueShoppingText: {
    fontSize: 15,
    color: '#FF7A59',
    fontWeight: '600',
  },
  checkoutButton: {
    backgroundColor: '#FF7A59',
    borderRadius: 30,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 40,
    shadowColor: '#FF7A59',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  checkoutButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});