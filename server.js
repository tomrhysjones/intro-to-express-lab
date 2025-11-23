// server.js

const express = require('express');
const app = express();

// just a simple home page so we see something at /
app.get('/', (req, res) => {
  res.send('Welcome to the Intro to Express Lab');
});

// 1. Be Polite, Greet the User
// /greetings/<username>
app.get('/greetings/:username', (req, res) => {
  const username = req.params.username;
  res.send(`Hello there, ${username}! What a delight it is to see you.`);
});

// 2. Rolling the Dice
// /roll/<number-parameter>
app.get('/roll/:number', (req, res) => {
  const maxNumber = Number(req.params.number);

  if (isNaN(maxNumber)) {
    // not a number
    res.send('You must specify a number.');
  } else {
    // random whole number between 0 and maxNumber (inclusive)
    const randomRoll = Math.floor(Math.random() * (maxNumber + 1));
    res.send(`You rolled a ${randomRoll}.`);
  }
});

// 3. I Want THAT One!  (collectibles)
const collectibles = [
  { name: 'shiny ball', price: 5.95 },
  { name: 'autographed picture of a dog', price: 10 },
  { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
];

// /collectibles/<index-parameter>
app.get('/collectibles/:index', (req, res) => {
  const index = Number(req.params.index);
  const item = collectibles[index];

  if (!item) {
    res.send('This item is not yet in stock. Check back soon!');
  } else {
    res.send(
      `So, you want the ${item.name}? For ${item.price}, it can be yours!`
    );
  }
});

// 4. Filter Shoes by Query Parameters
const shoes = [
  { name: 'Birkenstocks', price: 50, type: 'sandal' },
  { name: 'Air Jordans', price: 500, type: 'sneaker' },
  { name: 'Air Mahomies', price: 501, type: 'sneaker' },
  { name: 'Utility Boots', price: 20, type: 'boot' },
  { name: 'Velcro Sandals', price: 15, type: 'sandal' },
  { name: 'Jet Boots', price: 1000, type: 'boot' },
  { name: 'Fifty-Inch Heels', price: 175, type: 'heel' }
];

// /shoes?min-price=...&max-price=...&type=...
app.get('/shoes', (req, res) => {
  let filteredShoes = shoes.slice(); // start with all shoes

  const minPrice = Number(req.query['min-price']);
  const maxPrice = Number(req.query['max-price']);
  const type = req.query.type;

  if (!isNaN(minPrice)) {
    filteredShoes = filteredShoes.filter(shoe => shoe.price >= minPrice);
  }

  if (!isNaN(maxPrice)) {
    filteredShoes = filteredShoes.filter(shoe => shoe.price <= maxPrice);
  }

  if (type) {
    filteredShoes = filteredShoes.filter(shoe => shoe.type === type);
  }

  // send back the list (could be filtered or full)
  res.send(filteredShoes);
});

// app listens on port 3000
app.listen(3000, () => {
  console.log('Express app is listening on port 3000');
});
