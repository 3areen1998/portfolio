const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// The home route (Fixes "Cannot GET /")
app.get('/', (req, res) => {
    res.send('Welcome to the Areen Media Serv API!');
});

// Your existing test route
app.get('/api/test', (req, res) => {
    res.json({ message: "Hello from your new backend server!" });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});