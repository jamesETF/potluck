const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'potluck-data.json');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Initialize data file if it doesn't exist
function initDataFile() {
    if (!fs.existsSync(DATA_FILE)) {
        fs.writeFileSync(DATA_FILE, JSON.stringify({ dishes: [] }, null, 2));
    }
}

// Read data from file
function readData() {
    initDataFile();
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
}

// Write data to file
function writeData(data) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// GET all dishes
app.get('/api/dishes', (req, res) => {
    try {
        const data = readData();
        res.json(data.dishes);
    } catch (error) {
        res.status(500).json({ error: 'Failed to read dishes' });
    }
});

// POST a new dish
app.post('/api/dishes', (req, res) => {
    try {
        const { name, dish, category, recipe } = req.body;
        
        // Validation
        if (!name || !dish || !category) {
            return res.status(400).json({ error: 'Name, dish, and category are required' });
        }

        const data = readData();
        
        // Check if this person has already submitted
        const existingSubmission = data.dishes.find(
            d => d.name.toLowerCase().trim() === name.toLowerCase().trim()
        );
        
        if (existingSubmission) {
            return res.status(409).json({ 
                error: 'You have already submitted a dish!',
                existingDish: existingSubmission.dish
            });
        }

        // Add new dish
        const newDish = {
            id: Date.now().toString(),
            name: name.trim(),
            dish: dish.trim(),
            category,
            recipe: recipe ? recipe.trim() : null,
            submittedAt: new Date().toISOString()
        };

        data.dishes.push(newDish);
        writeData(data);

        res.status(201).json(newDish);
    } catch (error) {
        res.status(500).json({ error: 'Failed to add dish' });
    }
});

// DELETE a dish (admin feature)
app.delete('/api/dishes/:id', (req, res) => {
    try {
        const { id } = req.params;
        const data = readData();
        
        const index = data.dishes.findIndex(d => d.id === id);
        if (index === -1) {
            return res.status(404).json({ error: 'Dish not found' });
        }

        data.dishes.splice(index, 1);
        writeData(data);

        res.json({ message: 'Dish removed successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to remove dish' });
    }
});

// Serve the main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`🦃 Friendsgiving Potluck server running at http://localhost:${PORT}`);
    initDataFile();
});
