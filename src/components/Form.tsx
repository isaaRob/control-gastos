import Input from "./Input";
import Select from "./Select";
import {
  categoryTypes,
  expenseSchemas,
  typeTypes,
  type expenseForm,
} from "../schemas/Expense";
import Button from "./Button";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

type Props = { onAddExpense: (data: expenseForm) => void };

function Form({ onAddExpense }: Props) {
  const methods = useForm({
    resolver: zodResolver(expenseSchemas),
  });

  const handleSubmit = (data: expenseForm) => {
    onAddExpense(data);
    methods.reset();
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(handleSubmit)}>
        <div className="container p-2 mt-3 shadow rounded">
          <div className="row">
            <div className="col-7">
              <Input name="concept" type="text" placeholder="Concepto">
                <h4>Descripcion</h4>
              </Input>
            </div>
            <div className="col-5">
              <Input name="amount" type="number" placeholder="Monto">
                <h4>Tipo</h4>
              </Input>
            </div>
          </div>
          <div className="row">
            <div className="col-7">
              <Select
                name="category"
                options={categoryTypes}
                defaultMessage="-- Selecciona una categoria --"
              />
            </div>
            <div className="col-5">
              <Select
                name="type"
                options={typeTypes}
                defaultMessage="-- Selecciona un tipo --"
              />
            </div>
          </div>
          <Button type="submit">Agregar</Button>
        </div>
      </form>
    </FormProvider>
  );
}

export default Form;
