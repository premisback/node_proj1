
const express = require('express');
const router = express.Router();
const path = require('path');
const authService = require('../services/authService');

router.get('/', (req, res) => {
  res.render('index');
});


router.get('/login', (req, res) => {
  res.render('auth/login');
});

router.post('/login', (req, res) => {
  const { username, password } = req.body;
  authService.loginUser(username, password, (err, user) => {
    if (err) return res.status(500).send('Database error');
    if (user) {
      req.session.user = user;
      res.redirect('/about');
    } else {
      res.render('auth/login', { error: 'Invalid credentials' });
    }
  });
});

router.get('/register', (req, res) => {
  res.render('auth/register');
});

module.exports = router;
