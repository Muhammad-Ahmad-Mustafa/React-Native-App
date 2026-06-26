import React, { useContext, useEffect, useState } from 'react'
import { ScrollView, View, Text, StyleSheet, Image, TextInput, TouchableOpacity } from 'react-native'
import Footer from '../components/Menus/Footer'
import { AuthContext } from '../context/authContext'
import API from '../api/api'
import axios from 'axios'
import User from '../assets/user.png'

const Account = () => {
    const [state, setState] = useContext(AuthContext)

    const { user } = state // destructure from state 
    const id = state?.user._id // user id

    const [name, setName] = useState(user.name)
    const [email] = useState(user.email)
    const [password, setPassword] = useState(user.password)
    const [loading, setLoading] = useState(false)

    async function handleSubmit() {
        try {
            if (!name || !password) {
                alert('Please provide all credentials')
                return
            }

            setLoading(true)

            const response = await API.put(`/user/update-user/${id}`, { name, password },
                {
                    headers: {
                        "Content-Type": 'application/json',
                        Authorization: `Bearer ${state?.token}`
                    }
                }
            )

            if (response.data.success) {
                alert(response.data.message)
                setState({ token: '', user: {} })
            }

            setLoading(false)
        }
        catch (error) {
            alert(error.response.data.message)
        }
    }

    return (
        <View style={styles.container}>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >

                {/* Profile Section */}
                <View style={styles.profileSection}>

                    <Image
                        style={styles.image}
                        source={require("../assets/user.png")}
                    />

                    <Text style={styles.userName}>
                        {state?.user?.name}
                    </Text>

                    <Text style={styles.userEmail}>
                        {state?.user?.email}
                    </Text>

                </View>

                {/* Form Card */}
                <View style={styles.card}>

                    <Text style={styles.note}>
                        You can update only your name and password
                    </Text>

                    <Text style={styles.label}>Name</Text>
                    <TextInput
                        style={styles.inputBox}
                        value={name}
                        onChangeText={(text) => setName(text)}
                    />

                    <Text style={styles.label}>Email</Text>
                    <TextInput
                        style={styles.disabledInput}
                        value={email}
                        editable={false}
                    />

                    <Text style={styles.label}>Role</Text>
                    <TextInput
                        style={styles.disabledInput}
                        value={state?.user?.role}
                        editable={false}
                    />

                    <Text style={styles.label}>Password</Text>
                    <TextInput
                        style={styles.inputBox}
                        value={password}
                        secureTextEntry={true}
                        autoCapitalize="none"
                        onChangeText={(text) => setPassword(text)}
                    />

                    <TouchableOpacity
                        onPress={handleSubmit}
                        style={styles.btnUpdate}
                    >
                        <Text style={styles.btnText}>
                            {loading ? 'Please Wait...' : 'Update Profile'}
                        </Text>
                    </TouchableOpacity>

                </View>

            </ScrollView>

            <View style={styles.footerContainer}>
                <Footer />
            </View>

        </View>
    )
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },

    scrollContent: {
        paddingBottom: 100,
    },

    profileSection: {
        alignItems: 'center',
        marginTop: 50,
        marginBottom: 25,
    },

    image: {
        width: 120,
        height: 120,
        borderRadius: 60,
        borderWidth: 4,
        borderColor: '#DBEAFE',
    },

    userName: {
        marginTop: 12,
        fontSize: 24,
        fontWeight: '700',
        color: '#0F172A',
    },

    userEmail: {
        marginTop: 4,
        fontSize: 14,
        color: '#64748B',
    },

    card: {
        backgroundColor: '#FFFFFF',

        marginHorizontal: 18,

        borderRadius: 20,

        padding: 20,

        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.08,
        shadowRadius: 8,

        elevation: 5,
    },

    note: {
        textAlign: 'center',
        color: '#2563EB',
        fontSize: 14,
        marginBottom: 20,
        fontWeight: '500',
    },

    label: {
        fontSize: 15,
        fontWeight: '600',
        color: '#334155',
        marginBottom: 8,
        marginTop: 10,
    },

    inputBox: {
        height: 52,

        backgroundColor: '#F8FAFC',

        borderWidth: 1,
        borderColor: '#E2E8F0',

        borderRadius: 14,

        paddingHorizontal: 15,

        fontSize: 15,
        color: '#0F172A',
    },

    disabledInput: {
        height: 52,

        backgroundColor: '#F1F5F9',

        borderWidth: 1,
        borderColor: '#E2E8F0',

        borderRadius: 14,

        paddingHorizontal: 15,

        color: '#94A3B8',
    },

    btnUpdate: {
        height: 55,

        marginTop: 25,

        borderRadius: 14,

        backgroundColor: '#2563EB',

        justifyContent: 'center',
        alignItems: 'center',

        shadowColor: '#2563EB',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.25,
        shadowRadius: 8,

        elevation: 5,
    },

    btnText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },

    footerContainer: {
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#E2E8F0',
    },

})

export default Account