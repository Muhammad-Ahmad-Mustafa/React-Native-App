import React, { useContext } from 'react'
import { View, Text, StyleSheet, Alert, TouchableOpacity } from 'react-native'
import moment from 'moment'
// import { FontAwesome5 } from 'react-native-vector-icons'
import { FontAwesome5 } from '@expo/vector-icons'
import API from '../api/api'
import axios from 'axios'
import { AuthContext } from '../context/authContext'

const PostCard = ({ post, myPostScreen }) => {
    const [state] = useContext(AuthContext)

    const handleDelete = (id) => {
        Alert.alert('Attention!', 'Are you sure to delete post?',
            [
                // buttons on alert
                {
                    text: 'Cancel',
                    onPress: () => console.log('')
                },
                {
                    text: 'Delete',
                    onPress: () => handleDeletePost(id)
                },
            ])
    }

    const handleDeletePost = async (id) => {
        try {
            const response = await API.delete(`/post/delete-post/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${state.token}`
                    }
                }
            )

            alert(response.data.message)
        }
        catch (error) {
            console.log(error)
        }
    }

    return (
        <View>

            <Text style={styles.heading}>Total {post.length} Posts</Text>

            {post.map((post, i) =>
            (
                <View key={i} style={styles.card}>

                    {myPostScreen && (
                        <TouchableOpacity
                            style={styles.deleteBtn}
                            onPress={() => handleDelete(post._id)}
                        >
                            <FontAwesome5
                                name="trash"
                                size={13}
                                color="#EF4444"
                            />
                        </TouchableOpacity>
                    )}

                    <View style={styles.accentBar} />

                    <View style={styles.content}>

                        <Text style={styles.title}>
                            {post.title}
                        </Text>

                        <Text
                            style={styles.description}
                            numberOfLines={4}
                        >
                            {post.description}
                        </Text>

                        <View style={styles.footer}>

                            <View style={styles.chip}>
                                <FontAwesome5
                                    name="user"
                                    size={12}
                                    color="#2563EB"
                                />
                                <Text style={styles.chipText}>
                                    {post.postedBy?.name}
                                </Text>
                            </View>

                            <View style={styles.chip}>
                                <FontAwesome5
                                    name="calendar-alt"
                                    size={12}
                                    color="#2563EB"
                                />
                                <Text style={styles.chipText}>
                                    {moment(post.createdAt).format('DD/MM/YYYY')}
                                </Text>
                            </View>

                        </View>

                    </View>

                </View>
            ))}

        </View>
    )
}

const styles = StyleSheet.create({

    heading: {
        fontSize: 26,
        fontWeight: '700',
        color: '#2563EB',
        textAlign: 'center',
        marginVertical: 15,
    },

    card: {
        width: '92%',
        backgroundColor: '#FFFFFF',

        borderRadius: 18,

        padding: 18,

        marginVertical: 10,
        alignSelf: 'center',

        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.08,
        shadowRadius: 6,

        elevation: 5,
    },

    deleteContainer: {
        alignItems: 'flex-end',
        marginBottom: 10,
    },

    title: {
        fontSize: 19,
        fontWeight: '700',
        color: '#0F172A',
        marginBottom: 8,
    },

    description: {
        fontSize: 15,
        color: '#475569',
        lineHeight: 22,
    },

    divider: {
        height: 1,
        backgroundColor: '#E2E8F0',
        marginVertical: 15,
    },

    bottom: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    infoText: {
        marginLeft: 6,
        color: '#64748B',
        fontSize: 13,
        fontWeight: '500',
    },
    heading: {
        fontSize: 26,
        fontWeight: '700',
        color: '#0F172A',
        textAlign: 'center',
        marginVertical: 15,
    },

    card: {
        width: '92%',
        alignSelf: 'center',

        backgroundColor: '#FFFFFF',

        borderRadius: 22,

        flexDirection: 'row',

        marginVertical: 10,

        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.08,
        shadowRadius: 10,

        elevation: 6,

        // overflow: 'hidden',
    },

    accentBar: {
        width: 6,
        backgroundColor: '#2563EB',
    },

    content: {
        flex: 1,
        padding: 18,
    },

    title: {
        fontSize: 20,
        fontWeight: '700',
        color: '#0F172A',
        marginBottom: 10,
    },

    description: {
        fontSize: 15,
        lineHeight: 24,
        color: '#64748B',
    },

    footer: {
        flexDirection: 'row',
        marginTop: 18,
        justifyContent: 'space-between',
    },

    chip: {
        flexDirection: 'row',
        alignItems: 'center',

        backgroundColor: '#EFF6FF',

        paddingHorizontal: 10,
        paddingVertical: 7,

        borderRadius: 20,
    },

    chipText: {
        marginLeft: 6,
        fontSize: 12,
        color: '#334155',
        fontWeight: '600',
    },

    deleteBtn: {
        position: 'absolute',
        top: 12,
        right: 12,

        zIndex: 999,

        width: 32,
        height: 32,

        borderRadius: 16,

        backgroundColor: '#FEF2F2',

        justifyContent: 'center',
        alignItems: 'center',
    },

})

export default PostCard