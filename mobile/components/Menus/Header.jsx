import React, { useContext } from 'react'
import { View, TouchableOpacity, StyleSheet, Text } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { AuthContext } from '../../context/authContext'
// import { FontAwesome5 } from 'react-native-vector-icons'
import { FontAwesome5 } from '@expo/vector-icons'

const Header = () => {
    const [state, setState] = useContext(AuthContext)

    const handleLogout = async () => {
        setState({ token: '', user: null })
        await AsyncStorage.removeItem('data')
    }

    return (
        <View style={styles.container}>

            {/* <Text style={styles.title}>
                BookVibe
            </Text> */}

            <TouchableOpacity
                onPress={handleLogout}
                style={styles.logoutBtn}
            >
                <FontAwesome5
                    name="sign-out-alt"
                    size={16}
                    color="#2563EB"
                />
            </TouchableOpacity>

        </View>
    )
}

const styles = StyleSheet.create({

    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',

        paddingHorizontal: 20,
        paddingVertical: 12,

        backgroundColor: '#FFFFFF',

        borderBottomWidth: 1,
        borderBottomColor: '#E2E8F0',
    },

    title: {
        fontSize: 22,
        fontWeight: '700',
        color: '#0F172A',
    },

    logoutBtn: {
        width: 36,
        height: 36,

        borderRadius: 18,

        justifyContent: 'center',
        alignItems: 'center',

        backgroundColor: '#EFF6FF',
    },

})

export default Header