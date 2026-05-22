const router = require('express').Router();
const MoodEntry = require('../models/MoodEntry');

router.post('/save', async (req, res) => {
    try {
        const { userId, date, mood, notes, todos, water } = req.body;

        const newEntry = new MoodEntry({
            userId,
            date,
            mood,
            notes,
            todos,
            water: water || 0 
        });

        const savedEntry = await newEntry.save();
        res.status(200).json(savedEntry);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/user/:userId', async (req, res) => {
    try {
        const entries = await MoodEntry.find({ userId: req.params.userId }).sort({ date: -1 });
        res.status(200).json(entries);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;