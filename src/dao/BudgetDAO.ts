import { Budget } from "../models/Budget";

export interface  BudgetDAO{
   create(monbudget : Budget) : Budget;
   findAll() : Budget[];
}