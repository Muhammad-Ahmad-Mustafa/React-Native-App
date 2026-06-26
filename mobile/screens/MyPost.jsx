import React, { useContext, useEffect, useState } from 'react'
import { View, Text, StyleSheet, ScrollView,TouchableOpacity } from 'react-native'
import Footer from '../components/Menus/Footer'
import { AuthContext } from '../context/authContext'
import PostCard from '../components/PostCard'
import { Ionicons } from '@expo/vector-icons'
import API from '../api/api'
import axios from 'axios'

const MyPost = () => 
{
    const [state] = useContext(AuthContext)
    const [post, setPost] = useState([])

    async function fetchUserPost() 
    {
        try {
            const response = await API.get(`/post/get-user-post`,
                {
                    headers: {
                        Authorization: `Bearer ${state?.token}`
                    }
                }
            )

            setPost(response.data.posts)
        }
        catch (error) 
        {
            alert(error.response.data.message)
        }
    }

    useEffect(() => {
        fetchUserPost()
    }, [])

    return (
        <View style={styles.container}>

            {/* Header */}
            {/* <View style={styles.header}>

                <View style={styles.profileCircle}>
                    <Text style={styles.profileText}>
                        {state?.user?.name?.charAt(0)?.toUpperCase()}
                    </Text>
                </View>

                <View>
                    <Text style={styles.headerTitle}>
                        My Posts
                    </Text>

                    <Text style={styles.headerSubtitle}>
                        Manage your published posts
                    </Text>
                </View>

            </View> */}

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                <PostCard
                    post={post}
                    myPostScreen={true}
                />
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

    header: {
        flexDirection: 'row',
        alignItems: 'center',

        paddingHorizontal: 20,
        paddingTop: 55,
        paddingBottom: 18,

        backgroundColor: '#FFFFFF',

        borderBottomWidth: 1,
        borderBottomColor: '#E2E8F0',
    },

    profileCircle: {
        width: 52,
        height: 52,

        borderRadius: 26,

        backgroundColor: '#2563EB',

        justifyContent: 'center',
        alignItems: 'center',

        marginRight: 14,
    },

    profileText: {
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: '700',
    },

    headerTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: '#0F172A',
    },

    headerSubtitle: {
        marginTop: 3,
        fontSize: 14,
        color: '#64748B',
    },

    scrollContent: {
        paddingTop: 10,
        paddingBottom: 100,
    },

    footerContainer: {
        backgroundColor: '#FFFFFF',

        borderTopWidth: 1,
        borderTopColor: '#E2E8F0',
    },

})

export default MyPost