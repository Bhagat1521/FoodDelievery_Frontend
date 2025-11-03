import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    StatusBar,
    Image,
    FlatList,
    useWindowDimensions,
    TouchableOpacity, // 1. Import TouchableOpacity
} from 'react-native';
import BottomNav from '../BottomNav';
import Header from '../Header';

const HEADER_BG = '#F97B63'; // coral header
const BADGE_BG = '#FF6E5A';
const CONTENT_BG = '#FFF5F2';

const TAGS = ['2 for 1', 'combos', 'up to 50%', 'up to 75%'];

// Replace these requires with your asset filenames
const images = [
    require('../../component/assets/shawarma.jpg'),
    require('../../component/assets/pasta_rigatoni.jpg'),
    require('../../component/assets/beef_burger.jpg'),
    require('../../component/assets/jollof_spaghetti.jpg'),
];

/* TagBadge: Now accepts an 'onPress' prop and is touchable.
*/
// 2. Update TagBadge to be touchable
const TagBadge = ({ text, onPress }) => {
    return (
        <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
            <View style={styles.tagContainer}>
                {/* left triangle arrow */}
                <View style={styles.tagTriangle} />
                {/* dot */}
                <View style={styles.tagDot} />
                {/* rectangle with text */}
                <View style={styles.tagRect}>
                    <Text style={styles.tagText}>{text}</Text>
                </View>
            </View>
        </TouchableOpacity>
    );
};

// 3. Accept the 'navigation' prop
export default function DiscountedOffersTags({ navigation }) {
    const { width } = useWindowDimensions();
    // 2 across with spacing
    const imageSize = Math.round((width - 40 - 18) / 2);

    // 4. Create a handler function for badge presses
    const firstBadgePress =(badgeText)=>{
        navigation.navigate("TwoforOne")
    }
    const secondBadgePress = (badgeText) => {
        navigation.navigate('Combos');
    };
    const thirdBadgePress = (badgeText) => {
        console.log('Navigating for badge:', badgeText);
        // Navigate to a new screen, passing the badge's text as a parameter
        navigation.navigate('UptoFifty', { offerType: badgeText });
    };
    const fourthBadgePress = (badgeText) => {
        navigation.navigate('UptoSeventyFive', { offerType: badgeText });
    };

    return (
        <View style={styles.screen}>
            <StatusBar barStyle="light-content" backgroundColor={HEADER_BG} />

            {/* ---------- Header ---------- */}
            <Header
                title="Discounted Offers"
                subtitle={`Click for deals on combos and dishes \nwhich are refreshed weekly.`}
            />

            {/* ---------- Content panel ---------- */}
            <View style={styles.contentCard}>
                <FlatList
                    data={images}
                    keyExtractor={(_, idx) => String(idx)}
                    numColumns={2}
                    columnWrapperStyle={styles.columnWrapper}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={[
                        styles.imagesList,
                        { paddingBottom: 100 }, // space above BottomNav
                    ]}
                    ListHeaderComponent={
                        <View style={styles.badgesBlock}>
                            {/* 5. Pass the onPress handler to each badge */}
                            <View style={styles.badgeRow}>
                                <TagBadge text={TAGS[0]} onPress={() => firstBadgePress(TAGS[0])} />
                                <TagBadge text={TAGS[1]} onPress={() => secondBadgePress(TAGS[1])} />
                            </View>
                            <View style={styles.badgeRow}>
                                <TagBadge text={TAGS[2]} onPress={() => thirdBadgePress(TAGS[2])} />
                                <TagBadge text={TAGS[3]} onPress={() => fourthBadgePress(TAGS[3])} />
                            </View>
                        </View>
                    }
                    renderItem={({ item }) => (
                        <Image
                            source={item}
                            style={[styles.gridImage, { width: imageSize, height: imageSize }]}
                        />
                    )}
                />

                {/* separator */}
                <View style={styles.separator} />
            </View>

            {/* ---------- Bottom nav ---------- */}
            <BottomNav />
        </View>
    );
}

// --- Styles remain the same ---
const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: HEADER_BG,
    },
    contentCard: {
        backgroundColor: CONTENT_BG,
        marginTop: -12,
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        paddingHorizontal: 18,
        paddingTop: 18,
        flex: 1,
    },
    badgesBlock: { width: '100%', marginBottom: 10 },
    badgeRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    tagContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 5,
    },
    tagTriangle: {
        width: 0,
        height: 0,
        borderTopWidth: 18,
        borderBottomWidth: 18,
        borderRightWidth: 18,
        borderTopColor: 'transparent',
        borderBottomColor: 'transparent',
        borderRightColor: BADGE_BG,
    },
    tagDot: {
        position: 'absolute',
        left: 6,
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#fff',
    },
    tagRect: {
        backgroundColor: BADGE_BG,
        paddingVertical: 11,
        paddingHorizontal: 14,
        borderTopRightRadius: 8,
        borderBottomRightRadius: 8,
        minWidth: 100,
        alignItems: 'center',
        justifyContent: 'center',
    },
    tagText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 13,
    },
    imagesList: {
        paddingTop: 24,
    },
    columnWrapper: {
        justifyContent: 'space-between',
        marginBottom: 18,
    },
    gridImage: {
        borderRadius: 12,
        resizeMode: 'cover',
    },
    separator: {
        height: 3,
        backgroundColor: '#D6D6DF',
        borderRadius: 2,
        marginTop: 12,
        marginHorizontal: 4,
    },
});