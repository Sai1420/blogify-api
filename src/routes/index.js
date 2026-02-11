const express = require('express');
const router = express.Router();

// Import resource routers
const postsRouter = require('./posts.routes');

// Mount resource routers
router.use('/posts', postsRouter);

module.exports = router;
