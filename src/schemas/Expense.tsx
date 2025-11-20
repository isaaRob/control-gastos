import * as z from "zod";

export const categoryTypes = [
  "Ocio",
  "Hogar",
  "Comida",
  "Transporte",
  "Salud",
  "Sueldo",
  "Trabajo",
] as const;

export const typeTypes = ["Ingreso", "Gasto"] as const;

export const expenseSchemas = z.object({
  concept: z.string().min(1, "Escribe el concepto"),
  amount: z.coerce.number().min(0.01, "El monto debe ser mayor a 0"),
  category: z.enum(categoryTypes, { error: "Debes seleccionar una categoria" }),
  type: z.enum(typeTypes, { error: "Selecciona un tipo" }),
});

export type expenseForm = z.infer<typeof expenseSchemas>;
export type expense = z.infer<typeof expenseSchemas> & { id: string };
