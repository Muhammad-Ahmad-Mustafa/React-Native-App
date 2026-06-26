import React,{useState,useEffect, createContext, useContext} from 'react'
import API from '../api/api'
import axios from 'axios'
import { AuthContext } from './authContext'


const PostContext = createContext()

const PostProvider = ({children}) =>
{

    const [state] = useContext(AuthContext)

    const [post,setPost] = useState([])

    const fetchAllPost = async () =>
    {
        try 
        {
            const response = await API.get('/post/get-all-post')

            setPost(response.data.posts)
        } 
        catch (error) 
        {
            console.log(error)
        }
    }

    useEffect(()=> {
        fetchAllPost()
    },[])

    return(
        <PostContext.Provider value={[post,setPost]}>
            {children}
        </PostContext.Provider>
    )
}

export {PostContext,PostProvider}