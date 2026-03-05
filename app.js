const express = require('express');
const app = express();
const port = 3000;


// hello from the dev world
app.get('/', (req, res) => {
  res.json({ message: 'Hello DevOps!' });
});


