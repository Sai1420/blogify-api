const express = require('express');
const router = express.Router();

const postController = require('../controllers/posts.controller');

// GET all posts
router.get('/', postController.getAllPosts);

// GET post by id
router.get('/:id', postController.getPostById);

module.exports = router;
