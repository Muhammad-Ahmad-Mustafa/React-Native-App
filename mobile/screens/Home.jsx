import React, { useContext } from 'react'
import { View, Text, StyleSheet, ScrollView } from 'react-native'
import { AuthContext } from '../context/authContext'
import Footer from '../components/Menus/Footer'
import PostCard from '../components/PostCard'
import { PostContext } from '../context/postContext'

const Home = () => {
    const [post] = useContext(PostContext)

    // console.log('All Post data',post)

    return (
        <View style={styles.container}>

            {/* Home Header */}
            {/* <View style={styles.header}>
                <Text style={styles.headerTitle}>BookVibe</Text>
                <Text style={styles.headerSubtitle}>
                    Discover and share amazing posts
                </Text>
            </View> */}

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                <PostCard post={post} />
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
        paddingHorizontal: 20,
        paddingTop: 55,
        paddingBottom: 15,
        backgroundColor: '#FFFFFF',

        borderBottomWidth: 1,
        borderBottomColor: '#E2E8F0',
    },

    headerTitle: {
        fontSize: 28,
        fontWeight: '700',
        color: '#0F172A',
    },

    headerSubtitle: {
        marginTop: 4,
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

// const [state] = useContext(AuthContext)

//     return (
//         <View>
//             <Text style={styles.text}>{JSON.stringify(state,null,4)}</Text>
//         </View>
//     )

export default Home