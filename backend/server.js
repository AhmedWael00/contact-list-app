const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/contactListDB')
    .then(() => console.log('✅ MongoDB Connected!'))
    .catch(err => console.error('❌ Connection Error:', err));

const contactSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String
});

const Contact = mongoose.model('Contact', contactSchema);

async function seedDatabase() {
    const count = await Contact.countDocuments();
    if (count === 0) {
        const contacts = [
            { name: "Ahmed Wael", email: "ahmed@test.com", phone: "01012345678" },
            { name: "Sarah Ali", email: "sarah@test.com", phone: "01198765432" },
            { name: "Mohamed Hany", email: "mohamed@test.com", phone: "01234567890" }
        ];
        await Contact.insertMany(contacts);
        console.log("ℹ️ Database seeded with initial contacts.");
    }
}
seedDatabase();

app.get('/api/contacts', async (req, res) => {
    try {
        const contacts = await Contact.find();
        res.json(contacts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});