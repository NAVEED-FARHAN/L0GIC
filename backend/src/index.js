import 'dotenv/config';
import express from 'express';
import session from 'express-session';
import pgSession from 'connect-pg-simple';
import cors from 'cors';
import pool from './db.js';
import authRoutes from './routes/auth.js';
import gamesRoutes from './routes/games.js';

const app = express();
const PgStore = pgSession(session);

app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}));

app.use(express.json());

app.use((req, res, next) => {
    if (req.method === 'POST') {
        console.log(`POST ${req.url} - Body:`, JSON.stringify(req.body));
    }
    next();
});

app.use(session({
    store: new PgStore({ pool }),
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    }
}));

app.use('/api/auth', authRoutes);
app.use('/api/games', gamesRoutes);

app.get('/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Backend running on :${PORT}`));
