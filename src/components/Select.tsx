import { useFormContext } from "react-hook-form";
import ErrorMessage from "./ErrorMessage";

type Props = {
  defaultMessage: string;
  options: readonly string[];
  name: string;
};

function Select({ defaultMessage, options, name }: Props) {
  const { register, formState, getFieldState } = useFormContext();
  const { error } = getFieldState(name, formState);

  return (
    <div className="mb-3">
      <select
        {...register(name)}
        className={`form-select ${error ? "is-invalid" : ""}`}
      >
        <option value="">{defaultMessage}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <ErrorMessage error={error} />
    </div>
  );
}

export default Select;
