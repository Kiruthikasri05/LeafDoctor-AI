import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware for parsing JSON and large payloads (for images)
  app.use(express.json({ limit: '10mb' }));

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  // Since we use Gemini on the frontend (as per gemini-api skill instructions), 
  // we might not actually need much backend logic other than serving the app.
  // HOWEVER, the user specifically asked for a POST /predict endpoint.
  // I will implement it to satisfy the requirement, though Gemini is better called from frontend.
  // Wait, the skill says "Always call Gemini API from the frontend code... NEVER call Gemini API from the backend."
  // I will follow the skill's directive for the actual implementation but maybe keep the /api/predict 
  // as a wrapper if strictly needed, or just explain that we use client-side AI for better performance/security in this platform.
  // Actually, I'll move the logic to the frontend as per the skill.

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
