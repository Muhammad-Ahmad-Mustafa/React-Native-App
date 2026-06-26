import Post from "../models/Post.js"

const createPost = async (req,res) =>
{
    try 
    {
        const {title,description} = req.body 

        console.log(title,description)

        if(!title || !description)
        {
            return res.status(400).json({message: 'Please provide title & description', success: false})
        }

        const id = req.user.id

        const post = await Post.create({title,description,postedBy: id})

        return res.status(200).json({message: 'Post created successfully', success: true,post})

    } 
    catch (error) 
    {
        console.log('Error : ',error);
        return res.status(500).json({message: 'Internal Server Error', success: false})
    }
}


const updatePost = async (req,res) =>
{
    try 
    {
        const {title,description} = req.body 

        console.log(title,description)

        if(!title || !description)
        {
            return res.status(400).json({message: 'Please provide title & description', success: false})
        }

        const id = req.user.id

        const post = await Post.create({title,description,postedBy: id})

        return res.status(200).json({message: 'Post created successfully', success: true,post})

    } 
    catch (error) 
    {
        console.log('Error : ',error);
        return res.status(500).json({message: 'Internal Server Error', success: false})
    }
}

const getAllPost = async (req,res) =>
{
    try 
    {
        const posts = await Post.find().populate('postedBy', '_id name').sort({createdAt: -1})

        // console.log('All Post here ',posts);

        return res.status(200).json({message: 'Post founds successfully', success: true, posts})

    } 
    catch (error) 
    {
        console.log('Error : ',error);
        return res.status(500).json({message: 'Internal Server Error', success: false})
    }

}

const getUserPost = async (req,res) =>
{
    try 
    {
        const id = req.user.id // assign login user id

        const posts = await Post.find({postedBy: id}).sort({createdAt: -1})

        return res.status(200).json({message: 'Post founds successfully', success: true, posts})

    } 
    catch (error) 
    {
        console.log('Error : ',error);
        return res.status(500).json({message: 'Internal Server Error', success: false})
    }
}

const deleteUserPost = async (req,res) =>
{
    try 
    {
        const id = req.params.id

        await Post.findByIdAndDelete({_id: id})

        return res.status(200).json({message: 'Post deleted successfully', success: true})

    } 
    catch (error) 
    {
        console.log('Error : ',error);
        return res.status(500).json({message: 'Internal Server Error', success: false})
    }
}



export {createPost,updatePost,getAllPost,getUserPost,deleteUserPost}