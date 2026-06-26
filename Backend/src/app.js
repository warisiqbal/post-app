//importing the required modules
const express = require('express');
const multer = require('multer');
const uploadFile = require('./services/storage.service');
const postModel = require('./models/post.model');
const cors = require('cors');

const app = express();

//all middlewares 
app.use(express.json());
app.use(cors());

//setting up multer for file uploads
const upload  = multer({storage: multer.memoryStorage()});


//creating POST route to create a new post
app.post('/create-post',upload.single('image'),async (req,res)=>{
 console.log(req.body);
 console.log(req.file);

 const result = await uploadFile(req.file.buffer); //uploading the file to imagekit and getting the url in response
 const newPost = await postModel.create({
    image :result.url, //storing the url in the database
    caption : req.body.caption //storing the caption in the database
 })
 return res.status(201).json({
    message : "Post created successfully",
    post : newPost
 })
 console.log(result);
})

//creating GET route to get all posts
app.get('/posts',async (req,res)=>{
    const posts = await postModel.find(); //getting all posts from the database
    return res.status(200).json({
        message : "Posts fetched successfully",
        posts : posts
    })
})


//exporting the app
module.exports = app;