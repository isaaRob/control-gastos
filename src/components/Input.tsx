import type { ReactNode } from "react";
import { useFormContext } from "react-hook-form";
import ErrorMessage from "./ErrorMessage";

type Props = {
  children: ReactNode;
  placeholder: string;
  name: string;
  type: string;
};

function Input({ children, placeholder, name, type }: Props) {
  const { register, formState, getFieldState } = useFormContext();
  const { error } = getFieldState(name, formState);

  return (
    <div className="mb-3">
      <label htmlFor="exampleInputEmail1" className="form-label">
        {children}
      </label>
      <input
        {...register(name)}
        type={type}
        placeholder={placeholder}
        className={`form-control ${error ? "is-invalid" : ""}`}
        id={name}
      />
      <ErrorMessage error={error} />
    </div>
  );
}

export default Input;
