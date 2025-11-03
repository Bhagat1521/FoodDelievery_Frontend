// import React from 'react'
// import { View, Text, StyleSheet, Image, TouchableOpacity , ScrollView} from 'react-native'
// const WishList = () => {
//     const item = [{
//         "userId": 1,
//         "id": 1,
//         "title": "Fried Rice",
//         "image": require('../component/assets/Fried/fried_rice.jpg'),
//         "body": "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto"
//     },
//     {
//         "userId": 1,
//         "id": 1,
//         "title": "Cheese Burger",
//         "image": require('../component/assets/Fried/fried_rice.jpg'),
//         "body": "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto"
//     },
//     ]


//     return (
//         <ScrollView contentContainerStyle={{ paddingVertical: 20 }}>
//             {item.map((item)=>(
//                 <View key = {item.id} style={Styles.card}>
//                     <View style={Styles.imge}>
//                 <Image source={item.image}
//                     style={Styles.img}
//                     resizeMode='contain' />
//             </View>
//             <View style={Styles.txt}>
//                 <Text style={Styles.title}>{item.title}</Text>
//                 <TouchableOpacity>
//                     <View style={Styles.removebtn}>
//                         <Text style={Styles.remBtn}>Remove</Text>
//                     </View>
//                 </TouchableOpacity>
//             </View>
//             <TouchableOpacity>
//                 <View style={Styles.btn}>
//                     <Text style={Styles.Buybtn}>Buy Now</Text>
//                 </View>
//             </TouchableOpacity>
//             </View >
//             ))

//             }










//         </ScrollView>

//     )
// }

// const Styles = StyleSheet.create({
//     card: {
//         minHeight: 180,
//         backgroundColor: '#f9dbd3ff',
//         marginVertical: 25,
//         marginHorizontal: 10,
//         borderRadius: 18,
//     },
//     img: {
//         height: 100,
//         width: 100,
//         borderRadius: 50,
//         marginHorizontal: 15,
//     },
//     imge: {
//         flex: 1,
//     },
//     txt: {
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         marginLeft: 20,
//     },
//     title: {
//         fontSize: 20,
//     },
//     btn: {
//         marginRight: 250,
//         marginLeft: 10,
//         marginBottom: 15,
//         backgroundColor: '#FF785B',
//         padding: 10,
//         borderRadius: 50,
//     },
//     Buybtn: {
//         textAlign: 'center',
//         padding: 7,
//     },
//     removebtn: {
//         backgroundColor: '#FF785B',
//         paddingHorizontal: 25,
//         paddingVertical: 15,
//         borderRadius: 50,
//         marginRight: 15,
//     }
// })

// export default WishList


import React, { useContext } from "react";
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    Image,
} from "react-native";
import { WishlistContext } from "./WishlistContext";
import { useNavigation } from "@react-navigation/native";
import Ionicons from "react-native-vector-icons/Ionicons";

export default function WishList() {
    const { wishlistItems, removeFromWishlist } = useContext(WishlistContext);
    const navigation = useNavigation();

    // --- 1. Updated handleBuyNow to be dynamic ---
    const handleBuyNow = (item) => {
        // Check if the item has a screenName property.
        // The default fallback is "FriedRice", but it should use the one you provide.
        const targetScreen = item.screenName || "FriedRice"; 

        navigation.navigate("Home", {
            screen: targetScreen,
            params: { product: item },
        });
    };

    const renderItem = ({ item, index }) => (
        <View style={styles.card}>
            {/* Top section with product image, name, and remove button */}
            <View style={styles.topRow}>
                <View style={styles.imageContainer}>
                    {/* Product Image */}
                    {item.image ? (
                        <Image source={item.image} style={styles.productImage} resizeMode="cover" />
                    ) : (
                        // Fallback if no image is available
                        <Text style={styles.itemNumberText}>Item {index + 1}</Text>
                    )}
                </View>
                <Text style={styles.name}>{item.name}</Text>
                <TouchableOpacity
                    style={styles.removeBtn}
                    onPress={() => removeFromWishlist(item.id)}
                >
                    <Text style={styles.removeText}>✕</Text>
                </TouchableOpacity>
            </View>

            {/* Bottom section with the "Buy Now" button */}
            <TouchableOpacity
                style={styles.buyBtn}
                // --- 2. Pass the specific 'item' to the handler ---
                onPress={() => handleBuyNow(item)}
            >
                <Ionicons name="bag-handle-outline" size={18} color="#fff" />
                <Text style={styles.buyText}>Buy Now</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.title}>My Wishlist</Text>
            {wishlistItems.length === 0 ? (
                <Text style={styles.emptyText}>Your wishlist is empty</Text>
            ) : (
                <FlatList
                    data={wishlistItems}
                    keyExtractor={(item) => item.id}
                    renderItem={renderItem}
                    contentContainerStyle={{ paddingHorizontal: 16 }}
                />
            )}
        </View>
    );
}


// Styles are unchanged
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        paddingTop: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 20,
        color: "#2B2B2B",
    },
    emptyText: {
        fontSize: 16,
        color: "#666",
        textAlign: "center",
        marginTop: 50,
    },
    card: {
        backgroundColor: "#FFF6F3",
        borderRadius: 20,
        padding: 16,
        marginBottom: 16,
        shadowColor: "#FFCDBF",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.5,
        shadowRadius: 5,
        elevation: 5,
    },
    topRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 16,
    },
    imageContainer: { // Renamed from itemNumberContainer
        width: 60,
        height: 60,
        borderRadius: 30, // Half of width/height for a perfect circle
        backgroundColor: "#FFFFFF",
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#FFDCD3",
        overflow: 'hidden', // Crucial to clip the image to the circle
    },
    productImage: { // New style for the image itself
        width: '100%',
        height: '100%',
        borderRadius: 30, // Apply border radius here too for safety, though overflow should handle it
    },
    itemNumberText: { // Kept as fallback if no image
        fontSize: 12,
        fontWeight: "600",
        color: "#555",
    },
    name: {
        flex: 1,
        fontSize: 18,
        fontWeight: "600",
        color: "#2B2B2B",
        marginLeft: 16,
    },
    removeBtn: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: "#FF6B6B",
        justifyContent: "center",
        alignItems: "center",
        marginLeft: 16,
    },
    removeText: {
        color: "#fff",
        fontWeight: "bold",
        fontSize: 16,
    },
    buyBtn: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#FF6C56",
        paddingVertical: 12,
        borderRadius: 12,
    },
    buyText: {
        color: "#fff",
        fontWeight: "700",
        fontSize: 16,
        marginLeft: 8,
    },
})