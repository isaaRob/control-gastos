import type { FieldError } from "react-hook-form";

type Props = {
  error?: FieldError;
};

function ErrorMessage({ error }: Props) {
  if (!error?.message) return null;
  return <div className="invalid-feedback">{error.message}</div>;
}

export default ErrorMessage;
