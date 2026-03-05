const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Portfolio Backend API Running');
});

// Mock Contact Route
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;
    console.log(`New Message from ${name}:`, message);
    res.status(200).json({ success: true, message: 'Message received!' });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
