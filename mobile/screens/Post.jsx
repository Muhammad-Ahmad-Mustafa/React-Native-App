import React, { useContext, useState } from 'react'
import { ScrollView, View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native'
import Footer from '../components/Menus/Footer'
// import {FontAwesome5} from 'react-native-vector-icons'
import { FontAwesome5 } from '@expo/vector-icons'
import { AuthContext } from '../context/authContext'
import { PostContext } from '../context/postContext'
import API from '../api/api'
import axios from 'axios'

const Post = () => {
    const [state] = useContext(AuthContext)
    const [post, setPost] = useContext(PostContext)

    const token = state?.token

    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')

    const createPost = async () => {
        console.log('hello')

        try {
            if (!title || !description) {
                alert('Please provide all credentials')
                return
            }

            const response = await API.post('/post/create-post', { title, description },
                {
                    headers: {
                        "Content-Type": 'application/json',
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            if (response.data.success) {
                alert(response.data.message)
                setTitle('')
                setDescription('')
            }

            setPost([...post, response.data.post])
        }
        catch (error) {
            alert(error.response.data.message)
            console.log(error)
        }
    }

    return (
        <View style={styles.container}>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContainer}
            >

                {/* Header */}
                <View style={styles.header}>

                    <View style={styles.iconContainer}>
                        <FontAwesome5
                            name="pen-fancy"
                            size={22}
                            color="#2563EB"
                        />
                    </View>

                    <Text style={styles.heading}>
                        Create New Post
                    </Text>

                    <Text style={styles.subHeading}>
                        Share your thoughts with the community
                    </Text>

                </View>

                {/* Form Card */}
                <View style={styles.card}>

                    <Text style={styles.label}>
                        Post Title
                    </Text>

                    <TextInput
                        value={title}
                        onChangeText={(text) => setTitle(text)}
                        style={styles.inputBox}
                        placeholder="Enter a catchy title..."
                        placeholderTextColor="#94A3B8"
                    />

                    <Text style={styles.label}>
                        Description
                    </Text>

                    <TextInput
                        value={description}
                        onChangeText={(text) => setDescription(text)}
                        style={styles.inputBox1}
                        placeholder="What's on your mind?"
                        placeholderTextColor="#94A3B8"
                        multiline={true}
                        numberOfLines={5}
                    />

                    <TouchableOpacity
                        onPress={createPost}
                        style={styles.postBtn}
                    >
                        <FontAwesome5
                            name="paper-plane"
                            size={16}
                            color="#FFFFFF"
                        />

                        <Text style={styles.btnText}>
                            Publish Post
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

    scrollContainer: {
        paddingBottom: 100,
    },

    header: {
        alignItems: 'center',
        marginTop: 55,
        marginBottom: 20,
    },

    iconContainer: {
        width: 65,
        height: 65,

        borderRadius: 32,

        backgroundColor: '#EFF6FF',

        justifyContent: 'center',
        alignItems: 'center',

        marginBottom: 15,
    },

    heading: {
        fontSize: 28,
        fontWeight: '700',
        color: '#0F172A',
    },

    subHeading: {
        marginTop: 6,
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

    label: {
        fontSize: 15,
        fontWeight: '600',
        color: '#334155',
        marginBottom: 8,
        marginTop: 10,
    },

    inputBox: {
        height: 55,

        backgroundColor: '#F8FAFC',

        borderWidth: 1,
        borderColor: '#E2E8F0',

        borderRadius: 14,

        paddingHorizontal: 15,

        fontSize: 15,
        color: '#0F172A',
    },

    inputBox1: {
        height: 180,

        backgroundColor: '#F8FAFC',

        borderWidth: 1,
        borderColor: '#E2E8F0',

        borderRadius: 14,

        paddingHorizontal: 15,
        paddingTop: 15,

        textAlignVertical: 'top',

        fontSize: 15,
        color: '#0F172A',
    },

    postBtn: {
        marginTop: 25,

        height: 55,

        borderRadius: 14,

        backgroundColor: '#2563EB',

        flexDirection: 'row',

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
        marginLeft: 10,
    },

    footerContainer: {
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#E2E8F0',
    },

})

export default Post