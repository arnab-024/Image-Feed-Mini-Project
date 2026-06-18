const mongoose = require('mongoose');
const PostSchema = new mongoose.Schema({
    Image: String,
    Caption: String
});
const PostModel = mongoose.model("Post", PostSchema);
module.exports = PostModel;