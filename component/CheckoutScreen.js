// import React, { useState } from 'react';
// import {
//   SafeAreaView,
//   View,
//   Text,
//   StyleSheet,
//   ScrollView,
//   TouchableOpacity,
//   TextInput,
// } from 'react-native';
// import { useNavigation } from '@react-navigation/native';

// // --- Static Data for UI Rendering ---
// const orderItems = [
//   { id: '1', name: 'Pasta Fritata', quantity: 2, price: 2537.5 },
//   { id: '2', name: 'Beef', quantity: 4, price: 1133 },
// ];

// export default function CheckoutScreen() {
//   const navigation = useNavigation();
//   const [useSavedAddress, setUseSavedAddress] = useState(false);

//   // --- Form State ---
//   const [shippingDetails, setShippingDetails] = useState({
//     houseNo: '',
//     streetName: '',
//     city: '',
//     phone: '',
//     notes: '',
//   });

//   const handleInputChange = (field, value) => {
//     setShippingDetails(prevState => ({ ...prevState, [field]: value }));
//   };

//   const total = orderItems.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0,
//   );

//   return (
//     <SafeAreaView style={styles.safeArea}>
//       <View style={styles.container}>
//         {/* --- Header --- */}
//         <View style={styles.header}>
//           <TouchableOpacity
//             style={styles.closeButton}
//             onPress={() => navigation.goBack()}>
//             <Text style={styles.closeButtonText}>×</Text>
//           </TouchableOpacity>
//         </View>

//         <ScrollView contentContainerStyle={styles.scrollView}>
//           <Text style={styles.title}>Checkout Page</Text>
//           <View style={styles.titleDivider} />

//           <Text style={styles.subHeader}>Your Order Details</Text>

//           {/* --- Order Details Card --- */}
//           <View style={styles.card}>
//             {/* Table Header */}
//             <View style={styles.tableRow}>
//               <Text style={[styles.tableHeader, { flex: 2 }]}>
//                 Product Name
//               </Text>
//               <Text
//                 style={[
//                   styles.tableHeader,
//                   { flex: 1, textAlign: 'right' },
//                 ]}>
//                 Total
//               </Text>
//             </View>
//             <View style={styles.tableDivider} />

//             {/* Order Items */}
//             {orderItems.map(item => (
//               <View key={item.id} style={styles.tableRow}>
//                 <Text style={styles.productName}>
//                   {item.name}{' '}
//                   <Text style={styles.productQuantity}>x{item.quantity}</Text>
//                 </Text>
//                 <Text style={styles.productPrice}>
//                   ₦{item.price * item.quantity}
//                   <Text style={styles.taxText}> inc. Tax</Text>
//                 </Text>
//               </View>
//             ))}

//             {/* Total Row */}
//             <View style={styles.totalRow}>
//               <Text style={styles.totalLabel}>Total</Text>
//               <Text style={styles.totalValue}>
//                 ₦{total.toFixed(0)}
//                 <Text style={styles.taxText}> inc. Tax</Text>
//               </Text>
//             </View>
//           </View>

//           {/* Use Saved Address */}
//           <TouchableOpacity
//             style={styles.checkboxContainer}
//             onPress={() => setUseSavedAddress(!useSavedAddress)}>
//             <View
//               style={[
//                 styles.checkbox,
//                 useSavedAddress && styles.checkboxChecked,
//               ]}
//             />
//             <Text style={styles.checkboxLabel}>Use Saved Address</Text>
//           </TouchableOpacity>

//           {/* --- Shipping Details --- */}
//           <Text style={styles.subHeader}>Shipping Details</Text>
//           <View style={styles.shippingForm}>
//             <View style={styles.inputRow}>
//               <TextInput
//                 style={styles.input}
//                 placeholder="House No."
//                 placeholderTextColor={'#C4C4C4'}
//                 value={shippingDetails.houseNo}
//                 onChangeText={v => handleInputChange('houseNo', v)}
//               />
//               <TextInput
//                 style={styles.input}
//                 placeholder="Street Name"
//                 placeholderTextColor={'#C4C4C4'}
//                 value={shippingDetails.streetName}
//                 onChangeText={v => handleInputChange('streetName', v)}
//               />
//             </View>
//             <View style={styles.inputRow}>
//               <TextInput
//                 style={styles.input}
//                 placeholder="City"
//                 placeholderTextColor={'#C4C4C4'}
//                 value={shippingDetails.city}
//                 onChangeText={v => handleInputChange('city', v)}
//               />
//               <TextInput
//                 style={styles.input}
//                 placeholder="Phone"
//                 placeholderTextColor={'#C4C4C4'}
//                 keyboardType="phone-pad"
//                 value={shippingDetails.phone}
//                 onChangeText={v => handleInputChange('phone', v)}
//               />
//             </View>
//             <TextInput
//               style={styles.notesInput}
//               placeholder="Special Notes for delivery."
//               placeholderTextColor={'#C4C4C4'}
//               value={shippingDetails.notes}
//               multiline
//               onChangeText={v => handleInputChange('notes', v)}
//             />
//           </View>

//           {/* Pay Now Button */}
//           <TouchableOpacity style={styles.payButton} onPress={()=>navigation.navigate('PaymentScreen')}>
//             <Text style={styles.payButtonText}>Pay Now</Text>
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
//     marginHorizontal: 5,
//     marginBottom: 25,
//   },
//   subHeader: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#555',
//     marginLeft: 5,
//     marginBottom: 15,
//   },
//   card: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 12,
//     borderWidth: 1,
//     borderColor: '#EAEAEA',
//     padding: 15,
//     marginBottom: 20,
//   },
//   tableRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     paddingVertical: 12,
//   },
//   tableHeader: {
//     fontSize: 14,
//     fontWeight: 'bold',
//     color: '#333',
//   },
//   tableDivider: {
//     height: 1,
//     backgroundColor: '#F0F0F0',
//     marginBottom: 5,
//   },
//   productName: {
//     fontSize: 15,
//     color: '#444',
//     flex: 2,
//   },
//   productQuantity: {
//     color: '#999',
//   },
//   productPrice: {
//     fontSize: 15,
//     fontWeight: '600',
//     color: '#333',
//     flex: 1,
//     textAlign: 'right',
//   },
//   taxText: {
//     fontSize: 10,
//     fontWeight: 'normal',
//     color: '#888',
//   },
//   totalRow: {
//     backgroundColor: '#FF7A59',
//     borderRadius: 8,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     padding: 15,
//     marginTop: 10,
//     marginHorizontal: -15,
//   },
//   totalLabel: {
//     fontSize: 16,
//     color: '#fff',
//     fontWeight: 'bold',
//   },
//   totalValue: {
//     fontSize: 16,
//     color: '#fff',
//     fontWeight: 'bold',
//   },
//   checkboxContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginTop: 20,
//     marginBottom: 25,
//   },
//   checkbox: {
//     width: 18,
//     height: 18,
//     borderWidth: 1.5,
//     borderColor: '#888',
//     borderRadius: 3,
//     marginRight: 10,
//   },
//   checkboxChecked: {
//     backgroundColor: '#FF7A59',
//     borderColor: '#FF7A59',
//   },
//   checkboxLabel: {
//     fontSize: 15,
//     color: '#555',
//   },
//   shippingForm: {
//     marginBottom: 30,
//   },
//   inputRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 15,
//     gap: 10,
//   },
//   input: {
//     flex: 1,
//     borderWidth: 1,
//     borderColor: '#DCDCDC',
//     borderRadius: 8,
//     paddingVertical: 12,
//     paddingHorizontal: 15,
//     fontSize: 15,
//     marginHorizontal: 5,
//   },
//   notesInput: {
//     borderWidth: 1,
//     borderColor: '#DCDCDC',
//     borderRadius: 8,
//     paddingVertical: 12,
//     paddingHorizontal: 15,
//     fontSize: 15,
//     height: 100,
//     textAlignVertical: 'top',
//   },
//   payButton: {
//     backgroundColor: '#FF7A59',
//     borderRadius: 30,
//     paddingVertical: 18,
//     alignItems: 'center',
//     marginBottom: 40,
//     shadowColor: '#FF7A59',
//     shadowOffset: { width: 0, height: 8 },
//     shadowOpacity: 0.3,
//     shadowRadius: 10,
//     elevation: 5,
//   },
//   payButtonText: {
//     color: '#fff',
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   scrollView: {
//     paddingBottom: 40,
//   },
// });





import React, { useState, useContext } from 'react'; // ✅ Import useContext
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { CartContext } from '../component/CartContext'; // ✅ Import your CartContext

export default function CheckoutScreen() {
  const navigation = useNavigation();
  
  // ✅ Get the real cart items from the global context
  const { cartItems } = useContext(CartContext);

  const [useSavedAddress, setUseSavedAddress] = useState(false);

  // --- Form State ---
  const [shippingDetails, setShippingDetails] = useState({
    houseNo: '',
    streetName: '',
    city: '',
    phone: '',
    notes: '',
  });

  const handleInputChange = (field, value) => {
    setShippingDetails(prevState => ({ ...prevState, [field]: value }));
  };

  // ✅ Calculate total based on the real cartItems from the context
  const purchaseTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  // This matches the logic from CartScreen (subTotal = purchaseTotal + vat)
  const total = purchaseTotal * 1.05; 

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* --- Header --- */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => navigation.goBack()}>
            <Text style={styles.closeButtonText}>×</Text>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scrollView}>
          <Text style={styles.title}>Checkout Page</Text>
          <View style={styles.titleDivider} />

          <Text style={styles.subHeader}>Your Order Details</Text>

          {/* --- Order Details Card --- */}
          <View style={styles.card}>
            {/* Table Header */}
            <View style={styles.tableRow}>
              <Text style={[styles.tableHeader, { flex: 2 }]}>
                Product Name
              </Text>
              <Text
                style={[
                  styles.tableHeader,
                  { flex: 1, textAlign: 'right' },
                ]}>
                Total
              </Text>
            </View>
            <View style={styles.tableDivider} />

            {/* ✅ Map over the REAL cartItems from the context */}
            {cartItems.map(item => (
              <View key={item.id} style={styles.tableRow}>
                <Text style={styles.productName}>
                  {item.name}{' '}
                  <Text style={styles.productQuantity}>x{item.quantity}</Text>
                </Text>
                <Text style={styles.productPrice}>
                  ₦{item.price * item.quantity}
                  <Text style={styles.taxText}> inc. Tax</Text>
                </Text>
              </View>
            ))}

            {/* ✅ Total Row now uses the dynamically calculated total */}
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>
                ₦{total.toFixed(0)}
                <Text style={styles.taxText}> inc. Tax</Text>
              </Text>
            </View>
          </View>

          {/* Use Saved Address */}
          <TouchableOpacity
            style={styles.checkboxContainer}
            onPress={() => setUseSavedAddress(!useSavedAddress)}>
            <View
              style={[
                styles.checkbox,
                useSavedAddress && styles.checkboxChecked,
              ]}
            />
            <Text style={styles.checkboxLabel}>Use Saved Address</Text>
          </TouchableOpacity>

          {/* --- Shipping Details --- */}
          <Text style={styles.subHeader}>Shipping Details</Text>
          <View style={styles.shippingForm}>
            <View style={styles.inputRow}>
              <TextInput
                style={styles.input}
                placeholder="House No."
                placeholderTextColor={'#C4C4C4'}
                value={shippingDetails.houseNo}
                onChangeText={v => handleInputChange('houseNo', v)}
              />
              <TextInput
                style={styles.input}
                placeholder="Street Name"
                placeholderTextColor={'#C4C4C4'}
                value={shippingDetails.streetName}
                onChangeText={v => handleInputChange('streetName', v)}
              />
            </View>
            <View style={styles.inputRow}>
              <TextInput
                style={styles.input}
                placeholder="City"
                placeholderTextColor={'#C4C4C4'}
                value={shippingDetails.city}
                onChangeText={v => handleInputChange('city', v)}
              />
              <TextInput
                style={styles.input}
                placeholder="Phone"
                placeholderTextColor={'#C4C4C4'}
                keyboardType="phone-pad"
                value={shippingDetails.phone}
                onChangeText={v => handleInputChange('phone', v)}
              />
            </View>
            <TextInput
              style={styles.notesInput}
              placeholder="Special Notes for delivery."
              placeholderTextColor={'#C4C4C4'}
              value={shippingDetails.notes}
              multiline
              onChangeText={v => handleInputChange('notes', v)}
            />
          </View>

          {/* Pay Now Button */}
          <TouchableOpacity style={styles.payButton} onPress={()=>navigation.navigate('PaymentScreen')}>
            <Text style={styles.payButtonText}>Pay Now</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

// --- Styles remain exactly the same ---
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FEFDFC',
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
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
    marginHorizontal: 5,
    marginBottom: 25,
  },
  subHeader: {
    fontSize: 16,
    fontWeight: '600',
    color: '#555',
    marginLeft: 5,
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EAEAEA',
    padding: 15,
    marginBottom: 20,
  },
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  tableHeader: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  tableDivider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginBottom: 5,
  },
  productName: {
    fontSize: 15,
    color: '#444',
    flex: 2,
  },
  productQuantity: {
    color: '#999',
  },
  productPrice: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    flex: 1,
    textAlign: 'right',
  },
  taxText: {
    fontSize: 10,
    fontWeight: 'normal',
    color: '#888',
  },
  totalRow: {
    backgroundColor: '#FF7A59',
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    marginTop: 10,
    marginHorizontal: -15,
  },
  totalLabel: {
    fontSize: 16,
    color: '#fff',
    fontWeight: 'bold',
  },
  totalValue: {
    fontSize: 16,
    color: '#fff',
    fontWeight: 'bold',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    marginBottom: 25,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderWidth: 1.5,
    borderColor: '#888',
    borderRadius: 3,
    marginRight: 10,
  },
  checkboxChecked: {
    backgroundColor: '#FF7A59',
    borderColor: '#FF7A59',
  },
  checkboxLabel: {
    fontSize: 15,
    color: '#555',
  },
  shippingForm: {
    marginBottom: 30,
  },
  inputRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
    gap: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#DCDCDC',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 15,
    fontSize: 15,
    marginHorizontal: 5,
  },
  notesInput: {
    borderWidth: 1,
    borderColor: '#DCDCDC',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 15,
    fontSize: 15,
    height: 100,
    textAlignVertical: 'top',
  },
  payButton: {
    backgroundColor: '#FF7A59',
    borderRadius: 30,
    paddingVertical: 18,
    alignItems: 'center',
    marginBottom: 40,
    shadowColor: '#FF7A59',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  payButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  scrollView: {
    paddingBottom: 40,
  },
});