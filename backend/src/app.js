const express = require('express');
const cors = require('cors');
const usersRouter = require('./routes/users');
const { errorHandler } = require('./utils/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/users', usersRouter);

app.get('/', (req, res) => res.json({ message: 'User Management API' }));

// Error handler (should be last)
app.use(errorHandler);

module.exports = app;
