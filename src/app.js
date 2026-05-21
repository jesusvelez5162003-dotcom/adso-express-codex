const express = require('express');
const cors = require('cors');
const path = require('path');
const config = require('./config/env');
const gameRoutes = require('./routes/gameRoutes');
const userRoutes = require('./routes/userRoutes');
const adminRoutes = require('./routes/adminRoutes');
const { notFound, errorHandler } = require('./middlewares/errorHandler');

const app = express();

app.use(cors({ origin: config.corsOrigin }));
app.use(express.json({ limit: '1mb' }));
app.use('/assets', express.static(path.join(__dirname, '..', 'public', 'assets')));

app.get('/', (req, res) => {
  res.json({
    ok: true,
    message: 'API backend de Away funcionando.',
    docs: 'Revisa README.md y la coleccion de Postman.'
  });
});

app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    message: 'Servidor activo.',
    timestamp: new Date().toISOString()
  });
});

app.use('/api/game', gameRoutes);
app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
