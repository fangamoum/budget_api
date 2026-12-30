import { BudgetDAO } from "../dao/BudgetDAO";
import { BudgetDAODB } from "../dao/BudgetDAODB";

export class BudgetDAOFactory {
    private static instance : BudgetDAO = new BudgetDAODB;

    static getDAO() : BudgetDAO {
        return this.instance;
    }
}