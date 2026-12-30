import express, { Application, Request, Response } from 'express';
import './config/database';
import { Budget } from './models/Budget';
import { BudgetDAOFactory } from './factory/BudgetDAOFactory';

const app: Application = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const dao = BudgetDAOFactory.getDAO();
console.log(dao.delete(8));
console.log(dao.findAll());

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});