import React from 'react'
import { View, Text , StyleSheet , TouchableOpacity} from 'react-native'

const Icon = ({ name, size, color }) => {
    const iconMap = {
        'menu': '☰',
        'search': '🔍',
        'user': '👤',
        'home': '🏠',
        'shopping-cart': '🛒',
    };
    return <Text style={{ fontSize: size, color }}>{iconMap[name] || '?'}</Text>;
};
const BottomNav = () => {
    return (
        <View style={styles.navBar}>
            <TouchableOpacity style={styles.navButton}>
                <Icon name="user" size={26} color="#A0A0A0" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.navButton}>
                <Icon name="home" size={28} color="#A0A0A0" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.navButton}>
                <Icon name="shopping-cart" size={26} color="#A0A0A0" />
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    navBar: {
        position: 'absolute',
        bottom: 15,
        left: 20,
        right: 20,
        height: 70,
        backgroundColor: '#FFFFFF',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        borderRadius: 35,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.08,
        shadowRadius: 10,
        elevation: 5,
    },
    iconButton: {
        padding: 5,
    },
    navButton: {
        padding: 10,
    },
})

export default BottomNav