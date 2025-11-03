// import React, { useState } from 'react';
// import {
//   SafeAreaView,
//   View,
//   Text,
//   StyleSheet,
//   Dimensions,
//   TouchableOpacity,
//   ScrollView,
//   StatusBar,
//   Modal,
// } from 'react-native';

// const { width } = Dimensions.get('window');

// const H_PADDING = 24;
// const GAP = 16;
// const CARD_WIDTH = (width - H_PADDING * 2 - GAP) / 2;
// const CARD_HEIGHT = 160;

// const plans = [
//   {
//     id: '1',
//     name: 'WaraEenie',
//     features: ['3 food deliveries weekly', 'Free Drink', 'Free Birthday Cake'],
//     price: 3200,
//   },
//   {
//     id: '2',
//     name: 'WaraMeenie',
//     features: ['3 food deliveries weekly', 'Free Drink', 'Free Birthday Cake'],
//     price: 3200,
//   },
//   {
//     id: '3',
//     name: 'WaraMiny',
//     features: ['3 food deliveries weekly', 'Free Drink', 'Free Birthday Cake'],
//     price: 3200,
//   },
//   {
//     id: '4',
//     name: 'WaraMoe',
//     features: ['3 food deliveries weekly', 'Free Drink', 'Free Birthday Cake'],
//     price: 3200,
//   },
//   {
//     id: '5',
//     name: 'WaraMega',
//     features: [
//       '7 food deliveries weekly',
//       'Priority Support',
//       'Personal Trainer Session',
//     ],
//     price: 12000,
//   },
//   {
//     id: '6',
//     name: 'WaraLite',
//     features: ['1 food delivery weekly', 'No Drink', 'No Cake'],
//     price: 1500,
//   },
// ];

// export default function MealPlan({ navigation }) {
//   const [selectedPlan, setSelectedPlan] = useState(null);

//   return (
//     <SafeAreaView style={styles.safeArea}>
//       <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

//       {/* PLACE HEADER COMPONENT HERE */}
//       {/* <Header /> */}

//       {/* Top-left close icon */}
//       <TouchableOpacity
//         activeOpacity={0.8}
//         style={styles.closeBtn}
//         onPress={() => navigation?.goBack && navigation.goBack()}>
//         <Text style={styles.closeX}>✕</Text>
//       </TouchableOpacity>

//       {/* Title */}
//       <View style={styles.titleWrap}>
//         <Text style={styles.title}>Meal Plans</Text>
//       </View>

//       <ScrollView
//         contentContainerStyle={styles.scrollContainer}
//         showsVerticalScrollIndicator={false}>
//         <View style={styles.grid}>
//           {plans.map((p) => (
//             <View key={p.id} style={styles.cardColumn}>
//               {/* Card (tap opens modal) */}
//               <TouchableOpacity
//                 activeOpacity={0.85}
//                 onPress={() => setSelectedPlan(p)}
//                 style={styles.card}>
//                 <Text style={styles.cardTitle}>{p.name}</Text>
//                 <View style={styles.cardDivider} />
//                 <View style={styles.features}>
//                   {p.features.map((f, i) => (
//                     <View
//                       key={i}
//                       style={[
//                         styles.featureRow,
//                         i === p.features.length - 1
//                           ? { borderBottomWidth: 0 }
//                           : null,
//                       ]}>
//                       <Text style={styles.featureText}>{f}</Text>
//                     </View>
//                   ))}
//                 </View>
//               </TouchableOpacity>

//               {/* Buy button (also opens modal now) */}
//               <TouchableOpacity
//                 style={styles.buyBtn}
//                 activeOpacity={0.85}
//                 onPress={() => setSelectedPlan(p)}>
//                 <Text style={styles.buyBtnTop}>Buy Now</Text>
//                 <Text style={styles.buyBtnPrice}>
//                   {'₦' + p.price.toLocaleString()}
//                 </Text>
//               </TouchableOpacity>
//             </View>
//           ))}
//         </View>

//         <View style={{ height: 48 }} />
//       </ScrollView>

//       {/* Modal for plan details */}
//       <Modal
//         animationType="slide"
//         visible={!!selectedPlan}
//         transparent={true}
//         onRequestClose={() => setSelectedPlan(null)}>
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalBox}>
//             <TouchableOpacity
//               style={styles.modalClose}
//               onPress={() => setSelectedPlan(null)}>
//               <Text style={styles.modalCloseText}>✕</Text>
//             </TouchableOpacity>

//             {selectedPlan && (
//               <>
//                 <Text style={styles.modalTitle}>{selectedPlan.name}</Text>
//                 {selectedPlan.features.map((f, i) => (
//                   <Text key={i} style={styles.modalFeature}>
//                     • {f}
//                   </Text>
//                 ))}
//                 <Text style={styles.modalPrice}>
//                   {'₦' + selectedPlan.price.toLocaleString()}
//                 </Text>
//                 <TouchableOpacity style={styles.modalBuyBtn}>
//                   <Text style={styles.modalBuyText}>Proceed to Buy</Text>
//                 </TouchableOpacity>
//               </>
//             )}
//           </View>
//         </View>
//       </Modal>

//       {/* PLACE BOTTOM NAV COMPONENT HERE */}
//       {/* <BottomNav /> */}
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   safeArea: {
//     flex: 1,
//     backgroundColor: '#ffffff',
//   },

//   closeBtn: {
//     position: 'absolute',
//     left: 12,
//     top: 12,
//     width: 34,
//     height: 34,
//     borderRadius: 17,
//     backgroundColor: '#000',
//     alignItems: 'center',
//     justifyContent: 'center',
//     zIndex: 20,
//   },
//   closeX: {
//     color: '#fff',
//     fontSize: 18,
//     fontWeight: '700',
//   },

//   titleWrap: {
//     paddingTop: 36,
//     alignItems: 'center',
//     marginBottom: 18,
//   },
//   title: {
//     fontSize: 30,
//     fontWeight: '800',
//     color: '#0B0B0B',
//   },

//   scrollContainer: {
//     paddingHorizontal: H_PADDING,
//     paddingBottom: 24,
//   },

//   grid: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//     marginTop: 6,
//   },

//   cardColumn: {
//     width: CARD_WIDTH,
//     marginBottom: 28,
//     alignItems: 'center',
//   },

//   card: {
//     width: '100%',
//     height: CARD_HEIGHT,
//     backgroundColor: '#ffffff',
//     borderRadius: 10,
//     paddingVertical: 12,
//     paddingHorizontal: 12,
//     shadowColor: '#000',
//     shadowOpacity: 0.08,
//     shadowOffset: { width: 0, height: 10 },
//     shadowRadius: 12,
//     elevation: 6,
//     justifyContent: 'flex-start',
//   },
//   cardTitle: {
//     fontSize: 14,
//     fontWeight: '700',
//     marginBottom: 8,
//     color: '#111',
//   },
//   cardDivider: {
//     height: 1,
//     backgroundColor: '#e7e7e7',
//     width: '100%',
//     marginBottom: 8,
//   },
//   features: {
//     flex: 1,
//   },
//   featureRow: {
//     borderBottomWidth: 1,
//     borderBottomColor: '#eee',
//     paddingVertical: 8,
//   },
//   featureText: {
//     fontSize: 12,
//     color: '#666',
//   },

//   buyBtn: {
//     marginTop: -18,
//     width: CARD_WIDTH * 0.72,
//     borderRadius: 8,
//     backgroundColor: '#FF6E5A',
//     paddingVertical: 8,
//     alignItems: 'center',
//     justifyContent: 'center',
//     shadowColor: '#000',
//     shadowOpacity: 0.14,
//     shadowOffset: { width: 0, height: 6 },
//     shadowRadius: 8,
//     elevation: 6,
//   },
//   buyBtnTop: {
//     color: '#fff',
//     fontSize: 12,
//     fontWeight: '700',
//   },
//   buyBtnPrice: {
//     marginTop: 2,
//     color: '#fff',
//     fontSize: 12,
//     fontWeight: '700',
//   },

//   // modal styles
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.4)',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   modalBox: {
//     width: width * 0.8,
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     padding: 20,
//     shadowColor: '#000',
//     shadowOpacity: 0.2,
//     shadowOffset: { width: 0, height: 8 },
//     shadowRadius: 10,
//     elevation: 8,
//   },
//   modalClose: {
//     position: 'absolute',
//     top: 10,
//     right: 10,
//   },
//   modalCloseText: {
//     fontSize: 20,
//     fontWeight: '700',
//     color: '#000',
//   },
//   modalTitle: {
//     fontSize: 20,
//     fontWeight: '700',
//     marginBottom: 12,
//     textAlign: 'center',
//     color: '#111',
//   },
//   modalFeature: {
//     fontSize: 14,
//     color: '#444',
//     marginVertical: 4,
//   },
//   modalPrice: {
//     marginTop: 16,
//     fontSize: 18,
//     fontWeight: '700',
//     color: '#FF6E5A',
//     textAlign: 'center',
//   },
//   modalBuyBtn: {
//     marginTop: 16,
//     borderRadius: 8,
//     backgroundColor: '#FF6E5A',
//     paddingVertical: 10,
//     alignItems: 'center',
//   },
//   modalBuyText: {
//     color: '#fff',
//     fontSize: 14,
//     fontWeight: '700',
//   },
// });




import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Modal,
} from 'react-native';
import Header from './Header';

const { width } = Dimensions.get('window');
const H_PADDING = 24;
const GAP = 16;
const CARD_WIDTH = (width - H_PADDING * 2 - GAP) / 2;
const CARD_HEIGHT = 160;

const plans = [
  { id: '1', name: 'WaraEenie', features: ['3 food deliveries weekly', 'Free Drink', 'Free Birthday Cake'], price: 3200 },
  { id: '2', name: 'WaraMeenie', features: ['3 food deliveries weekly', 'Free Drink', 'Free Birthday Cake'], price: 3200 },
  { id: '3', name: 'WaraMiny', features: ['3 food deliveries weekly', 'Free Drink', 'Free Birthday Cake'], price: 3200 },
  { id: '4', name: 'WaraMoe', features: ['3 food deliveries weekly', 'Free Drink', 'Free Birthday Cake'], price: 3200 },
  { id: '5', name: 'WaraMega', features: ['7 food deliveries weekly', 'Priority Support', 'Personal Trainer Session'], price: 12000 },
  { id: '6', name: 'WaraLite', features: ['1 food delivery weekly', 'No Drink', 'No Cake'], price: 1500 },
];

export default function MealPlan({ navigation }) {
  const [selectedPlan, setSelectedPlan] = useState(null);

  const handleOpenModal = (plan) => {
    console.log("Attempting to open modal for plan:", plan.name);
    setSelectedPlan(plan);
  };

  const handleCloseModal = () => {
    console.log("Closing modal.");
    setSelectedPlan(null);
  };

  return (
    <>
      {/* Main screen */}
      <View style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
        <SafeAreaView style={styles.safeArea}>
          <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

          <Header
            title="Meal Plans"
            subtitle="Choose a plan that fits your lifestyle"
            showBackButton={true}
            showSearch={false}
          />

          <ScrollView
            contentContainerStyle={styles.scrollContainer}
            showsVerticalScrollIndicator={false}>
            <View style={styles.grid}>
              {plans.map((plan) => (
                <View key={plan.id} style={styles.cardColumn}>

                  <TouchableOpacity
                    activeOpacity={0.85}
                    onPress={() => handleOpenModal(plan)} style={styles.card}>

                    <Text style={styles.cardTitle}>{plan.name}</Text>
                    <View style={styles.cardDivider} />
                    <View style={styles.features}>
                      {plan.features.map((feature, index) => (
                        <View
                          key={index}
                          style={[
                            styles.featureRow,
                            index === plan.features.length - 1 ? { borderBottomWidth: 0 } : null,
                          ]}>
                          <Text style={styles.featureText}>{feature}</Text>
                        </View>
                      ))}
                    </View>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.buyBtn}
                    activeOpacity={0.85}
                    onPress={() => handleOpenModal(plan)}>
                    <Text style={styles.buyBtnTop}>Buy Now</Text>
                    <Text style={styles.buyBtnPrice}>
                      {'₦' + plan.price.toLocaleString()}
                    </Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>

            <View style={{ height: 48 }} />
          </ScrollView>
        </SafeAreaView>
      </View>

      {/* Modal OUTSIDE SafeAreaView — fix for Android/iOS */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={!!selectedPlan}
        onRequestClose={handleCloseModal}>
        <View style={[styles.modalOverlay, { borderWidth: 4, borderColor: '#FF785B' }]}>
          <View style={[styles.modalBox, {backgroundColor: '#fff' }]}>
            <TouchableOpacity
              style={styles.modalClose}
              onPress={handleCloseModal}>
              <Text style={[styles.modalCloseText, { color: 'red' }]}>✕</Text>
            </TouchableOpacity>

            {selectedPlan && (
              <>
                <Text style={[styles.modalTitle, { color: '#111' }]}>{selectedPlan.name}</Text>
                {selectedPlan.features.map((feature, index) => (
                  <Text key={index} style={{ fontSize: 16, marginVertical: 4, color: '#000000' }}>
                    • {feature}
                  </Text>
                ))}
                <Text style={{ marginTop: 16, fontSize: 18, fontWeight: '700', color: '#db4422ff', textAlign: 'center' }}>
                  {'₦' + selectedPlan.price.toLocaleString()}
                </Text>
                <TouchableOpacity style={[styles.modalBuyBtn, { backgroundColor: '#FF785B' }]}>
                  <Text style={{ color: 'white', fontSize: 14, fontWeight: '700' }}>Proceed to Buy</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>

    </>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#ffffff' },
  scrollContainer: { paddingHorizontal: H_PADDING, paddingTop: 16, paddingBottom: 24 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  cardColumn: { width: CARD_WIDTH, marginBottom: 28, alignItems: 'center' },
  card: {
    width: '100%',
    height: CARD_HEIGHT,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 12,
    elevation: 6,
  },
  cardTitle: { fontSize: 14, fontWeight: '700', marginBottom: 8, color: '#111' },
  cardDivider: { height: 1, backgroundColor: '#e7e7e7', marginBottom: 8 },
  features: { flex: 1 },
  featureRow: { borderBottomWidth: 1, borderBottomColor: '#eee', paddingVertical: 8 },
  featureText: { fontSize: 12, color: '#666' },
  buyBtn: {
    marginTop: -18,
    width: CARD_WIDTH * 0.72,
    borderRadius: 8,
    backgroundColor: '#FF6E5A',
    paddingVertical: 8,
    alignItems: 'center',
    elevation: 6,
  },
  buyBtnTop: { color: '#fff', fontSize: 12, fontWeight: '700' },
  buyBtnPrice: { marginTop: 2, color: '#fff', fontSize: 12, fontWeight: '700' },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBox: {
    width: width * 0.8,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    elevation: 10,
  },
  modalClose: { position: 'absolute', top: 10, right: 10 },
  modalCloseText: { fontSize: 20, fontWeight: '700', color: '#000' },
  modalTitle: { fontSize: 20, fontWeight: '700', marginBottom: 12, textAlign: 'center' },
  modalFeature: { fontSize: 14, color: '#444', marginVertical: 4 },
  modalPrice: { marginTop: 16, fontSize: 18, fontWeight: '700', color: '#FF6E5A', textAlign: 'center' },
  modalBuyBtn: { marginTop: 16, borderRadius: 8, backgroundColor: '#FF6E5A', paddingVertical: 10, alignItems: 'center' },
  modalBuyText: { color: '#fff', fontSize: 14, fontWeight: '700' },
});



