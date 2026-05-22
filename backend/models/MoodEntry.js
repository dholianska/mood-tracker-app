const mongoose = require('mongoose');

const MoodEntrySchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: String, required: true }, 
    mood: { type: String, required: true }, 
    notes: { type: String, default: "" },
    water: { type: Number, default: 0 }, 
    todos: [
        {
            text: { type: String },
            completed: { type: Boolean, default: false }
        }
    ]
}, { timestamps: true });

const MoodEntry = mongoose.model('MoodEntry', MoodEntrySchema);

mongoose.connection.once('open', async () => {
    try {
        await MoodEntry.collection.dropIndex('userId_1_date_1');
        console.log('--- Старий унікальний індекс успішно видалено з бази! 🎉 ---');
    } catch (err) {
    }
});

module.exports = MoodEntry;