import mongoose from 'mongoose'

const db = () =>
{
    try 
    {
        const con = mongoose.connect(process.env.MONGO_URL)

        console.log('Database connected successfully')
    } 
    catch (error) 
    {
        console.log(error)
    }
}

export {db}