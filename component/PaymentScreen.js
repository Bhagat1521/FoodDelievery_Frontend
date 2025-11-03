// import React, { useState } from 'react';
// import {
//   SafeAreaView,
//   View,
//   Text,
//   ScrollView,
//   TouchableOpacity,
//   Image,
//   StyleSheet,
//   StatusBar,
// } from 'react-native';

// // Payment methods with logos
// const paymentMethodRows = [
//   [
//     { id: 'gpay', name: 'GPay', image: require('../component/assets/gpay.png') },
//     { id: 'phonepe', name: 'PhonePe', image: require('../component/assets/phonepe.png') },
//   ],
//   [
//     { id: 'paytm', name: 'Paytm', image: require('../component/assets/paytm.png') },
//     { id: 'razorpay', name: 'Razorpay', image: require('../component/assets/razorpay.png') },
//   ],
//   [
//     { id: 'card', name: 'Card', image: require('../component/assets/card.png') },
//     { id: 'amazonpay', name: 'Amazon Pay', image: require('../component/assets/amazonpay.png') },
//   ],
// ];

// export default function PaymentScreen({ navigation }) {
//   const [selectedMethod, setSelectedMethod] = useState(null);

//   const handleSelectMethod = (methodId) => {
//     setSelectedMethod(methodId);
//     console.log('Selected:', methodId);
//     navigation.navigate('CardPopUp')
//   };

//   return (
//     <SafeAreaView style={styles.safeArea}>
//       <StatusBar barStyle="dark-content" backgroundColor="#FFF9F7" />
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => navigation?.goBack()}>
//           <Text style={styles.closeButton}>×</Text>
//         </TouchableOpacity>
//       </View>

//       <ScrollView contentContainerStyle={styles.scrollContainer}>
//         <Text style={styles.title}>Payment Methods</Text>
//         <View style={styles.titleDivider} />

//         {paymentMethodRows.map((row, rowIndex) => (
//           <View key={rowIndex}>
//             <View style={styles.rowContainer}>
//               {row.map((method) => (
//                 <TouchableOpacity
//                   key={method.id}
//                   style={[
//                     styles.methodButton,
//                     selectedMethod === method.id && styles.selectedMethod,
//                   ]}
//                   onPress={() => handleSelectMethod(method.id)}
//                   activeOpacity={0.8}
//                 >
//                   <Image source={method.image} style={styles.methodImage} resizeMode="contain" />
//                   <Text style={styles.methodName}>{method.name}</Text>
//                 </TouchableOpacity>
//               ))}
//             </View>
//             <View style={styles.rowDivider} />
//           </View>
//         ))}
//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   safeArea: {
//     flex: 1,
//     backgroundColor: '#FFF9F7', // soft pink
//   },
//   header: {
//     paddingTop: 10,
//     paddingLeft: 20,
//   },
//   closeButton: {
//     fontSize: 32,
//     fontWeight: 'bold',
//     color: '#000',
//   },
//   scrollContainer: {
//     paddingHorizontal: 25,
//     paddingBottom: 40,
//   },
//   title: {
//     fontSize: 28,
//     fontWeight: '500',
//     color: '#333',
//     marginTop: 20,
//     textAlign: 'center',
//   },
//   titleDivider: {
//     height: 2,
//     backgroundColor: '#FF7A59',
//     marginTop: 12,
//     marginBottom: 40,
//     width: '50%',
//     alignSelf: 'center',
//     borderRadius: 2,
//   },
//   rowContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     alignItems: 'center',
//     marginBottom: 15,
//   },
//   methodButton: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 12,
//     width: 140,
//     height: 100,
//     justifyContent: 'center',
//     alignItems: 'center',
//     elevation: 3, // Android shadow
//     shadowColor: '#000', // iOS shadow
//     shadowOpacity: 0.05,
//     shadowRadius: 5,
//     shadowOffset: { width: 0, height: 2 },
//     borderWidth: 1,
//     borderColor: '#F0F0F0',
//   },
//   selectedMethod: {
//     borderColor: '#FF7A59',
//     borderWidth: 2,
//   },
//   methodImage: {
//     height: 35,
//     width: 90,
//     marginBottom: 8,
//   },
//   methodName: {
//     fontSize: 14,
//     fontWeight: '500',
//     color: '#333',
//   },
//   rowDivider: {
//     height: 1,
//     backgroundColor: '#FADCD5',
//     marginVertical: 20,
//   },
// });




import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  StatusBar,
} from 'react-native';

// Payment methods with logos
const paymentMethodRows = [
  [
    { id: 'gpay', name: 'GPay', image: require('../component/assets/gpay.png') },
    { id: 'phonepe', name: 'PhonePe', image: require('../component/assets/phonepe.png') },
  ],
  [
    { id: 'paytm', name: 'Paytm', image: require('../component/assets/paytm.png') },
    { id: 'razorpay', name: 'Razorpay', image: require('../component/assets/razorpay.png') },
  ],
  [
    { id: 'card', name: 'Card', image: require('../component/assets/card.png') },
    { id: 'amazonpay', name: 'Amazon Pay', image: require('../component/assets/amazonpay.png') },
  ],
];

export default function PaymentScreen({ navigation }) {
  const [selectedMethod, setSelectedMethod] = useState(null);

  // ✅ --- This is the function that was changed ---
  const handleSelectMethod = (methodId) => {
    // This part always runs to visually select the tapped method
    setSelectedMethod(methodId);
    console.log('Selected:', methodId);

    // ✅ This condition checks if the selected method is 'card'
    if (methodId === 'card') {
      // Only navigate to the popup if the 'card' method was selected
      navigation.navigate('CardPopUp');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF9F7" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation?.goBack()}>
          <Text style={styles.closeButton}>×</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.title}>Payment Methods</Text>
        <View style={styles.titleDivider} />

        {paymentMethodRows.map((row, rowIndex) => (
          <View key={rowIndex}>
            <View style={styles.rowContainer}>
              {row.map((method) => (
                <TouchableOpacity
                  key={method.id}
                  style={[
                    styles.methodButton,
                    selectedMethod === method.id && styles.selectedMethod,
                  ]}
                  onPress={() => handleSelectMethod(method.id)}
                  activeOpacity={0.8}
                >
                  <Image source={method.image} style={styles.methodImage} resizeMode="contain" />
                  <Text style={styles.methodName}>{method.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <View style={styles.rowDivider} />
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

// Styles remain exactly the same
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFF9F7', // soft pink
  },
  header: {
    paddingTop: 10,
    paddingLeft: 20,
  },
  closeButton: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000',
  },
  scrollContainer: {
    paddingHorizontal: 25,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: '500',
    color: '#333',
    marginTop: 20,
    textAlign: 'center',
  },
  titleDivider: {
    height: 2,
    backgroundColor: '#FF7A59',
    marginTop: 12,
    marginBottom: 40,
    width: '50%',
    alignSelf: 'center',
    borderRadius: 2,
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: 15,
  },
  methodButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    width: 140,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3, // Android shadow
    shadowColor: '#000', // iOS shadow
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  selectedMethod: {
    borderColor: '#FF7A59',
    borderWidth: 2,
  },
  methodImage: {
    height: 35,
    width: 90,
    marginBottom: 8,
  },
  methodName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  rowDivider: {
    height: 1,
    backgroundColor: '#FADCD5',
    marginVertical: 20,
  },
});