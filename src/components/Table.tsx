import type { expense } from "../schemas/Expense";
import Button from "./Button";
import { formatCurrency } from "./utils";

type Props = {
  expenses: expense[];
  onDelContact: (id: string) => void;
  scopes: string[];
};

function Table({ expenses, onDelContact, scopes }: Props) {
  return (
    <div className="container p-2 mt-3 shadow rounded">
      <table className="table table-striped table-hover">
        <thead>
          <tr>
            {scopes.map((s) => (
              <th scope="col">{s}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {expenses.map((c) => (
            <tr
              style={{ cursor: "pointer" }}
              key={c.id}
              className={`${
                c.type == "Gasto" ? "table-danger" : "table-success"
              }`}
            >
              <td>{c.concept}</td>
              <td>{formatCurrency(c.amount)}</td>
              <td>{c.category}</td>
              <td>{c.type}</td>
              <td className="text-end">
                <Button
                  className="btn-sm"
                  onClick={() => onDelContact(c.id)}
                  variant="danger"
                >
                  Eliminar
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Table;
