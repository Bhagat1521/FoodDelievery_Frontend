import React from 'react';
import {
    SafeAreaView,
    View,
    Text,
    StyleSheet,
    Dimensions,
    Image,
    TouchableOpacity,
    ScrollView,
    StatusBar,
} from 'react-native';
import Header from '../Header';
import BottomNav from '../BottomNav';

const { width, height } = Dimensions.get('window');
const HEADER_HEIGHT = 220;
const BOTTOM_NAV_HEIGHT = 86;

// 1. Data array for discounted items, similar to BestSellers.js
const discountedItems = [
    { id: '1', name: 'Pasta Rigatoni', image: require('../../component/assets/pasta_rigatoni.jpg'), navigateTo: 'PastaRigatoni' },
    // { id: '2', name: 'Jollof Rice', image: require('../../component/assets/jollof_rice.jpg'), navigateTo: 'JollofRice' },
    // { id: '3', name: 'Jollof Spaghetti', image: require('../../component/assets/jollof_spaghetti.jpg'), navigateTo: 'JollofSpaghetti' },
];

// 2. A reusable card component for each discounted item
const DiscountedItemCard = ({ item, onPress }) => (
    <View style={styles.itemCardWrapper}>
        <View style={styles.imageContainer}>
            <Image
                source={item.image}
                style={styles.itemImage}
                resizeMode="cover"
            />
            <Image
                source={require('../assets/badge.png')}
                style={styles.badgeOnItem}
            />
        </View>
        <View style={styles.infoContainer}>
            <Text style={styles.itemName}>{item.name}</Text>
            <TouchableOpacity style={styles.buyButton} onPress={onPress}>
                <Text style={styles.buyButtonText}>Buy Now</Text>
            </TouchableOpacity>
        </View>
    </View>
);


export default function Combos({ navigation }) {
    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="light-content" backgroundColor="#F97B63" />

            <View style={styles.container}>
                <Header
                    title="Discounted Offers"
                    subtitle={`Find deals on combos and dishes \nwhich are refreshed weekly.`}
                />

                <ScrollView
                    contentContainerStyle={styles.scrollContainer}
                    showsVerticalScrollIndicator={false}>

                    <View style={styles.card}>
                        <View style={styles.rowTop}>
                            <TouchableOpacity
                                style={styles.chevWrap}
                                activeOpacity={0.7}
                                onPress={() => navigation.goBack?.()}>
                                <Text style={styles.chev}>{'‹'}</Text>
                            </TouchableOpacity>
                            <Text style={styles.upToText}>
                                Combos
                            </Text>
                        </View>

                        {/* 3. Mapping over the array to render cards dynamically */}
                        {discountedItems.map((item) => (
                            <DiscountedItemCard
                                key={item.id}
                                item={item}
                                onPress={() => navigation.navigate(item.navigateTo, { item })}
                            />
                        ))}

                        {/* CHANGE 1: The divider is now moved inside this card View. */}
                        {/* This ensures it appears directly after the mapped items. */}
                        <View style={styles.divider} />

                    </View>

                </ScrollView>

                <BottomNav />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F97B63',
    },
    container: {
        flex: 1,
        backgroundColor: '#FFF5F2',
    },
    scrollContainer: {
        paddingBottom: 120,
    },
    card: {
        backgroundColor: '#FFF5F2',
        borderTopLeftRadius: 28,
        borderTopRightRadius: 28,
        paddingTop: 50,
        paddingHorizontal: 18,
        marginTop: -46,
        // CHANGE 2: Removed the 'minHeight' property.
        // This was forcing the container to stretch to the bottom of the screen.
        // Now, its height will grow naturally with its content.
    },
    rowTop: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16, // Added more space below the title
        marginTop: 8,
    },
    chevWrap: {
        width: 34,
        height: 34,
        alignItems: 'center',
        justifyContent: 'center',
    },
    chev: {
        fontSize: 28,
        color: '#111',
    },
    upToText: {
        fontSize: 25,
        color: '#111',
        fontWeight: '600',
        marginLeft: -6,
    },
    percent: {
        color: '#F97B63',
        fontWeight: '800',
    },
    divider: {
        height: 6,
        width: '86%',
        alignSelf: 'center',
        backgroundColor: 'rgba(0,0,0,0.06)',
        borderRadius: 3,
        marginTop: 24,
    },

    // --- New Styles for the Dynamic Item Card ---
    itemCardWrapper: {
        width: '100%',
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 4 },
        shadowRadius: 10,
        elevation: 5,
    },
    imageContainer: {
        height: 180,
        width: '100%',
        position: 'relative',
    },
    itemImage: {
        width: '100%',
        height: '100%',
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
    },
    badgeOnItem: {
        position: 'absolute',
        top: -10,
        right: -10,
        width: 62,
        height: 62,
        resizeMode: 'contain',
        zIndex: 10,
    },
    infoContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 15,
    },
    itemName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    buyButton: {
        backgroundColor: '#F97B63',
        paddingVertical: 10,
        paddingHorizontal: 25,
        borderRadius: 20,
    },
    buyButtonText: {
        color: '#FFF',
        fontSize: 14,
        fontWeight: 'bold',
    },
});