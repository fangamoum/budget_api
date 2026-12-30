import express, { Application, Request, Response } from 'express';
import './config/database';
import { Budget } from './models/Budget';
import { BudgetDAOFactory } from './factory/BudgetDAOFactory';

const app: Application = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const dao = BudgetDAOFactory.getDAO();

const b1 = new Budget("alimentation" , 1200 , 1);
const budgets = dao.findAll()
const trouve = dao.findById(2);
const absent = dao.findById(100);
const nb_budget = budgets.length;
console.log(nb_budget);
console.log(absent);


app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});