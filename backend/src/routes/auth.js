const express = require('express');
const router = express.Router();
const pool = require('../db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET;

// Registration
router.post('/register', async (req, res) =>
{
    const { email, password } = req.body;

    try
    {
        const passHash = await bcrypt.hash(password, 10);
        const result = await pool.query(
            'INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id, email',
            [email, passHash]);
    }
    catch(err)
    {
        console.error(err);
        res.status(500).json({error: 'Registration failed'});
    }
});

// Login
router.post('/login', async(req, res)=>
{
    const { email, password } = req.body;
    try
    {
        const result = await pool.query('SELECT * FROM users WHERE email=$1',
        [email]);

        if(result.rows.length === 0) return res.status(400).json({error: 'User not found.'});

        const user = result.rows[0];
        const valid = await bcrypt.compare(password, user.password_hash);
        if(!valid) return res.status(400).json({error: 'Invalid Password'});

        const token = jwt.sign({id: user.id, email: user.email}, JWT_SECRET, {expiresIn: '12h'});
        res.json({token});
    }
    catch(err)
    {
        console.error(err);
        res.status(500).json({error: 'Login failed'});
    }
});

module.exports = router;