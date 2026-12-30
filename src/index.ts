import express, { Application, Request, Response } from 'express';
import './config/database';
import { Budget } from './models/Budget';

const app: Application = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const b1 = new Budget("alimentation" , 1200 , 1);

console.log(b1);

console.log(b1.getLibelle());


app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});