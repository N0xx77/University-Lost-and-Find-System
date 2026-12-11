import express from 'express';
import { PORT } from './config/env.js';
import connectToDatabase from './Database/db.js';

const app = express();

app.use(express.json());

const startServer = async () => {
    await connectToDatabase();

    app.listen(PORT, async () => {
        console.log(`Lost & Found System running on http://localhost:${PORT}`);
    });
};

startServer();

export default app;
