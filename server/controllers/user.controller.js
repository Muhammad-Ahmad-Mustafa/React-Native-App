import User from "../models/User.js"
import jwt from 'jsonwebtoken'

const register = async (req,res) =>
{
    try 
    {
        const {name,email,password} = req.body 

        console.log(name,email,password);

        if(!name || !email || !password)
        {
            return res.status(400).json({message: 'Please provide all credentials', success: false})
        }

        const user = await User.findOne({email})

        if(user)
        {
            return res.status(400).json({message: 'User already register', success: false})
        }

        const newUser = await User.create({name,email,password})

        console.log(newUser)

        return res.status(200).json({message: 'User register successfully', success: true,newUser})

    } 
    catch (error) 
    {
        console.log('Error : ',error);
        return res.status(500).json({message: 'Internal Server Error', success: false})
    }
}


const login = async (req,res) =>
{
    try 
    {
        const email = req.body.email
        const password = req.body.password

        // console.log(email,password)

        if(!email || !password)
        {
            return res.status(400).json({message: 'Please provide all credentials', success: false})
        }

        var user = await User.findOne({email})

        if(!user)
        {
            return res.status(404).json({message: 'User not register', success: false})
        }

        if(user.password!==password)
        {
            return res.status(401).json({message: 'Invalid Password', success: false})
        }

        user.password = undefined // for hiding this field

        const token = jwt.sign({id: user._id,email: user.email}, process.env.JWT_SECRET, {expiresIn: '30m'})

        return res.status(200).json({message: 'Login successfully', success: true,user,token})

    } 
    catch (error) 
    {
        console.log('Error : ',error);
        return res.status(500).json({message: 'Internal Server Error', success: false})
    }
}

const updateUser = async (req,res) =>
{
    try 
    {
        const id = req.params.id 

        const {name,email,password} = req.body

        var user = await User.findById(id)

        if(!user)
        {
            return res.status(400).json({message: 'User not registered', success: false})
        }

        const updateData = {

        }

        if(name) updateData.name = name 
        if(email) updateData.email = email 
        if(password) updateData.password = password 

        const updatedUser = await User.findByIdAndUpdate(id,updateData,{new: true, runValidators: true})
    
        return res.status(200).json({message: 'User updated successfully', success: true,updatedUser})

    } 
    catch (error) 
    {
        console.log('Error : ',error);
        return res.status(500).json({message: 'Internal Server Error', success: false})
    }

}

// Middleware

const isAuthenticated = (req,res,next) =>
{
    try 
    {
        const bearerToken = req.headers.authorization 

        if(!bearerToken || !bearerToken.startsWith('Bearer '))
        {
            return res.status(401).json({success: false, message: 'No token, authorization denied'})
        }

        const token = bearerToken.split(' ')[1]

        const verifyToken = jwt.verify(token,process.env.JWT_SECRET)

        req.user = verifyToken // passing user info in .user variable

        if(!verifyToken)
        {
            return res.status(400).json({message: 'Unauthorized User', success: false,})
        }
        
        next()
    } 
    catch (error) 
    {
        console.log('Error : ',error)

        if(error.name === 'TokenExpiredError')
        {
            return res.status(401).json({message: 'Token is expired, Please login again to update.'})
        }

        return res.status(500).json({message: 'Internal Server Error', success: false})
    }
}

export {register,login,updateUser,isAuthenticated}