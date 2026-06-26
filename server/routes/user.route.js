import express from "express"
import { register, login, updateUser, isAuthenticated } from "../controllers/user.controller.js"

const router = express.Router()

router.post('/register',register)
router.post('/login',login)
router.put('/update-user/:id',isAuthenticated,updateUser)

export default router