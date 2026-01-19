require('dotenv').config();
const express = require('express');
const cors = require('cors');

// Routes Dec
const auth = require('./routes/auth');

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', auth);


// Server setup
app.get('/', (req, res) => {
    res.send('MetriCore Backend Running');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
