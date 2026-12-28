import express, { Application, Request, Response } from 'express';

const app: Application = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Route de test pour vérifier que le serveur tourne
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', message: 'Le serveur fonctionne' });
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});