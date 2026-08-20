const express = require('express');
const app = express();
const cors = require('cors');
const authRoute = require('./auth');

app.use(cors());
app.use(express.json());

// Mount the /api/auth route
app.use('/api/auth', authRoute);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
