import { formatCurrency } from "./utils";

type Props = {
  title: string;
  balance: number;
};

function Balance({ title, balance }: Props) {
  const backgroundClass = balance >= 0 ? "bg-success" : "bg-danger";

  return (
    <div className={`${backgroundClass} text-white p-2 mt-3 rounded shadow`}>
      <h2>{title}</h2>
      <h4 className="fw-bold">{formatCurrency(balance)}</h4>
    </div>
  );
}

export default Balance;
