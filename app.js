const express = require('express');
const path = require('path');
const app = express();
require('dotenv').config();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
const session = require('express-session');
app.use(session({
  secret: process.env.DB_USER,
  resave: false,
  saveUninitialized: true
}));

const indexRouter = require('./routes/index');
const aboutRouter = require('./routes/about');

app.use('/', indexRouter);
app.use('/about', aboutRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
