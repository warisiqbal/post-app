//importing the required modules
const express = require('express');
const app = express();
const multer = require('multer');

//all middlewares 
app.use(express.json());

//setting up multer for file uploads
const upload  = multer({storage: multer.memoryStorage()});


//creating POST route to create a new post
app.post('/create-post',upload.single('image'),async (req,res)=>{
 console.log(req.body);
 console.log(req.file);
})



//exporting the app
module.exports = app;