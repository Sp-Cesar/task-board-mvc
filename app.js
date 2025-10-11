require('dotenv').config();
const express = require('express');
const app = express();

app.use(express.static('public'));

// Middlewares obtener formulario
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.set('view engine', 'ejs');

app.use('/', require('./routes'));

const port = 3000;
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
