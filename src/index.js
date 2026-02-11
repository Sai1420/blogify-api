const express = require('express');
const app = express();

// Global middleware
app.use(express.json());

// Import MASTER router
const mainRouter = require('./routes/index');

// Mount versioned API
app.use('/api/v1', mainRouter);

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
