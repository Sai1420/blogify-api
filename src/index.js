const express = require('express');
const app = express();

const postsRouter = require('./routes/posts.routes');

app.use('/api/v1/posts', postsRouter);

module.exports = app;
