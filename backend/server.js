
// Load variables from .env into process.env.
// MUST be the very first line, before anything reads process.env.
require('dotenv').config();

const express = require('express');
const cors = require('cors');

const healthRoutes = require('./routes/healthRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

// ---------- 1. Global middleware ----------
app.use(cors());
app.use(express.json());

// ---------- 2. Routes ----------
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to the Smart Expense Tracker API'
  });
});

app.use('/api/health', healthRoutes);

// ---------- 3. Error handling (always LAST) ----------
app.use(notFound);
app.use(errorHandler);

// ---------- 4. Start the server ----------
const PORT = process.env.PORT || 5050;

app.listen(PORT, () => {
  console.log(
    `Server running in ${process.env.NODE_ENV || 'development'} mode on http://localhost:${PORT}`
  );
});
