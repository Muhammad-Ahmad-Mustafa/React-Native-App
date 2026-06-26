// import React from 'react'
// import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
// import {useNavigation, useRoute} from '@react-navigation/native'
// import { FontAwesome5 } from 'react-native-vector-icons'
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { FontAwesome5 } from '@expo/vector-icons';

const Footer = () => {
    const route = useRoute('') // for changing color active screen button
    const navigation = useNavigation('')


    return (
        <View style={styles.container}>

    <TouchableOpacity
        style={styles.navItem}
        onPress={() => navigation.navigate('Home')}
    >
        <FontAwesome5
            name="home"
            size={20}
            color={route.name === "Home" ? "#2563EB" : "#94A3B8"}
        />

        <Text
            style={[
                styles.navText,
                route.name === "Home" && styles.activeText
            ]}
        >
            Home
        </Text>
    </TouchableOpacity>

    <TouchableOpacity
        style={styles.navItem}
        onPress={() => navigation.navigate('Post')}
    >
        <FontAwesome5
            name="plus-square"
            size={20}
            color={route.name === "Post" ? "#2563EB" : "#94A3B8"}
        />

        <Text
            style={[
                styles.navText,
                route.name === "Post" && styles.activeText
            ]}
        >
            Post
        </Text>
    </TouchableOpacity>

    <TouchableOpacity
        style={styles.navItem}
        onPress={() => navigation.navigate('MyPost')}
    >
        <FontAwesome5
            name="list"
            size={20}
            color={route.name === "MyPost" ? "#2563EB" : "#94A3B8"}
        />

        <Text
            style={[
                styles.navText,
                route.name === "MyPost" && styles.activeText
            ]}
        >
            My Posts
        </Text>
    </TouchableOpacity>

    <TouchableOpacity
        style={styles.navItem}
        onPress={() => navigation.navigate('Account')}
    >
        <FontAwesome5
            name="user"
            size={20}
            color={route.name === "Account" ? "#2563EB" : "#94A3B8"}
        />

        <Text
            style={[
                styles.navText,
                route.name === "Account" && styles.activeText
            ]}
        >
            Account
        </Text>
    </TouchableOpacity>

</View>
    )
}

const styles = StyleSheet.create({

    // Main Footer Container
    container: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',

        backgroundColor: '#FFFFFF',

        marginHorizontal: 15,
        marginBottom: 35,

        paddingVertical: 14,

        borderRadius: 20,

        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.08,
        shadowRadius: 8,

        elevation: 8,
    },

    // Each Navigation Item
    navItem: {
        alignItems: 'center',
        justifyContent: 'center',
    },

    // Default Text
    navText: {
        marginTop: 5,
        fontSize: 12,
        color: '#94A3B8',
        fontWeight: '500',
    },

    // Active Screen Text
    activeText: {
        color: '#2563EB',
        fontWeight: '700',
    },

})

export default Footer