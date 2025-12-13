// import React, { useState, useEffect, useContext } from "react";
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
// import { useNavigation } from "@react-navigation/native";
// import { CartContext } from "../component/CartContext";
// import { WishlistContext } from "../component/WishlistContext";

// const { width: W, height: H } = Dimensions.get("window");
// const PAD = 16;
// const R = (n) => Math.round(n);

// // --- PLACEHOLDER ASSETS FOR AVATARS (Since they are not in the API response) ---
// const PLACEHOLDERS = {
//   avatar1: { uri: "https://via.placeholder.com/22/FF7E6B/FFFFFF?text=A" }, // Replace with actual asset URIs if available
//   avatar2: { uri: "https://via.placeholder.com/22/FF6C56/FFFFFF?text=B" }, // Replace with actual asset URIs if available
// };
// // --------------------------------------------------------------------------------

// export default function SingleProduct({ route }) {
//   const { product } = route.params;

//   const navigation = useNavigation();
//   const { cartItems, addToCart, updateQuantity } = useContext(CartContext);
//   const { addToWishlist, removeFromWishlist, isInWishlist, wishlistItems } =
//     useContext(WishlistContext);

//   // product fields from backend
//   const p = product;

//   // Use optional chaining just in case p is undefined, though it shouldn't be
//   const productId = p?._id;

//   const [qty, setQty] = useState(1);
//   const [inWishlist, setInWishlist] = useState(false);

//   // Sync quantity with cart and handle direct quantity update on stepper change
//   useEffect(() => {
//     const item = cartItems?.find((i) => i.id === productId);
//     setQty(item ? item.quantity : 1);
//   }, [cartItems, productId]);

//   // Sync wishlist state
//   useEffect(() => {
//     setInWishlist(isInWishlist(productId));
//   }, [wishlistItems, isInWishlist, productId]);

//   // Calculate average rating
//   const avgRating = (() => {
//     const r = p?.reviews || [];
//     if (!r.length) return 4.7; // Fallback to 4.7 if no reviews (as in BeefBurger.js)
//     const sum = r.reduce((s, it) => s + (it.rating || 0), 0);
//     return Math.round((sum / r.length) * 10) / 10;
//   })();

//   // Prepare ingredient URIs
//   const ingredientUris = (p?.ingredients || []).map((img) => ({ uri: img }));

//   // Quantity handlers
//   const handleIncrease = () => {
//     const newQty = qty + 1;
//     setQty(newQty);
//     if (cartItems.find((i) => i.id === productId)) {
//       updateQuantity(productId, newQty);
//     }
//   };

//   const handleDecrease = () => {
//     const newQty = Math.max(1, qty - 1);
//     setQty(newQty);
//     if (cartItems.find((i) => i.id === productId)) {
//       updateQuantity(productId, newQty);
//     }
//   };

//   const handleAddToCart = () => {
//     const existing = cartItems.find((i) => i.id === productId);
//     if (existing) {
//       // If item already exists, only quantity state is updated by Stepper,
//       // but to ensure cart update happens even if user didn't use stepper
//       updateQuantity(productId, qty);
//     } else {
//       addToCart({
//         id: productId,
//         name: p.title,
//         price: p.price,
//         image: p.mainImage,
//         quantity: qty,
//       });
//     }

//     navigation.navigate("CartScreen");
//   };

//   const handleToggleWishlist = () => {
//     if (inWishlist) {
//       removeFromWishlist(productId);
//     } else {
//       addToWishlist({
//         id: productId,
//         name: p.title,
//         price: p.price,
//         image: p.mainImage,
//         screenName: "SingleProduct",
//       });
//     }
//   };

//   const firstAddition =
//     p?.additions && p.additions.length ? p.additions[0] : "Choose";

//   const reviewsToShow = (p?.reviews || []).slice(0, 2); // Show max 2 reviews

//   return (
//     <ScrollView style={styles.safe}>
//       <StatusBar barStyle="dark-content" />

//       {/* Product Image */}
//       <ImageBackground
//         source={{ uri: p?.mainImage }}
//         resizeMode="cover"
//         style={styles.hero}
//         imageStyle={styles.heroImg}
//       >
//         <View style={styles.titlePill}>
//           <Text style={styles.titlePillText}>{p?.title}</Text>
//         </View>
//       </ImageBackground>

//       <View style={styles.sheet}>
//         {/* Rating Pill with Avatars (BeefBurger UI) */}
//         <View style={styles.ratingPill}>
//           <View style={styles.avatars}>
//             <Image source={PLACEHOLDERS.avatar1} style={[styles.avatar, { zIndex: 2 }]} />
//             <Image source={PLACEHOLDERS.avatar2} style={[styles.avatar, styles.avatarOverlap]} />
//           </View>
//           <Text style={styles.ratingText}>{avgRating}</Text>
//           <Ionicons name="star" size={14} color="#FF8A00" style={{ marginLeft: 4 }} />
//         </View>

//         {/* Wishlist Heart */}
//         <TouchableOpacity style={styles.heartBtn} onPress={handleToggleWishlist}>
//           <Ionicons
//             name={inWishlist ? "heart" : "heart-outline"}
//             size={22}
//             color={inWishlist ? "#FF4C4C" : "#FF8A7A"}
//           />
//         </TouchableOpacity>

//         {/* Description & Reviews Row (BeefBurger UI) */}
//         <View style={styles.row}>
//           <View style={styles.colLeft}>
//             <Text style={styles.h1}>Description</Text>
//             <Text style={styles.desc}>
//               {p?.description || "Description not available."}
//             </Text>
//           </View>

//           <View style={styles.colRight}>
//             <Text style={styles.reviewsHeading}>Latest Reviews</Text>
//             <View style={styles.reviewBlock}>
              
//               {reviewsToShow.length > 0 ? (
//                 reviewsToShow.map((review, index) => (
//                   <View key={review._id || index}>
//                     <View style={styles.hr} />
//                     <Text style={styles.revSmall}>{review.name || "Customer"}</Text>
//                     <Text style={styles.revTiny}>
//                       {review.text || "No text provided."}
//                     </Text>
//                     <View style={styles.starsRow}>
//                       {Array.from({ length: 5 }).map((_, i) => (
//                         <Ionicons
//                           key={i}
//                           name={i < (review.rating || 0) ? "star" : "star-outline"}
//                           size={12}
//                           color="#FF8A00"
//                           style={{ marginRight: 2 }}
//                         />
//                       ))}
//                     </View>
//                   </View>
//                 ))
//               ) : (
//                 <Text style={styles.revTiny}>No recent reviews.</Text>
//               )}
//             </View>
//           </View>
//         </View>

//         {/* Ingredients */}
//         <Text style={[styles.h1, { marginTop: 10 }]}>Ingredients</Text>

//         <View style={styles.ingRow}>
//           {ingredientUris.map((src, idx) => (
//             <Image key={idx} source={src} style={styles.ingImg} />
//           ))}
//         </View>

//         {/* Additions */}
//         <Text style={[styles.h1, { marginTop: 18 }]}>Additions</Text>

//         <TouchableOpacity style={styles.dropdown}>
//           <Text style={styles.dropdownText}>{firstAddition}</Text>
//           <Ionicons name="chevron-down" size={18} color="#6B6B6B" />
//         </TouchableOpacity>

//         {/* Bottom Bar */}
//         <View style={styles.bottomBar}>
//           <View style={styles.pricePill}>
//             <Text style={styles.priceText}>₦{(p?.price || 0) * qty}</Text>
//           </View>

//           <View style={styles.stepper}>
//             <TouchableOpacity style={styles.stepBtn} onPress={handleDecrease}>
//               <Text style={styles.stepBtnText}>-</Text>
//             </TouchableOpacity>

//             <Text style={styles.qtyText}>{qty}</Text>

//             <TouchableOpacity style={styles.stepBtn} onPress={handleIncrease}>
//               <Text style={styles.stepBtnText}>+</Text>
//             </TouchableOpacity>
//           </View>

//           <TouchableOpacity style={styles.cartBtn} onPress={handleAddToCart}>
//             <Ionicons name="bag-outline" size={22} color="#FFFFFF" />
//           </TouchableOpacity>
//         </View>
//       </View>
//     </ScrollView>
//   );
// }

// // === STYLES (Merged and Corrected) ===
// const ORANGE = "#FF7E6B";
// const ORANGE_DARK = "#FF6C56";
// const TEXT = "#2B2B2B";
// const MUTED = "#7D7D7D";

// const styles = StyleSheet.create({
//   safe: { flex: 1, backgroundColor: "#FFFFFF" },
//   hero: { width: W, height: R(H * 0.46), justifyContent: "flex-start", alignItems: "flex-end", paddingTop: PAD },
//   heroImg: { width: "100%", height: "100%" },
//   titlePill: { backgroundColor: "rgba(255,255,255,0.9)", borderWidth: 1, borderColor: "#FFFFFF", paddingHorizontal: 16, paddingVertical: 8, borderRadius: 22 },
//   titlePillText: { fontSize: 16, fontWeight: "700", color: TEXT },
  
//   // Sheet with shadows and adjusted top margin from BeefBurger.js
//   sheet: { flex: 1, backgroundColor: "#FFFFFF", marginTop: -R(30), borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingHorizontal: PAD, paddingTop: R(26), shadowColor: "#000", shadowOpacity: 0.08, shadowRadius: 8, shadowOffset: { width: 0, height: -2 }, elevation: 4 },
  
//   // Rating Pill with shadows and avatar support from BeefBurger.js
//   ratingPill: { position: "absolute", left: PAD, top: -R(18), flexDirection: "row", alignItems: "center", backgroundColor: "#FFFFFF", borderRadius: 18, paddingHorizontal: 10, height: 36, shadowColor: "#000", shadowOpacity: 0.08, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 3 },
//   avatars: { flexDirection: "row", marginRight: 8 },
//   avatar: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: "#FFFFFF" },
//   avatarOverlap: { marginLeft: -8 },
//   ratingText: { fontSize: 14, fontWeight: "700", color: TEXT },

//   // Wishlist button from BeefBurger.js
//   heartBtn: { position: "absolute", right: PAD, top: -R(18), width: 36, height: 36, borderRadius: 18, borderWidth: 1, borderColor: "#FFD1C8", backgroundColor: "#FFF6F3", alignItems: "center", justifyContent: "center" },
  
//   // Description and Reviews Layout (BeefBurger UI)
//   row: { flexDirection: "row", marginTop: 6 },
//   colLeft: { flex: 1, paddingRight: 8 },
//   colRight: { width: R(140), alignItems: "flex-start" },
//   h1: { fontSize: 18, fontWeight: "800", color: TEXT, marginBottom: 8 },
//   desc: { fontSize: 14, lineHeight: 18, color: MUTED }, // Added lineHeight for better multi-line readability
//   reviewsHeading: { fontSize: 13, fontWeight: "700", color: "#444", alignSelf: "flex-end", marginBottom: 8 },
//   reviewBlock: { width: "100%" },
//   hr: { height: 1, backgroundColor: "#E6E6E6", marginBottom: 6 },
//   revSmall: { fontSize: 12, color: "#333", fontWeight: "700" },
//   revTiny: { fontSize: 9.5, color: "#666", marginBottom: 4 },
//   starsRow: { flexDirection: "row", alignItems: "center", marginBottom: 6 },
  
//   // Ingredients Sizing (Corrected for perfect fit like BeefBurger.js)
//   ingRow: { flexDirection: "row", alignItems: "center", marginTop: 6, columnGap: 12 },
//   ingImg: { width: R((W - PAD * 2 - 12 * 3) / 4), height: R((W - PAD * 2 - 12 * 3) / 4), borderRadius: 12 },
  
//   // Dropdown
//   dropdown: { marginTop: 8, height: 44, borderRadius: 22, borderWidth: 1, borderColor: "#E5E5E5", backgroundColor: "#FFFFFF", paddingHorizontal: 16, alignItems: "center", flexDirection: "row", justifyContent: "space-between" },
//   dropdownText: { fontSize: 13.5, color: "#4B4B4B" },
  
//   // Bottom Bar with shadows (BeefBurger UI)
//   bottomBar: { marginTop: 18, flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 12, borderRadius: 22, backgroundColor: "#FFE6DF", marginBottom: 3 },
//   pricePill: { backgroundColor: ORANGE, borderRadius: 18, paddingHorizontal: 18, height: 42, alignItems: "center", justifyContent: "center", shadowColor: "#000", shadowOpacity: 0.12, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
//   priceText: { color: "#FFFFFF", fontSize: 16, fontWeight: "800" },
//   stepper: { flexDirection: "row", alignItems: "center", backgroundColor: "#FFFFFF", borderRadius: 18, height: 42, paddingHorizontal: 12, borderWidth: 1, borderColor: "#F0D0C8" },
//   stepBtn: { width: 36, height: 32, borderRadius: 16, alignItems: "center", justifyContent: "center" },
//   stepBtnText: { fontSize: 18, fontWeight: "800", color: ORANGE_DARK },
//   qtyText: { fontSize: 16, fontWeight: "700", color: TEXT, paddingHorizontal: 12 },
//   cartBtn: { width: 42, height: 40, borderRadius: 21, alignItems: "center", justifyContent: "center", backgroundColor: ORANGE_DARK },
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
  Alert, // Used for dropdown simulation
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import { CartContext } from "../component/CartContext";
import { WishlistContext } from "../component/WishlistContext";

const { width: W, height: H } = Dimensions.get("window");
const PAD = 16;
const R = (n) => Math.round(n);

export default function SingleProduct({ route }) {
  const { product } = route.params;

  const navigation = useNavigation();
  const { cartItems, addToCart, updateQuantity } = useContext(CartContext);
  const { addToWishlist, removeFromWishlist, isInWishlist, wishlistItems } =
    useContext(WishlistContext);

  const p = product;
  const productId = p?._id;

  // --- AVATAR IMAGE LOGIC: Using the first two 'banner' images as avatars ---
  const AVATAR_IMAGES = {
    avatar1: { uri: p?.images?.[0]?.url || "https://i.imgur.com/8Q9K1dC.png" },
    avatar2: { uri: p?.images?.[1]?.url || "https://i.imgur.com/fMv7vjY.png" },
  };
  // --------------------------------------------------------------------------

  const [qty, setQty] = useState(1);
  // State for the selected addition
  const [selectedAddition, setSelectedAddition] = useState(null);
  const [inWishlist, setInWishlist] = useState(false);

  // Initialize selected addition based on API data
  useEffect(() => {
    if (p?.additions?.length > 0) {
      setSelectedAddition(p.additions[0]);
    }
  }, [p?.additions]);

  useEffect(() => {
    const item = cartItems?.find((i) => i.id === productId);
    setQty(item ? item.quantity : 1);
  }, [cartItems, productId]);

  useEffect(() => {
    setInWishlist(isInWishlist(productId));
  }, [wishlistItems, isInWishlist, productId]);

  const avgRating = (() => {
    const r = p?.reviews || [];
    if (!r.length) return 4.7;
    const sum = r.reduce((s, it) => s + (it.rating || 0), 0);
    return Math.round((sum / r.length) * 10) / 10;
  })();

  const ingredientUris = (p?.ingredients || []).map((img) => ({ uri: img }));

  const handleIncrease = () => {
    const newQty = qty + 1;
    setQty(newQty);
    if (cartItems.find((i) => i.id === productId)) {
      updateQuantity(productId, newQty);
    }
  };

  const handleDecrease = () => {
    const newQty = Math.max(1, qty - 1);
    setQty(newQty);
    if (cartItems.find((i) => i.id === productId)) {
      updateQuantity(productId, newQty);
    }
  };

  const handleAddToCart = () => {
    // Note: You might want to update the cart item to include the selectedAddition here
    // For simplicity, we only pass the product base details.
    const existing = cartItems.find((i) => i.id === productId);
    if (existing) {
      updateQuantity(productId, qty);
    } else {
      addToCart({
        id: productId,
        name: p.title,
        price: p.price,
        image: p.mainImage,
        quantity: qty,
        selectedAddition: selectedAddition, // Include addition in cart item
      });
    }
    navigation.navigate("CartScreen");
  };

  const handleToggleWishlist = () => {
    if (inWishlist) {
      removeFromWishlist(productId);
    } else {
      addToWishlist({
        id: productId,
        name: p.title,
        price: p.price,
        image: p.mainImage,
        screenName: "SingleProduct",
      });
    }
  };

  // --- DROPDOWN LOGIC: Using Alert for selection ---
  const handleDropdownPress = () => {
    const additions = p?.additions || [];
    if (additions.length === 0) {
      Alert.alert("Additions", "No additions available for this product.");
      return;
    }

    const options = additions.map(item => ({
      text: item,
      onPress: () => setSelectedAddition(item),
    }));

    // Add a Cancel option
    options.push({ text: "Cancel", style: "cancel" });

    Alert.alert(
      "Choose Addition",
      "Select an extra item for your order:",
      options
    );
  };
  // ----------------------------------------------------

  // Display the currently selected addition, or "Choose" if none are available
  const displayAddition = selectedAddition || (p?.additions?.length ? p.additions[0] : "Choose");

  const reviewsToShow = (p?.reviews || []).slice(0, 2);

  return (
    <ScrollView style={styles.safe} contentContainerStyle={styles.contentContainer}>
      <StatusBar barStyle="dark-content" />

      {/* Product Image */}
      <ImageBackground
        source={{ uri: p?.mainImage }}
        resizeMode="cover"
        style={styles.hero}
        imageStyle={styles.heroImg}
      >
        <View style={styles.titlePill}>
          <Text style={styles.titlePillText}>{p?.title}</Text>
        </View>
      </ImageBackground>

      <View style={styles.sheet}>
        {/* Rating Pill with Avatars (BeefBurger UI) */}
        <View style={styles.ratingPill}>
          <View style={styles.avatars}>
            {/* Using banner images as avatars */}
            <Image source={AVATAR_IMAGES.avatar1} style={[styles.avatar, { zIndex: 2 }]} />
            <Image source={AVATAR_IMAGES.avatar2} style={[styles.avatar, styles.avatarOverlap]} />
          </View>
          <Text style={styles.ratingText}>{avgRating}</Text>
          <Ionicons name="star" size={14} color="#FF8A00" style={{ marginLeft: 4 }} />
        </View>

        {/* Wishlist Heart */}
        <TouchableOpacity style={styles.heartBtn} onPress={handleToggleWishlist}>
          <Ionicons
            name={inWishlist ? "heart" : "heart-outline"}
            size={22}
            color={inWishlist ? "#FF4C4C" : "#FF8A7A"}
          />
        </TouchableOpacity>

        {/* Description & Reviews Row (BeefBurger UI) */}
        <View style={styles.row}>
          <View style={styles.colLeft}>
            <Text style={styles.h1}>Description</Text>
            <Text style={styles.desc}>
              {p?.description || "Description not available."}
            </Text>
          </View>

          <View style={styles.colRight}>
            <Text style={styles.reviewsHeading}>Latest Reviews</Text>
            <View style={styles.reviewBlock}>
              
              {reviewsToShow.length > 0 ? (
                reviewsToShow.map((review, index) => (
                  <View key={review._id || index}>
                    <View style={styles.hr} />
                    <Text style={styles.revSmall}>{review.name || "Customer"}</Text>
                    <Text style={styles.revTiny}>
                      {review.text || "No text provided."}
                    </Text>
                    <View style={styles.starsRow}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Ionicons
                          key={i}
                          name={i < (review.rating || 0) ? "star" : "star-outline"}
                          size={12}
                          color="#FF8A00"
                          style={{ marginRight: 2 }}
                        />
                      ))}
                    </View>
                  </View>
                ))
              ) : (
                <Text style={styles.revTiny}>No recent reviews.</Text>
              )}
            </View>
          </View>
        </View>

        {/* Ingredients */}
        <Text style={[styles.h1, { marginTop: 10 }]}>Ingredients</Text>

        <View style={styles.ingRow}>
          {ingredientUris.map((src, idx) => (
            <Image key={idx} source={src} style={styles.ingImg} />
          ))}
        </View>

        {/* Additions */}
        <Text style={[styles.h1, { marginTop: 18 }]}>Additions</Text>

        {/* Dropdown with simulated press action */}
        <TouchableOpacity style={styles.dropdown} onPress={handleDropdownPress}>
          <Text style={styles.dropdownText}>{displayAddition}</Text>
          <Ionicons name="chevron-down" size={18} color="#6B6B6B" />
        </TouchableOpacity>

        {/* Bottom Bar */}
        <View style={styles.bottomBar}>
          <View style={styles.pricePill}>
            <Text style={styles.priceText}>₦{(p?.price || 0) * qty}</Text>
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

// === STYLES (Finalized for BeefBurger match) ===
const ORANGE = "#FF7E6B";
const ORANGE_DARK = "#FF6C56";
const TEXT = "#2B2B2B";
const MUTED = "#7D7D7D";

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#FFFFFF" },
  contentContainer: { paddingBottom: 20 },
  hero: { width: W, height: R(H * 0.46), justifyContent: "flex-start", alignItems: "flex-end", paddingTop: PAD },
  heroImg: { width: "100%", height: "100%" },
  titlePill: { backgroundColor: "rgba(255,255,255,0.9)", borderWidth: 1, borderColor: "#FFFFFF", paddingHorizontal: 16, paddingVertical: 8, borderRadius: 22 },
  titlePillText: { fontSize: 16, fontWeight: "700", color: TEXT },
  
  // Sheet with shadows and adjusted top margin from BeefBurger.js
  sheet: { flex: 1, backgroundColor: "#FFFFFF", marginTop: -R(30), borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingHorizontal: PAD, paddingTop: R(26), shadowColor: "#000", shadowOpacity: 0.08, shadowRadius: 8, shadowOffset: { width: 0, height: -2 }, elevation: 4, marginBottom: 20 },
  
  // Rating Pill with shadows and avatar support from BeefBurger.js
  ratingPill: { position: "absolute", left: PAD, top: -R(18), flexDirection: "row", alignItems: "center", backgroundColor: "#FFFFFF", borderRadius: 18, paddingHorizontal: 10, height: 36, shadowColor: "#000", shadowOpacity: 0.08, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 3 },
  avatars: { flexDirection: "row", marginRight: 8 },
  avatar: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: "#FFFFFF" },
  avatarOverlap: { marginLeft: -8 },
  ratingText: { fontSize: 14, fontWeight: "700", color: TEXT },

  // Wishlist button from BeefBurger.js
  heartBtn: { position: "absolute", right: PAD, top: -R(18), width: 36, height: 36, borderRadius: 18, borderWidth: 1, borderColor: "#FFD1C8", backgroundColor: "#FFF6F3", alignItems: "center", justifyContent: "center" },
  
  // Description and Reviews Layout (BeefBurger UI)
  row: { flexDirection: "row", marginTop: 6 },
  colLeft: { flex: 1, paddingRight: 8 },
  colRight: { width: R(140), alignItems: "flex-start" },
  h1: { fontSize: 18, fontWeight: "800", color: TEXT, marginBottom: 8 },
  desc: { fontSize: 14, lineHeight: 18, color: MUTED },
  reviewsHeading: { fontSize: 13, fontWeight: "700", color: "#444", alignSelf: "flex-end", marginBottom: 8 },
  reviewBlock: { width: "100%" },
  hr: { height: 1, backgroundColor: "#E6E6E6", marginBottom: 6 },
  revSmall: { fontSize: 12, color: "#333", fontWeight: "700" },
  revTiny: { fontSize: 9.5, color: "#666", marginBottom: 4 },
  starsRow: { flexDirection: "row", alignItems: "center", marginBottom: 6 },
  
  // Ingredients Sizing (Corrected for perfect fit like BeefBurger.js)
  ingRow: { flexDirection: "row", alignItems: "center", marginTop: 6, columnGap: 12 },
  ingImg: { width: R((W - PAD * 2 - 12 * 3) / 4), height: R((W - PAD * 2 - 12 * 3) / 4), borderRadius: 12 },
  
  // Dropdown
  dropdown: { marginTop: 8, height: 44, borderRadius: 22, borderWidth: 1, borderColor: "#E5E5E5", backgroundColor: "#FFFFFF", paddingHorizontal: 16, alignItems: "center", flexDirection: "row", justifyContent: "space-between" },
  dropdownText: { fontSize: 13.5, color: "#4B4B4B" },
  
  // Bottom Bar with shadows (BeefBurger UI)
  bottomBar: { marginTop: 18, flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 12, borderRadius: 22, backgroundColor: "#FFE6DF", marginBottom: 3 },
  pricePill: { backgroundColor: ORANGE, borderRadius: 18, paddingHorizontal: 18, height: 42, alignItems: "center", justifyContent: "center", shadowColor: "#000", shadowOpacity: 0.12, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  priceText: { color: "#FFFFFF", fontSize: 16, fontWeight: "800" },
  stepper: { flexDirection: "row", alignItems: "center", backgroundColor: "#FFFFFF", borderRadius: 18, height: 42, paddingHorizontal: 12, borderWidth: 1, borderColor: "#F0D0C8" },
  stepBtn: { width: 36, height: 32, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  stepBtnText: { fontSize: 18, fontWeight: "800", color: ORANGE_DARK },
  qtyText: { fontSize: 16, fontWeight: "700", color: TEXT, paddingHorizontal: 12 },
  cartBtn: { width: 42, height: 40, borderRadius: 21, alignItems: "center", justifyContent: "center", backgroundColor: ORANGE_DARK },
});