const express = require('express');
const app = express();

// Middleware to parse JSON
app.use(express.json());

// Port
const PORT = 3001;

// Routes

// GET /dashboard
app.get('/dashboard', (req, res) => {
  res.send('Welcome user');
});

// POST /add-product
app.post('/add-product', (req, res) => {
  res.send('Product added');
});

// PUT /edit-product
app.put('/edit-product', (req, res) => {
  res.send('Product updated');
});

// DELETE /delete-product
app.delete('/delete-product', (req, res) => {
  res.send('Product Deleted');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
