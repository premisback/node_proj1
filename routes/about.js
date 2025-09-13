
const express = require('express');
const router = express.Router();
const path = require('path');

function sessionCheck(req, res, next) {
  if (req.session && req.session.user) {
    next();
  } else {
    res.redirect('/login');
  }
}



router.get('/', (req, res) => {
  res.render('about/about', { user: req.session.user });
});


router.get('/company', sessionCheck, (req, res) => {
  res.render('about/company', { user: req.session.user });
});

module.exports = router;
