import { useState } from "react";
import Balance from "./Balance";
import Form from "./Form";
import type { expense, expenseForm } from "../schemas/Expense";
import Table from "./Table";

type Props = {};

function CG({}: Props) {
  const [expenses, setExpenses] = useState<expense[]>([]);

  const handleAddExpense = (newExpense: expenseForm) => {
    setExpenses((prev) => [
      ...prev,
      { ...newExpense, id: crypto.randomUUID() },
    ]);
  };
  console.log(expenses);

  const handleDelExpense = (id: string) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  const balance = expenses.reduce((total, item) => {
    if (item.type === "Ingreso") return total + item.amount;
    return total - item.amount;
  }, 0);

  const scopes = ["Concepto", "Monto", "Categoria", "Tipo", ""];

  return (
    <div className="container">
      <div className="row">
        <div className="col">
          <Balance title="Balance:" balance={balance} />
        </div>
      </div>
      <div className="row">
        <div className="col">
          <Form onAddExpense={handleAddExpense} />
        </div>
      </div>
      <div className="row">
        <div className="col">
          <Table
            scopes={scopes}
            onDelContact={handleDelExpense}
            expenses={expenses}
          />
        </div>
      </div>
    </div>
  );
}

export default CG;
