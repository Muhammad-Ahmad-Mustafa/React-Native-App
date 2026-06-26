import React, { useState, useContext } from 'react'
import { AuthContext } from '../context/authContext'
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, Keyboard, KeyboardAvoidingView,Platform, ScrollView } from 'react-native'
import { StatusBar } from 'expo-status-bar'
import AsyncStorage from '@react-native-async-storage/async-storage'
import API from '../api/api.js'
import axios from 'axios'
import { Ionicons } from '@expo/vector-icons'


const Login = ({ navigation }) => {
    // for global state

    const [state, setState] = useContext(AuthContext)

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)

    async function handleSubmit() {
        try {
            setLoading(true)

            if (!email || !password) {
                Alert.alert('Please provide all credentials')
                setLoading(false)
                return
            }

            // const response = await axios.post('http://192.168.10.6:4000/user/login', { email, password })

            const response = await API.post('/user/login', { email, password })

            console.log(response.data)

            if (response.data.success) 
            {
                setState(response.data)
                await AsyncStorage.setItem('data', JSON.stringify(response.data))
                navigation.navigate('Home')
                // alert(response.data.message)
                setEmail('')
                setPassword('')
            }

        }
        catch (error) {
            alert(error.response.data.message)
        }
    }

    // const data = async () =>
    // {
    //     let data = await AsyncStorage.getItem('data')

    //     console.log(data)
    // }

    // data()

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView
                contentContainerStyle={{ flexGrow: 1 }}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                <StatusBar style="dark" backgroundColor="#F8FAFC" />
                <View style={styles.container}>

                    <View style={styles.header}>
                        <Ionicons name="shield-checkmark" size={60} color="#2563EB" />
                        <Text style={styles.pageTitle}>Welcome Back</Text>
                        <Text style={styles.subTitle}>Login to continue</Text>
                    </View>

                    <View style={styles.card}>

                        <Text style={styles.text}>Email Address</Text>

                        <View style={styles.inputContainer}>
                            <Ionicons name="mail-outline" size={20} color="#64748B" />
                            <TextInput
                                value={email}
                                onChangeText={(text) => setEmail(text)}
                                style={styles.inputBox}
                                autoCorrect={false}
                                keyboardType='email-address'
                                autoComplete='email'
                                autoCapitalize="none"
                                placeholder="Enter your email"
                                placeholderTextColor="#94A3B8"
                            />
                        </View>

                        <Text style={styles.text}>Password</Text>

                        <View style={styles.inputContainer}>
                            <Ionicons name="lock-closed-outline" size={20} color="#64748B" />
                            <TextInput
                                value={password}
                                onChangeText={(text) => setPassword(text)}
                                style={styles.inputBox}
                                autoCorrect={false}
                                secureTextEntry={true}
                                keyboardType="default"
                                autoCapitalize="none"
                                placeholder="Enter your password"
                                placeholderTextColor="#94A3B8"
                            />
                        </View>

                        <TouchableOpacity onPress={handleSubmit} style={styles.button}>
                            <Ionicons
                                name={loading ? "hourglass-outline" : "log-in-outline"}
                                size={20}
                                color="#fff"
                            />
                            <Text style={styles.buttonText}>
                                {loading ? ' Please Wait...' : ' Login'}
                            </Text>
                        </TouchableOpacity>

                    </View>

                    <Text style={styles.accountText}>
                        Don't have an account?
                        <Text
                            onPress={() => navigation.navigate('Register')}
                            style={styles.accountTextColor}
                        >
                            {" "}Register
                        </Text>
                    </Text>

                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
        justifyContent: 'center',
        paddingHorizontal: 20,
    },

    header: {
        alignItems: 'center',
        marginBottom: 30,
    },

    pageTitle: {
        fontSize: 32,
        fontWeight: '700',
        color: '#0F172A',
        marginTop: 12,
    },

    subTitle: {
        fontSize: 15,
        color: '#64748B',
        marginTop: 5,
    },

    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 22,

        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.08,
        shadowRadius: 8,

        elevation: 5,
    },

    text: {
        fontSize: 15,
        fontWeight: '600',
        color: '#334155',
        marginBottom: 8,
        marginTop: 8,
    },

    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F8FAFC',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 14,
        paddingHorizontal: 14,
        marginBottom: 12,
    },

    inputBox: {
        flex: 1,
        height: 50,
        marginLeft: 10,
        color: '#0F172A',
        fontSize: 15,
    },

    button: {
        height: 55,
        backgroundColor: '#2563EB',
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
        marginTop: 15,

        shadowColor: '#2563EB',
        shadowOffset: {
            width: 0,
            height: 5,
        },
        shadowOpacity: 0.3,
        shadowRadius: 8,

        elevation: 6,
    },

    buttonText: {
        color: '#FFFFFF',
        fontSize: 17,
        fontWeight: '600',
    },

    accountText: {
        textAlign: 'center',
        marginTop: 25,
        fontSize: 15,
        color: '#64748B',
    },

    accountTextColor: {
        color: '#2563EB',
        fontWeight: '700',
    },

})

export default Login