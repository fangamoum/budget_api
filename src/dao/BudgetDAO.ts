import { Budget } from "../models/Budget";

export interface  BudgetDAO{
   create(monbudget : Budget) : Budget;
   findAll() : Budget[];
   findById(id : number) : Budget | undefined;
   update(id: number , budget: Budget) : Budget | undefined;
}