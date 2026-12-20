
const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors({
    origin: 'http://localhost:5173'
}));
app.use(express.json());

// Home API
app.get('/', (req, res) => {
    res.send('Smart Pond Backend is Running!');
});

// Sensor API
app.get('/api/sensors', (req, res) => {
    res.json({
        temperature: 28,
        ph: 7.2,
        dissolvedOxygen: 6.5,
        waterQuality: "Good"
    });
});

// Start Server
const PORT = 5000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});
