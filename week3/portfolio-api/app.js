const express = require('express');
const logger = require('./middleware/logger');
const { notFound, errorHandler } = require('./middleware/errorHandler');
const profileRoutes = require('./routes/profileRoutes');
const skillRoutes = require('./routes/skillRoutes');

const app = express();
const PORT = 3000;

app.use(logger);
app.use(express.json());

app.use('/api/profiles', profileRoutes);
app.use('/api/skills', skillRoutes);

// These two must stay after the routes
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
