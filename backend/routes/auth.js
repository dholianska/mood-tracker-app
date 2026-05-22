const router = require('express').Router();
const User = require('../models/User');

router.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        
        const userExists = await User.findOne({ email });
        if (userExists) return res.status(400).json({ message: "Такий email вже зареєстрований" });

        const newUser = new User({ name, email, password });
        const savedUser = await newUser.save();
        res.status(201).json({ userId: savedUser._id, name: savedUser.name });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        
        if (!user || user.password !== password) {
            return res.status(400).json({ message: "Неправильний email або пароль" });
        }

        res.status(200).json({ userId: user._id, name: user.name });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/change-password', async (req, res) => {
    try {
        const { userId, oldPassword, newPassword } = req.body;
        const user = await User.findById(userId);
        
        if (!user || user.password !== oldPassword) {
            return res.status(400).json({ message: "Неправильний старий пароль" });
        }

        user.password = newPassword;
        await user.save();
        res.status(200).json({ message: "Пароль успішно оновлено!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;