const express = require('express');

const app = express();

// Import posts router
const postsRouter = require('./routes/posts.routes');

// Mount router
app.use('/api/v1/posts', postsRouter);

// START SERVER (THIS WAS MISSING)
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
