import express from "express"
import morgan from 'morgan'
import cors from 'cors'
import { db } from "./config/db.js"
import UserRouter from './routes/user.route.js'
import PostRouter from './routes/post.route.js'
import dotenv from 'dotenv'
dotenv.config()

const app = express()
const PORT = process.env.PORT || 4001

// middlewares

// app.use(cors())
app.use(
    cors({
        origin: "*",
        credentials: true,
    })
);
app.use(express.json())
app.use(morgan('dev'))
app.use('/user',UserRouter)
app.use('/post',PostRouter)


app.listen(PORT,()=>
{
    db()
    console.log(`Server is running on ${PORT}`);
})