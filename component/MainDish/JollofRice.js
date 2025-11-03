// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   Image,
//   ImageBackground,
//   TouchableOpacity,
//   SafeAreaView,
//   Dimensions,
//   StatusBar,
//   ScrollView,
// } from "react-native";
// import Ionicons from "react-native-vector-icons/Ionicons";

// const { width: W, height: H } = Dimensions.get("window");
// const PAD = 16;
// const R = (n) => Math.round(n);
//  // simple rounding to avoid blurry borders

// // ---- LOCAL IMAGES (put these files under your project, e.g. src/assets/ ) ----
// // Replace the paths below with your actual asset paths.
// // Names used here (you can keep them to avoid edits):
// //  - fried_rice.png
// //  - avatar1.png, avatar2.png
// //  - ing_rice.png, ing_oil.png, ing_garlic.png, ing_carrot.png
// const IMAGES = {
//   cover: require("../../component/assets/jollof_rice.jpg"),    // top hero image
//   avatar1: require("../../component/assets/Common/avatar1.png"),
//   avatar2: require("../../component/assets/Common/avatar2.png"),
//   ing1: require("../../component/assets/Common/ing_rice.png"),
//   ing2: require("../../component/assets/Common/ing_oil.png"),
//   ing3: require("../../component/assets/Common/ing_garlic.png"),
//   ing4: require("../../component/assets/Common/ing_carrot.png"),
// };

// export default function JollofRice() {
//   const [qty, setQty] = useState(1);

//   return (
//     <ScrollView style={styles.safe}>
//       <StatusBar barStyle="dark-content" />
//       {/* Top image */}
//       <ImageBackground
//         source={IMAGES.cover}
//         resizeMode="cover"
//         style={styles.hero}
//         imageStyle={styles.heroImg}
//       >
//         {/* Food name pill */}
//         <View style={styles.titlePill}>
//           <Text style={styles.titlePillText}>Jollof Rice</Text>
//         </View>
//       </ImageBackground>

//       {/* White sheet */}
//       <View style={styles.sheet}>
//         {/* Floating rating + avatars */}
//         <View style={styles.ratingPill}>
//           <View style={styles.avatars}>
//             <Image source={IMAGES.avatar1} style={[styles.avatar, { zIndex: 2 }]} />
//             <Image source={IMAGES.avatar2} style={[styles.avatar, styles.avatarOverlap]} />
//           </View>
//           <Text style={styles.ratingText}>4.5</Text>
//           <Ionicons name="star" size={14} color="#FF8A00" style={{ marginLeft: 4 }} />
//         </View>

//         {/* Heart (favorite) */}
//         <TouchableOpacity style={styles.heartBtn}>
//           <Ionicons name="heart-outline" size={22} color="#FF8A7A" />
//         </TouchableOpacity>

//         {/* Description + Reviews row */}
//         <View style={styles.row}>
//           <View style={styles.colLeft}>
//             <Text style={styles.h1}>Description</Text>
//             <Text style={styles.desc}>
//               Our Jollof Rice Is Made From{"\n"}
//               The Finest Ingredients And{"\n"}
//               Veggies. Every Single Dish Is{"\n"}
//               Made With Fresh Vegetables.{"\n"}
//               Each Plate Is Served With Our{"\n"}
//               Signature Chicken And A Free
//             </Text>
//           </View>

//           <View style={styles.colRight}>
//             <Text style={styles.reviewsHeading}>Latest Reviews</Text>

//             {/* Review card visuals (lines + two mini reviews) */}
//             <View style={styles.reviewBlock}>
//               <View style={styles.hr} />
//               <Text style={styles.revSmall}>Sarah Otlu</Text>
//               <Text style={styles.revTiny}>Great Meal but delivery wasn’t fast</Text>
//               <View style={styles.starsRow}>
//                 {Array.from({ length: 5 }).map((_, i) => (
//                   <Ionicons
//                     key={i}
//                     name={i < 4 ? "star" : "star-outline"}
//                     size={12}
//                     color="#FF8A00"
//                     style={{ marginRight: 2 }}
//                   />
//                 ))}
//               </View>

//               <View style={[styles.hr, { marginTop: 10 }]} />
//               <Text style={styles.revSmall}>James Alto</Text>
//               <Text style={styles.revTiny}>Awesome as always!!!</Text>
//               <View style={styles.starsRow}>
//                 {Array.from({ length: 5 }).map((_, i) => (
//                   <Ionicons
//                     key={i}
//                     name={"star"}
//                     size={12}
//                     color="#FF8A00"
//                     style={{ marginRight: 2 }}
//                   />
//                 ))}
//               </View>
//             </View>
//           </View>
//         </View>

//         {/* Ingredients */}
//         <Text style={[styles.h1, { marginTop: 10 }]}>Ingredients</Text>
//         <View style={styles.ingRow}>
//           {[IMAGES.ing1, IMAGES.ing2, IMAGES.ing3, IMAGES.ing4].map((src, idx) => (
//             <Image key={idx} source={src} style={styles.ingImg} />
//           ))}
//         </View>

//         {/* Additions */}
//         <Text style={[styles.h1, { marginTop: 18 }]}>Additions</Text>
//         <TouchableOpacity style={styles.dropdown}>
//           <Text style={styles.dropdownText}>Meat</Text>
//           <Ionicons name="chevron-down" size={18} color="#6B6B6B" />
//         </TouchableOpacity>

//         {/* Bottom bar */}
//         <View style={styles.bottomBar}>
//           <View style={styles.pricePill}>
//             <Text style={styles.priceText}>₦100</Text>
//           </View>

//           <View style={styles.stepper}>
//             <TouchableOpacity
//               style={styles.stepBtn}
//               onPress={() => setQty((q) => Math.max(1, q - 1))}
//             >
//               <Text style={styles.stepBtnText}>-</Text>
//             </TouchableOpacity>

//             <Text style={styles.qtyText}>{qty}</Text>

//             <TouchableOpacity
//               style={styles.stepBtn}
//               onPress={() => setQty((q) => q + 1)}
//             >
//               <Text style={styles.stepBtnText}>+</Text>
//             </TouchableOpacity>
//           </View>

//           <TouchableOpacity style={styles.cartBtn}>
//             <Ionicons name="bag-outline" size={22} color="#FFFFFF" />
//           </TouchableOpacity>
//         </View>
//       </View>
//     </ScrollView>
//   );
// }

// const ORANGE = "#FF7E6B";
// const ORANGE_DARK = "#FF6C56";
// const TEXT = "#2B2B2B";
// const MUTED = "#7D7D7D";

// const styles = StyleSheet.create({
//   safe: {
//     flex: 1,
//     backgroundColor: "#FFFFFF",
//   },

//   hero: {
//     width: W,
//     height: R(H * 0.46), // tuned for tall image like the PNG
//     justifyContent: "flex-start",
//     alignItems: "flex-end",
//     paddingTop: PAD,
//     // paddingRight: PAD,
//   },
//   heroImg: {
//     width: "100%",
//     height: "100%",
//   },

//   titlePill: {
//     backgroundColor: "rgba(255,255,255,0.9)",
//     borderWidth: 1,
//     borderColor: "#FFFFFF",
//     paddingHorizontal: 16,
//     paddingVertical: 8,
//     borderRadius: 22,
//   },
//   titlePillText: {
//     fontSize: 16,
//     fontWeight: "700",
//     color: TEXT,
//   },

//   sheet: {
//     flex: 1,
//     backgroundColor: "#FFFFFF",
//     marginTop: -R(30),
//     borderTopLeftRadius: 28,
//     borderTopRightRadius: 28,
//     paddingHorizontal: PAD,
//     paddingTop: R(26),
//     shadowColor: "#000",
//     shadowOpacity: 0.08,
//     shadowRadius: 8,
//     shadowOffset: { width: 0, height: -2 },
//     elevation: 4,
//   },

//   ratingPill: {
//     position: "absolute",
//     left: PAD,
//     top: -R(18),
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#FFFFFF",
//     borderRadius: 18,
//     paddingHorizontal: 10,
//     height: 36,
//     shadowColor: "#000",
//     shadowOpacity: 0.08,
//     shadowRadius: 6,
//     shadowOffset: { width: 0, height: 2 },
//     elevation: 3,
//   },
//   avatars: { flexDirection: "row", marginRight: 8 },
//   avatar: {
//     width: 22,
//     height: 22,
//     borderRadius: 11,
//     borderWidth: 2,
//     borderColor: "#FFFFFF",
//   },
//   avatarOverlap: {
//     marginLeft: -8,
//   },
//   ratingText: {
//     fontSize: 14,
//     fontWeight: "700",
//     color: TEXT,
//   },

//   heartBtn: {
//     position: "absolute",
//     right: PAD,
//     top: -R(18),
//     width: 36,
//     height: 36,
//     borderRadius: 18,
//     borderWidth: 1,
//     borderColor: "#FFD1C8",
//     backgroundColor: "#FFF6F3",
//     alignItems: "center",
//     justifyContent: "center",
//   },

//   row: {
//     flexDirection: "row",
//     marginTop: 6,
//   },
//   colLeft: {
//     flex: 1,
//     paddingRight: 8,
//   },
//   colRight: {
//     width: R(140),
//     alignItems: "flex-start",
//   },

//   h1: {
//     fontSize: 18,
//     fontWeight: "800",
//     color: TEXT,
//     marginBottom: 8,
//   },
//   desc: {
//     fontSize: 14,
//     lineHeight: 18,
//     color: MUTED,
//   },

//   reviewsHeading: {
//     fontSize: 13,
//     fontWeight: "700",
//     color: "#444",
//     alignSelf: "flex-end",
//     marginBottom: 8,
//   },
//   reviewBlock: {
//     width: "100%",
//   },
//   hr: {
//     height: 1,
//     backgroundColor: "#E6E6E6",
//     marginBottom: 6,
//   },
//   revSmall: {
//     fontSize: 12,
//     color: "#333",
//     fontWeight: "700",
//   },
//   revTiny: {
//     fontSize: 9.5,
//     color: "#666",
//     marginBottom: 4,
//   },
//   starsRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginBottom: 6,
//   },

//   ingRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginTop: 6,
//     columnGap: 12,
//   },
//   ingImg: {
//     width: R((W - PAD * 2 - 12 * 3) / 4),
//     height: R((W - PAD * 2 - 12 * 3) / 4),
//     borderRadius: 12,
//   },

//   dropdown: {
//     marginTop: 8,
//     height: 44,
//     borderRadius: 22,
//     borderWidth: 1,
//     borderColor: "#E5E5E5",
//     backgroundColor: "#FFFFFF",
//     paddingHorizontal: 16,
//     alignItems: "center",
//     flexDirection: "row",
//     justifyContent: "space-between",
//   },
//   dropdownText: {
//     fontSize: 13.5,
//     color: "#4B4B4B",
//   },

//   bottomBar: {
//     marginTop: 18,
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//     padding: 12,
//     borderRadius: 22,
//     backgroundColor: "#FFE6DF",
//     marginBottom:3,
//   },

//   pricePill: {
//     backgroundColor: ORANGE,
//     borderRadius: 18,
//     paddingHorizontal: 18,
//     height: 42,
//     alignItems: "center",
//     justifyContent: "center",
//     shadowColor: "#000",
//     shadowOpacity: 0.12,
//     shadowRadius: 6,
//     shadowOffset: { width: 0, height: 2 },
//     elevation: 2,
//   },
//   priceText: {
//     color: "#FFFFFF",
//     fontSize: 16,
//     fontWeight: "800",
//   },

//   stepper: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#FFFFFF",
//     borderRadius: 18,
//     height: 42,
//     paddingHorizontal: 12,
//     borderWidth: 1,
//     borderColor: "#F0D0C8",
//   },
//   stepBtn: {
//     width: 36,
//     height: 32,
//     borderRadius: 16,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   stepBtnText: {
//     fontSize: 18,
//     fontWeight: "800",
//     color: ORANGE_DARK,
//   },
//   qtyText: {
//     fontSize: 16,
//     fontWeight: "700",
//     color: TEXT,
//     paddingHorizontal: 12,
//   },

//   cartBtn: {
//     width: 42,
//     height: 40,
//     borderRadius: 21,
//     alignItems: "center",
//     justifyContent: "center",
//     backgroundColor: ORANGE_DARK,
    
//   },
// });





// import React, { useState, useEffect, useContext } from "react"; // ✅ Import hooks
// import {
//   View,
//   Text,
//   StyleSheet,
//   Image,
//   ImageBackground,
//   TouchableOpacity,
//   Dimensions,
//   StatusBar,
//   ScrollView,
// } from "react-native";
// import Ionicons from "react-native-vector-icons/Ionicons";
// import { useNavigation } from "@react-navigation/native"; // ✅ Import navigation
// import { CartContext } from "../../component/CartContext"; // ✅ Import context

// const { width: W, height: H } = Dimensions.get("window");
// const PAD = 16;
// const R = (n) => Math.round(n);

// const IMAGES = {
//   cover: require("../../component/assets/jollof_rice.jpg"),
//   avatar1: require("../../component/assets/Common/avatar1.png"),
//   avatar2: require("../../component/assets/Common/avatar2.png"),
//   ing1: require("../../component/assets/Common/ing_rice.png"),
//   ing2: require("../../component/assets/Common/ing_oil.png"),
//   ing3: require("../../component/assets/Common/ing_garlic.png"),
//   ing4: require("../../component/assets/Common/ing_carrot.png"),
// };

// export default function JollofRice() {
//   // ✅ --- Start of new logic ---
//   const { cartItems, addToCart, updateQuantity } = useContext(CartContext);
//   const navigation = useNavigation();

//   // ✅ Define product details for Jollof Rice
//   const product = { id: "jollofrice1", name: "Jollof Rice", price: 100 };

//   const [qty, setQty] = useState(1);

//   // ✅ Sync local quantity with the cart context
//   useEffect(() => {
//     const item = cartItems?.find((i) => i.id === product.id);
//     if (item) {
//       setQty(item.quantity);
//     } else {
//       setQty(1);
//     }
//   }, [cartItems]);

//   // ✅ Handlers for quantity and adding to cart
//   const handleIncrease = () => {
//     const newQty = qty + 1;
//     setQty(newQty);
//     if (cartItems.find((i) => i.id === product.id)) {
//       updateQuantity(product.id, newQty);
//     }
//   };

//   const handleDecrease = () => {
//     const newQty = Math.max(1, qty - 1);
//     setQty(newQty);
//     if (cartItems.find((i) => i.id === product.id)) {
//       updateQuantity(product.id, newQty);
//     }
//   };

//   const handleAddToCart = () => {
//     const existing = cartItems.find((i) => i.id === product.id);

//     if (existing) {
//       updateQuantity(product.id, qty);
//     } else {
//       addToCart({ ...product, quantity: qty });
//     }

//     navigation.navigate("CartScreen");
//   };
//   // ✅ --- End of new logic ---

//   return (
//     <ScrollView style={styles.safe}>
//       <StatusBar barStyle="dark-content" />
//       {/* Top image */}
//       <ImageBackground
//         source={IMAGES.cover}
//         resizeMode="cover"
//         style={styles.hero}
//         imageStyle={styles.heroImg}
//       >
//         {/* Food name pill */}
//         <View style={styles.titlePill}>
//           {/* ✅ Use product name from object */}
//           <Text style={styles.titlePillText}>{product.name}</Text>
//         </View>
//       </ImageBackground>

//       {/* White sheet */}
//       <View style={styles.sheet}>
//         {/* Floating rating + avatars */}
//         <View style={styles.ratingPill}>
//           <View style={styles.avatars}>
//             <Image source={IMAGES.avatar1} style={[styles.avatar, { zIndex: 2 }]} />
//             <Image source={IMAGES.avatar2} style={[styles.avatar, styles.avatarOverlap]} />
//           </View>
//           <Text style={styles.ratingText}>4.5</Text>
//           <Ionicons name="star" size={14} color="#FF8A00" style={{ marginLeft: 4 }} />
//         </View>

//         {/* Heart (favorite) */}
//         <TouchableOpacity style={styles.heartBtn}>
//           <Ionicons name="heart-outline" size={22} color="#FF8A7A" />
//         </TouchableOpacity>

//         {/* Description + Reviews row */}
//         <View style={styles.row}>
//           <View style={styles.colLeft}>
//             <Text style={styles.h1}>Description</Text>
//             <Text style={styles.desc}>
//               Our Jollof Rice Is Made From{"\n"}
//               The Finest Ingredients And{"\n"}
//               Veggies. Every Single Dish Is{"\n"}
//               Made With Fresh Vegetables.{"\n"}
//               Each Plate Is Served With Our{"\n"}
//               Signature Chicken And A Free
//             </Text>
//           </View>

//           <View style={styles.colRight}>
//             <Text style={styles.reviewsHeading}>Latest Reviews</Text>

//             {/* Review card visuals (lines + two mini reviews) */}
//             <View style={styles.reviewBlock}>
//               <View style={styles.hr} />
//               <Text style={styles.revSmall}>Sarah Otlu</Text>
//               <Text style={styles.revTiny}>Great Meal but delivery wasn’t fast</Text>
//               <View style={styles.starsRow}>
//                 {Array.from({ length: 5 }).map((_, i) => (
//                   <Ionicons
//                     key={i}
//                     name={i < 4 ? "star" : "star-outline"}
//                     size={12}
//                     color="#FF8A00"
//                     style={{ marginRight: 2 }}
//                   />
//                 ))}
//               </View>

//               <View style={[styles.hr, { marginTop: 10 }]} />
//               <Text style={styles.revSmall}>James Alto</Text>
//               <Text style={styles.revTiny}>Awesome as always!!!</Text>
//               <View style={styles.starsRow}>
//                 {Array.from({ length: 5 }).map((_, i) => (
//                   <Ionicons
//                     key={i}
//                     name={"star"}
//                     size={12}
//                     color="#FF8A00"
//                     style={{ marginRight: 2 }}
//                   />
//                 ))}
//               </View>
//             </View>
//           </View>
//         </View>

//         {/* Ingredients */}
//         <Text style={[styles.h1, { marginTop: 10 }]}>Ingredients</Text>
//         <View style={styles.ingRow}>
//           {[IMAGES.ing1, IMAGES.ing2, IMAGES.ing3, IMAGES.ing4].map((src, idx) => (
//             <Image key={idx} source={src} style={styles.ingImg} />
//           ))}
//         </View>

//         {/* Additions */}
//         <Text style={[styles.h1, { marginTop: 18 }]}>Additions</Text>
//         <TouchableOpacity style={styles.dropdown}>
//           <Text style={styles.dropdownText}>Meat</Text>
//           <Ionicons name="chevron-down" size={18} color="#6B6B6B" />
//         </TouchableOpacity>

//         {/* Bottom bar */}
//         <View style={styles.bottomBar}>
//           <View style={styles.pricePill}>
//             {/* ✅ Make price dynamic */}
//             <Text style={styles.priceText}>₦{product.price * qty}</Text>
//           </View>

//           <View style={styles.stepper}>
//             {/* ✅ Connect decrease button to handler */}
//             <TouchableOpacity style={styles.stepBtn} onPress={handleDecrease}>
//               <Text style={styles.stepBtnText}>-</Text>
//             </TouchableOpacity>

//             <Text style={styles.qtyText}>{qty}</Text>

//             {/* ✅ Connect increase button to handler */}
//             <TouchableOpacity style={styles.stepBtn} onPress={handleIncrease}>
//               <Text style={styles.stepBtnText}>+</Text>
//             </TouchableOpacity>
//           </View>

//           {/* ✅ Connect cart button to handler */}
//           <TouchableOpacity style={styles.cartBtn} onPress={handleAddToCart}>
//             <Ionicons name="bag-outline" size={22} color="#FFFFFF" />
//           </TouchableOpacity>
//         </View>
//       </View>
//     </ScrollView>
//   );
// }

// // ✅ Styles remain exactly the same, no changes needed below this line
// const ORANGE = "#FF7E6B";
// const ORANGE_DARK = "#FF6C56";
// const TEXT = "#2B2B2B";
// const MUTED = "#7D7D7D";

// const styles = StyleSheet.create({
//   safe: {
//     flex: 1,
//     backgroundColor: "#FFFFFF",
//   },
//   hero: {
//     width: W,
//     height: R(H * 0.46),
//     justifyContent: "flex-start",
//     alignItems: "flex-end",
//     paddingTop: PAD,
//   },
//   heroImg: {
//     width: "100%",
//     height: "100%",
//   },
//   titlePill: {
//     backgroundColor: "rgba(255,255,255,0.9)",
//     borderWidth: 1,
//     borderColor: "#FFFFFF",
//     paddingHorizontal: 16,
//     paddingVertical: 8,
//     borderRadius: 22,
//   },
//   titlePillText: {
//     fontSize: 16,
//     fontWeight: "700",
//     color: TEXT,
//   },
//   sheet: {
//     flex: 1,
//     backgroundColor: "#FFFFFF",
//     marginTop: -R(30),
//     borderTopLeftRadius: 28,
//     borderTopRightRadius: 28,
//     paddingHorizontal: PAD,
//     paddingTop: R(26),
//     shadowColor: "#000",
//     shadowOpacity: 0.08,
//     shadowRadius: 8,
//     shadowOffset: { width: 0, height: -2 },
//     elevation: 4,
//   },
//   ratingPill: {
//     position: "absolute",
//     left: PAD,
//     top: -R(18),
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#FFFFFF",
//     borderRadius: 18,
//     paddingHorizontal: 10,
//     height: 36,
//     shadowColor: "#000",
//     shadowOpacity: 0.08,
//     shadowRadius: 6,
//     shadowOffset: { width: 0, height: 2 },
//     elevation: 3,
//   },
//   avatars: { flexDirection: "row", marginRight: 8 },
//   avatar: {
//     width: 22,
//     height: 22,
//     borderRadius: 11,
//     borderWidth: 2,
//     borderColor: "#FFFFFF",
//   },
//   avatarOverlap: {
//     marginLeft: -8,
//   },
//   ratingText: {
//     fontSize: 14,
//     fontWeight: "700",
//     color: TEXT,
//   },
//   heartBtn: {
//     position: "absolute",
//     right: PAD,
//     top: -R(18),
//     width: 36,
//     height: 36,
//     borderRadius: 18,
//     borderWidth: 1,
//     borderColor: "#FFD1C8",
//     backgroundColor: "#FFF6F3",
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   row: {
//     flexDirection: "row",
//     marginTop: 6,
//   },
//   colLeft: {
//     flex: 1,
//     paddingRight: 8,
//   },
//   colRight: {
//     width: R(140),
//     alignItems: "flex-start",
//   },
//   h1: {
//     fontSize: 18,
//     fontWeight: "800",
//     color: TEXT,
//     marginBottom: 8,
//   },
//   desc: {
//     fontSize: 14,
//     lineHeight: 18,
//     color: MUTED,
//   },
//   reviewsHeading: {
//     fontSize: 13,
//     fontWeight: "700",
//     color: "#444",
//     alignSelf: "flex-end",
//     marginBottom: 8,
//   },
//   reviewBlock: {
//     width: "100%",
//   },
//   hr: {
//     height: 1,
//     backgroundColor: "#E6E6E6",
//     marginBottom: 6,
//   },
//   revSmall: {
//     fontSize: 12,
//     color: "#333",
//     fontWeight: "700",
//   },
//   revTiny: {
//     fontSize: 9.5,
//     color: "#666",
//     marginBottom: 4,
//   },
//   starsRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginBottom: 6,
//   },
//   ingRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginTop: 6,
//     columnGap: 12,
//   },
//   ingImg: {
//     width: R((W - PAD * 2 - 12 * 3) / 4),
//     height: R((W - PAD * 2 - 12 * 3) / 4),
//     borderRadius: 12,
//   },
//   dropdown: {
//     marginTop: 8,
//     height: 44,
//     borderRadius: 22,
//     borderWidth: 1,
//     borderColor: "#E5E5E5",
//     backgroundColor: "#FFFFFF",
//     paddingHorizontal: 16,
//     alignItems: "center",
//     flexDirection: "row",
//     justifyContent: "space-between",
//   },
//   dropdownText: {
//     fontSize: 13.5,
//     color: "#4B4B4B",
//   },
//   bottomBar: {
//     marginTop: 18,
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//     padding: 12,
//     borderRadius: 22,
//     backgroundColor: "#FFE6DF",
//     marginBottom: 3,
//   },
//   pricePill: {
//     backgroundColor: ORANGE,
//     borderRadius: 18,
//     paddingHorizontal: 18,
//     height: 42,
//     alignItems: "center",
//     justifyContent: "center",
//     shadowColor: "#000",
//     shadowOpacity: 0.12,
//     shadowRadius: 6,
//     shadowOffset: { width: 0, height: 2 },
//     elevation: 2,
//   },
//   priceText: {
//     color: "#FFFFFF",
//     fontSize: 16,
//     fontWeight: "800",
//   },
//   stepper: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#FFFFFF",
//     borderRadius: 18,
//     height: 42,
//     paddingHorizontal: 12,
//     borderWidth: 1,
//     borderColor: "#F0D0C8",
//   },
//   stepBtn: {
//     width: 36,
//     height: 32,
//     borderRadius: 16,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   stepBtnText: {
//     fontSize: 18,
//     fontWeight: "800",
//     color: ORANGE_DARK,
//   },
//   qtyText: {
//     fontSize: 16,
//     fontWeight: "700",
//     color: TEXT,
//     paddingHorizontal: 12,
//   },
//   cartBtn: {
//     width: 42,
//     height: 40,
//     borderRadius: 21,
//     alignItems: "center",
//     justifyContent: "center",
//     backgroundColor: ORANGE_DARK,
//   },
// });





import React, { useState, useEffect, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageBackground,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  ScrollView,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import { CartContext } from "../../component/CartContext";
import { WishlistContext } from "../../component/WishlistContext"; 

const { width: W, height: H } = Dimensions.get("window");
const PAD = 16;
const R = (n) => Math.round(n);

const IMAGES = {
  cover: require("../../component/assets/jollof_rice.jpg"),
  avatar1: require("../../component/assets/Common/avatar1.png"),
  avatar2: require("../../component/assets/Common/avatar2.png"),
  ing1: require("../../component/assets/Common/ing_rice.png"),
  ing2: require("../../component/assets/Common/ing_oil.png"),
  ing3: require("../../component/assets/Common/ing_garlic.png"),
  ing4: require("../../component/assets/Common/ing_carrot.png"),
};

export default function JollofRice() {
  const { cartItems, addToCart, updateQuantity } = useContext(CartContext);
  // --- 2. Get wishlist functions from context ---
  const { addToWishlist, removeFromWishlist, isInWishlist, wishlistItems } =
    useContext(WishlistContext);

  const navigation = useNavigation();

  const product = { id: "jollofrice1", name: "Jollof Rice", price: 100 };

  const [qty, setQty] = useState(1);
  const [inWishlist, setInWishlist] = useState(false); // --- 3. State for wishlist status ---

  // Sync quantity with cart
  useEffect(() => {
    const item = cartItems?.find((i) => i.id === product.id);
    setQty(item ? item.quantity : 1);
  }, [cartItems]);

  // --- 4. Sync wishlist state ---
  useEffect(() => {
    setInWishlist(isInWishlist(product.id));
  }, [wishlistItems, isInWishlist]);

  // Handlers for quantity
  const handleIncrease = () => {
    const newQty = qty + 1;
    setQty(newQty);
    if (cartItems.find((i) => i.id === product.id)) {
      updateQuantity(product.id, newQty);
    }
  };

  const handleDecrease = () => {
    const newQty = Math.max(1, qty - 1);
    setQty(newQty);
    if (cartItems.find((i) => i.id === product.id)) {
      updateQuantity(product.id, newQty);
    }
  };

  const handleAddToCart = () => {
    const existing = cartItems.find((i) => i.id === product.id);
    if (existing) {
      updateQuantity(product.id, qty);
    } else {
      addToCart({ ...product, quantity: qty });
    }
    navigation.navigate("CartScreen");
  };

  // --- 5. Handler to toggle wishlist status ---
  const handleToggleWishlist = () => {
    const productWithImage = { ...product, image: IMAGES.cover, screenName: "JollofRice" };

    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(productWithImage);
    }
  };

  return (
    <ScrollView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ImageBackground
        source={IMAGES.cover}
        resizeMode="cover"
        style={styles.hero}
        imageStyle={styles.heroImg}
      >
        <View style={styles.titlePill}>
          <Text style={styles.titlePillText}>{product.name}</Text>
        </View>
      </ImageBackground>

      <View style={styles.sheet}>
        <View style={styles.ratingPill}>
          <View style={styles.avatars}>
            <Image source={IMAGES.avatar1} style={[styles.avatar, { zIndex: 2 }]} />
            <Image source={IMAGES.avatar2} style={[styles.avatar, styles.avatarOverlap]} />
          </View>
          <Text style={styles.ratingText}>4.5</Text>
          <Ionicons name="star" size={14} color="#FF8A00" style={{ marginLeft: 4 }} />
        </View>

        {/* --- 6. Update Heart button to be dynamic --- */}
        <TouchableOpacity style={styles.heartBtn} onPress={handleToggleWishlist}>
          <Ionicons
            name={inWishlist ? "heart" : "heart-outline"}
            size={22}
            color={inWishlist ? "#FF4C4C" : "#FF8A7A"}
          />
        </TouchableOpacity>

        <View style={styles.row}>
          <View style={styles.colLeft}>
            <Text style={styles.h1}>Description</Text>
            <Text style={styles.desc}>
              Our Jollof Rice Is Made From{"\n"}
              The Finest Ingredients And{"\n"}
              Veggies. Every Single Dish Is{"\n"}
              Made With Fresh Vegetables.{"\n"}
              Each Plate Is Served With Our{"\n"}
              Signature Chicken And A Free
            </Text>
          </View>

          <View style={styles.colRight}>
            <Text style={styles.reviewsHeading}>Latest Reviews</Text>
            <View style={styles.reviewBlock}>
              <View style={styles.hr} />
              <Text style={styles.revSmall}>Sarah Otlu</Text>
              <Text style={styles.revTiny}>Great Meal but delivery wasn’t fast</Text>
              <View style={styles.starsRow}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Ionicons
                    key={i}
                    name={i < 4 ? "star" : "star-outline"}
                    size={12}
                    color="#FF8A00"
                    style={{ marginRight: 2 }}
                  />
                ))}
              </View>

              <View style={[styles.hr, { marginTop: 10 }]} />
              <Text style={styles.revSmall}>James Alto</Text>
              <Text style={styles.revTiny}>Awesome as always!!!</Text>
              <View style={styles.starsRow}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Ionicons
                    key={i}
                    name={"star"}
                    size={12}
                    color="#FF8A00"
                    style={{ marginRight: 2 }}
                  />
                ))}
              </View>
            </View>
          </View>
        </View>

        <Text style={[styles.h1, { marginTop: 10 }]}>Ingredients</Text>
        <View style={styles.ingRow}>
          {[IMAGES.ing1, IMAGES.ing2, IMAGES.ing3, IMAGES.ing4].map((src, idx) => (
            <Image key={idx} source={src} style={styles.ingImg} />
          ))}
        </View>

        <Text style={[styles.h1, { marginTop: 18 }]}>Additions</Text>
        <TouchableOpacity style={styles.dropdown}>
          <Text style={styles.dropdownText}>Meat</Text>
          <Ionicons name="chevron-down" size={18} color="#6B6B6B" />
        </TouchableOpacity>

        <View style={styles.bottomBar}>
          <View style={styles.pricePill}>
            <Text style={styles.priceText}>₦{product.price * qty}</Text>
          </View>
          <View style={styles.stepper}>
            <TouchableOpacity style={styles.stepBtn} onPress={handleDecrease}>
              <Text style={styles.stepBtnText}>-</Text>
            </TouchableOpacity>
            <Text style={styles.qtyText}>{qty}</Text>
            <TouchableOpacity style={styles.stepBtn} onPress={handleIncrease}>
              <Text style={styles.stepBtnText}>+</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.cartBtn} onPress={handleAddToCart}>
            <Ionicons name="bag-outline" size={22} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

// Styles remain exactly the same
const ORANGE = "#FF7E6B";
const ORANGE_DARK = "#FF6C56";
const TEXT = "#2B2B2B";
const MUTED = "#7D7D7D";

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  hero: {
    width: W,
    height: R(H * 0.46),
    justifyContent: "flex-start",
    alignItems: "flex-end",
    paddingTop: PAD,
  },
  heroImg: {
    width: "100%",
    height: "100%",
  },
  titlePill: {
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 22,
  },
  titlePillText: {
    fontSize: 16,
    fontWeight: "700",
    color: TEXT,
  },
  sheet: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    marginTop: -R(30),
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: PAD,
    paddingTop: R(26),
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: -2 },
    elevation: 4,
  },
  ratingPill: {
    position: "absolute",
    left: PAD,
    top: -R(18),
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingHorizontal: 10,
    height: 36,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  avatars: { flexDirection: "row", marginRight: 8 },
  avatar: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  avatarOverlap: {
    marginLeft: -8,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: "700",
    color: TEXT,
  },
  heartBtn: {
    position: "absolute",
    right: PAD,
    top: -R(18),
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#FFD1C8",
    backgroundColor: "#FFF6F3",
    alignItems: "center",
    justifyContent: "center",
  },
  row: {
    flexDirection: "row",
    marginTop: 6,
  },
  colLeft: {
    flex: 1,
    paddingRight: 8,
  },
  colRight: {
    width: R(140),
    alignItems: "flex-start",
  },
  h1: {
    fontSize: 18,
    fontWeight: "800",
    color: TEXT,
    marginBottom: 8,
  },
  desc: {
    fontSize: 14,
    lineHeight: 18,
    color: MUTED,
  },
  reviewsHeading: {
    fontSize: 13,
    fontWeight: "700",
    color: "#444",
    alignSelf: "flex-end",
    marginBottom: 8,
  },
  reviewBlock: {
    width: "100%",
  },
  hr: {
    height: 1,
    backgroundColor: "#E6E6E6",
    marginBottom: 6,
  },
  revSmall: {
    fontSize: 12,
    color: "#333",
    fontWeight: "700",
  },
  revTiny: {
    fontSize: 9.5,
    color: "#666",
    marginBottom: 4,
  },
  starsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  ingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
    columnGap: 12,
  },
  ingImg: {
    width: R((W - PAD * 2 - 12 * 3) / 4),
    height: R((W - PAD * 2 - 12 * 3) / 4),
    borderRadius: 12,
  },
  dropdown: {
    marginTop: 8,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#E5E5E5",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  dropdownText: {
    fontSize: 13.5,
    color: "#4B4B4B",
  },
  bottomBar: {
    marginTop: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 12,
    borderRadius: 22,
    backgroundColor: "#FFE6DF",
    marginBottom: 3,
  },
  pricePill: {
    backgroundColor: ORANGE,
    borderRadius: 18,
    paddingHorizontal: 18,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  priceText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
  stepper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    height: 42,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#F0D0C8",
  },
  stepBtn: {
    width: 36,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  stepBtnText: {
    fontSize: 18,
    fontWeight: "800",
    color: ORANGE_DARK,
  },
  qtyText: {
    fontSize: 16,
    fontWeight: "700",
    color: TEXT,
    paddingHorizontal: 12,
  },
  cartBtn: {
    width: 42,
    height: 40,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: ORANGE_DARK,
  },
});