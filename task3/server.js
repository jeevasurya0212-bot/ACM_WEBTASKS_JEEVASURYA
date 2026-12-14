const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// HOME ROUTE
app.get('/', (req, res) => {
    res.send('MovieVault Backend is Running!');
});

// TEST DATABASE CONNECTION
app.get('/test-db', async (req, res) => {
    try {
        const result = await pool.query('SELECT NOW()');

        res.json({
            message: 'Database connected successfully!',
            time: result.rows[0].now
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Database connection failed' });
    }
});

// 1. GET - Retrieve all movies
app.get('/movies', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM movies ORDER BY id ASC'
        );

        res.json(result.rows);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch movies' });
    }
});

// 2. POST - Add a new movie
app.post('/movies', async (req, res) => {
    try {
        const { title, genre, status } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                error: 'Movie title is required'
            });
        }

        const result = await pool.query(
            `INSERT INTO movies (title, genre, status)
             VALUES ($1, $2, $3)
             RETURNING *`,
            [title.trim(), genre || '', status || 'Planning']
        );

        res.status(201).json({
            message: 'Movie added successfully!',
            movie: result.rows[0]
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to add movie' });
    }
});

// 3. PUT - Update an existing movie
app.put('/movies/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { title, genre, status } = req.body;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({ error: 'Invalid movie ID' });
        }

        if (!title || !title.trim()) {
            return res.status(400).json({
                error: 'Movie title is required'
            });
        }

        const result = await pool.query(
            `UPDATE movies
             SET title = $1, genre = $2, status = $3
             WHERE id = $4
             RETURNING *`,
            [title.trim(), genre || '', status || 'Planning', id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                error: 'Movie not found'
            });
        }

        res.json({
            message: 'Movie updated successfully!',
            movie: result.rows[0]
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to update movie' });
    }
});

// 4. DELETE - Remove a movie
app.delete('/movies/:id', async (req, res) => {
    try {
        const { id } = req.params;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({ error: 'Invalid movie ID' });
        }

        const result = await pool.query(
            'DELETE FROM movies WHERE id = $1 RETURNING *',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                error: 'Movie not found'
            });
        }

        res.json({
            message: 'Movie deleted successfully!',
            movie: result.rows[0]
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to delete movie' });
    }
});

// START SERVER
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`MovieVault backend running on port ${PORT}`);
});