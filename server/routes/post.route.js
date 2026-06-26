import express from "express"
import { createPost, deleteUserPost, getAllPost, getUserPost } from "../controllers/post.controller.js"
import { isAuthenticated } from "../controllers/user.controller.js"

const router = express.Router()

// router.post('/create-post', createPost)
router.post('/create-post', isAuthenticated, createPost)
router.get('/get-all-post', getAllPost)
router.get('/get-user-post', isAuthenticated, getUserPost)
router.delete('/delete-post/:id', isAuthenticated, deleteUserPost)

export default router