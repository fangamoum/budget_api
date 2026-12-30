import db from "../config/database";
import { Budget } from "../models/Budget";
import { BudgetDAO } from "./BudgetDAO";

export class BudgetDAODB implements BudgetDAO{
    create(monbudget: Budget): Budget {
         const result = db.prepare (
             'INSERT INTO budget(libelle , plafond_mensuel , id_user) VALUES(?,?,?)'
         ).run(monbudget.libelle, monbudget.plafondMensuel, monbudget.idUser);

         return new Budget(
            monbudget.libelle,
            monbudget.plafondMensuel,
            monbudget.idUser,
            Number(result.lastInsertRowid)
         );
    }

    findAll(): Budget[] {
        const rows = db.prepare('SELECT * FROM budget').all() as any[];

        return rows.map(
            (row) =>
                new Budget(
                    row.libelle,
                    row.plafond_mensuel,
                    row.id_user,
                    row.id
                )
        );
    }

    findById(id: number): Budget | undefined {
        const row = db.prepare('SELECT * FROM budget Where id = ?').get(id) as any;

        if (!row){
            return undefined;
        }

        return new Budget(
            row.libelle,
            row.plafond_mensuel,
            row.id_user,
            row.id
        );
    }

    update(id: number, budget: Budget): Budget | undefined {
        const result = db.prepare(
            'UPDATE budget SET libelle = ? , plafond_mensuel = ? , id_user = ? Where id = ?'
        ).run(budget.libelle, budget.plafondMensuel,budget.idUser,id);

        if (result.changes === 0) {
            return undefined;
        }

        return new Budget (
            budget.libelle,
            budget.plafondMensuel,
            budget.idUser,
            id
        );
    }

    delete(id: number): boolean {
         const result = db.prepare('DELETE FROM budget WHERE id = ?').run(id);
         return result.changes > 0;
  }
}
