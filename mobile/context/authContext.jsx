import React,{ createContext, useEffect, useState } from "react"
import AsyncStorage from '@react-native-async-storage/async-storage'
import axios from 'axios'

const AuthContext = createContext()

const AuthProvider = ({children}) =>
{
    const [state,setState] = useState({
        user: null,
        token: ''
    })

    useEffect(()=>
    {
        const getLocalStorageData = async () =>
        {
            let data = await AsyncStorage.getItem('data')
            let loadingData = JSON.parse(data)

            setState({...state, user: loadingData?.user, token: loadingData?.token})
        } 

        getLocalStorageData()

    },[])

    return (
        <AuthContext.Provider value={[state,setState]}>
            {children}
        </AuthContext.Provider>
    )
}

export {AuthContext,AuthProvider}