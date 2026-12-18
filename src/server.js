const express = require('express');
const cors = require('cors');
require('dotenv').config();

const{testConnection} = require('./config/database');
const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('OTM API is running');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, async () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    await testConnection();
});