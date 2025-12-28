const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});


app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views/index.html'));
});

app.get('/search', (req, res) => {
    const q = req.query.q;

    if (!q) {
        return res.status(400).send('400 Bad Request: Missing search query');
    }

    res.send(`
        <h1>Search Results</h1>
        <p>You searched for: <strong>${q}</strong></p>
        <a href="/">Back to Home</a>
    `);
});

app.get('/item/:id', (req, res) => {
    const id = req.params.id;

    if (!id) {
        return res.status(400).send('400 Bad Request: Missing item ID');
    }

    res.send(`
        <h1>Item Page</h1>
        <p>Item ID: <strong>${id}</strong></p>
        <a href="/">Back to Home</a>
    `);
});

app.post('/contact', (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).send('400 Bad Request: All fields are required');
    }

    const contactData = {
        name,
        email,
        message,
        date: new Date().toISOString()
    };

    fs.writeFile(
        'contacts.json',
        JSON.stringify(contactData, null, 2),
        err => {
            if (err) {
                return res.status(500).send('500 Server Error');
            }
            res.send('Message saved successfully');
        }
    );
});

app.get('/api/info', (req, res) => {
    res.json({
        project: "Assignment 2 – Part 1",
        course: "Web Development",
        author: "Student Name",
        year: 2025
    });
});

app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, 'views/404.html'));
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
