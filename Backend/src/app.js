const express = require('express');
const app = express();
const cors = require('cors');
app.use(cors()); // Enable CORS for all routes and to allow requests from any origin
const uploadFile = require('./services/storage.service.js');
const PostModel = require('./models/post.model.js');
const multer = require('multer');
app.use(express.json());

const upload = multer({storage: multer.memoryStorage()});

app.post('/create-post', upload.single('Image'), async (req, res) => {
    console.log(req.body);
    console.log(req.file);
    const result = await uploadFile(req.file.buffer);

    const newPost = await PostModel.create({
        Image: result.url,
        Caption: req.body.Caption
    });
    return res.status(201).json({
        message: "Post created successfully",
        post: newPost
    });
});

app.get("/posts", async (req, res) => {
    const posts = await PostModel.find();
    return res.status(200).json({
        message: "Posts fetched successfully",
        posts: posts
    });
});

module.exports = app;