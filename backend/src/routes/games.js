import express from 'express';
import pool from '../db.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

router.post('/:slug/submit', requireAuth, async (req, res) => {
    const { slug } = req.params;
    const { answer } = req.body;
    const userId = req.session.userId;

    try {
        // Load correct answer from game.json (in production, cache this)
        const fs = await import('fs/promises');
        const gameData = JSON.parse(await fs.readFile(`./games/${slug}/game.json`, 'utf-8'));

        const acceptable = [gameData.correctAnswer, ...(gameData.acceptableAnswers || [])];
        const isCorrect = acceptable.some(a => a.toLowerCase().trim() === answer.toLowerCase().trim());

        await pool.query(
            'INSERT INTO attempts (user_id, game_slug, answer_submitted, is_correct) VALUES ($1, $2, $3, $4)',
            [userId, slug, answer, isCorrect]
        );

        await pool.query('UPDATE users SET last_active_at = NOW() WHERE id = $1', [userId]);

        res.json({ correct: isCorrect, explanation: isCorrect ? gameData.explanation : null });
    } catch (err) {
        res.status(500).json({ error: 'Submission failed' });
    }
});

router.get('/progress', requireAuth, async (req, res) => {
    const userId = req.session.userId;

    try {
        const result = await pool.query(
            'SELECT game_slug, is_correct FROM attempts WHERE user_id = $1 ORDER BY submitted_at DESC',
            [userId]
        );
        res.json({ attempts: result.rows });
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch progress' });
    }
});

export default router;
