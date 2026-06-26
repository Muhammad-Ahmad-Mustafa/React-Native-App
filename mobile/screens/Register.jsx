import React, { useState } from 'react'
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    TouchableOpacity,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView
} from 'react-native'
import { StatusBar } from 'expo-status-bar'
import { Ionicons } from '@expo/vector-icons'
import API from '../api/api'
import axios from 'axios'

const Register = ({ navigation }) => {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)


    async function handleSubmit() {
        try {
            setLoading(true)

            if (!name || !email || !password) {
                Alert.alert('Please provide all credentials')
                setLoading(false)
                return
            }

            setLoading(false)

            const response = await API.post('/user/register', { name, email, password });

            if (response.data.success) {
                alert(response.data.message)
                navigation.navigate('Login')
                setName('')
                setEmail('')
                setPassword('')
            }
            // console.log(response)
            // console.log('User Data is : ',name,'\t',email,'\t',password)
        }
        catch (error) {
            alert(error.response.data.message)
            setLoading(false)
            console.log(error)
        }
    }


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
                        <Ionicons name="person-add" size={60} color="#2563EB" />
                        <Text style={styles.pageTitle}>Create Account</Text>
                        <Text style={styles.subTitle}>
                            Join us and get started today
                        </Text>
                    </View>

                    <View style={styles.card}>

                        <Text style={styles.text}>Full Name</Text>

                        <View style={styles.inputContainer}>
                            <Ionicons
                                name="person-outline"
                                size={20}
                                color="#64748B"
                            />

                            <TextInput
                                value={name}
                                onChangeText={(text) => setName(text)}
                                style={styles.inputBox}
                                placeholder="Enter your full name"
                                placeholderTextColor="#94A3B8"
                            />
                        </View>

                        <Text style={styles.text}>Email Address</Text>

                        <View style={styles.inputContainer}>
                            <Ionicons
                                name="mail-outline"
                                size={20}
                                color="#64748B"
                            />

                            <TextInput
                                value={email}
                                onChangeText={(text) => setEmail(text)}
                                style={styles.inputBox}
                                autoCorrect={false}
                                keyboardType='email-address'
                                autoComplete='email'
                                placeholder="Enter your email"
                                placeholderTextColor="#94A3B8"
                            />
                        </View>

                        <Text style={styles.text}>Password</Text>

                        <View style={styles.inputContainer}>
                            <Ionicons
                                name="lock-closed-outline"
                                size={20}
                                color="#64748B"
                            />

                            <TextInput
                                value={password}
                                onChangeText={(text) => setPassword(text)}
                                style={styles.inputBox}
                                autoCorrect={false}
                                secureTextEntry={true}
                                placeholder="Create a password"
                                placeholderTextColor="#94A3B8"
                            />
                        </View>

                        <TouchableOpacity
                            onPress={handleSubmit}
                            style={styles.button}
                        >
                            <Ionicons
                                name={loading ? "hourglass-outline" : "person-add-outline"}
                                size={20}
                                color="#fff"
                            />

                            <Text style={styles.buttonText}>
                                {loading ? ' Please Wait...' : ' Create Account'}
                            </Text>
                        </TouchableOpacity>

                    </View>

                    <Text style={styles.accountText}>
                        Already have an account?
                        <Text
                            onPress={() => navigation.navigate('Login')}
                            style={styles.accountTextColor}
                        >
                            {" "}Login
                        </Text>
                    </Text>

                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({

    container: {
        flexGrow: 1,
        justifyContent: 'center',
        backgroundColor: '#F8FAFC',
        paddingHorizontal: 20,
        paddingVertical: 30,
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

export default Register