const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    image: String,
    caption: String,
})
const postModel = mongoose.model('post', postSchema); //creating a model for the post collection in the database

module.exports = postModel;