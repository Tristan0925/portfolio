import dotenv from 'dotenv';
import express from 'express';
import contactHandler from './server/contact.js';
import projectsHandler from './server/projects.js';

dotenv.config({ path: '.env.local' });

const app = express();
app.use(express.json({ limit: '10kb' }));
app.get('/api/projects', projectsHandler);
app.post('/api/contact', contactHandler);

const port = Number(process.env.API_PORT || 3001);
app.listen(port, () => {
  console.log(`Portfolio API listening on http://localhost:${port}`);
});
