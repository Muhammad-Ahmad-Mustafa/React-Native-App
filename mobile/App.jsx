import React, { useContext } from 'react'
import { StatusBar } from 'react-native'
import {NavigationContainer} from '@react-navigation/native'
import {createNativeStackNavigator} from '@react-navigation/native-stack'
import Register from './screens/Register'
import Login from './screens/Login'
import Home from './screens/Home'
import MyPost from './screens/MyPost'
import Post from './screens/Post'
import Account from './screens/Account'
import { AuthContext, AuthProvider } from './context/authContext'
import { PostProvider } from './context/postContext'
import Header from './components/Menus/Header'
import Footer from './components/Menus/Footer'


const Stack = createNativeStackNavigator()

function AppNavigator() 
{
  const [state] = useContext(AuthContext)

  const authenticatedUser = state?.user && state?.token

  return (
    <Stack.Navigator initialRouteName="Login">
      {authenticatedUser ?
        (
          <>
            <Stack.Screen name="Home" component={Home} options={{headerBackTitle: 'Back', title: 'Home', headerRight: ()=> <Header /> }} />
            <Stack.Screen name="Post" component={Post} options={{headerBackTitle: 'Back', title: 'Post', headerRight: ()=> <Header /> }} />
            <Stack.Screen name="MyPost" component={MyPost} options={{headerBackTitle: 'Back', title: 'MyPost', headerRight: ()=> <Header /> }} />
            <Stack.Screen name="Account" component={Account} options={{headerBackTitle: 'Back', title: 'Account', headerRight: ()=> <Header /> }} />
          </>
        ) :
        (
          <>
            <Stack.Screen name="Register" component={Register} options={{ headerShown: false }} />
            <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
          </>
        )}
    </Stack.Navigator>
  )
}

export default function App() 
{
  return (
    <AuthProvider>
      <PostProvider>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </PostProvider>
    </AuthProvider>
  )
}