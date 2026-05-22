const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const moodRoutes = require('./routes/mood');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/mood', moodRoutes);

app.get('/', (req, res) => {
    res.send('Сервер мудтрекера успішно запущено! ☕');
});

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/moodtracker';

mongoose.connect(MONGO_URI)
    .then(() => console.log('🍃 Успішно підключено до MongoDB!'))
    .catch(err => console.error('Помилка підключення до БД:', err));

app.listen(PORT, () => {
    console.log(`🚀 Сервер працює на порту ${PORT}`);
});