# 💰 Control de Gastos (Expense Tracker)

Una aplicación web moderna construida con **React** y **TypeScript** para administrar finanzas personales. Permite a los usuarios registrar ingresos y gastos, validando los datos en tiempo real y calculando el balance automáticamente.

![Estado del Proyecto](https://img.shields.io/badge/Estado-Terminado-success)
![Licencia](https://img.shields.io/badge/Licencia-MIT-blue)

![Demo de la Aplicación](./public/screenshots/demo.png)

## 🚀 Tecnologías Utilizadas

El proyecto utiliza un stack moderno enfocado en la robustez, el tipado estricto y la experiencia de usuario:

- **⚛️ React (Vite):** Creación de componentes y manejo de estado (`useState`, `useMemo`).
- **tSC TypeScript:** Tipado estático para interfaces (`Expense`, `ExpenseForm`) y props seguras.
- **🎨 Bootstrap 5:** Diseño responsivo, sistema de grillas y estilos visuales (alertas, tablas, botones).
- **📋 React Hook Form:** Manejo eficiente de formularios y estado de los inputs.
- **💎 Zod:** Validación de esquemas (schema validation) para asegurar la integridad de los datos (ej. montos positivos).

## ✨ Características Principales

- **Gestión de Transacciones:** Agregar y eliminar ingresos o gastos.
- **Balance Dinámico:** Cálculo en tiempo real del saldo total usando `reduce`.
- **Validación de Formularios:** Feedback visual inmediato (bordes rojos, mensajes de error) si los datos son incorrectos.
- **Feedback Visual:** Las filas de la tabla cambian de color (verde/rojo) según el tipo de transacción.
- **Componentes Reutilizables:** Arquitectura modular con componentes genéricos (`Input`, `Select`, `Button`, `Table`).

## 📂 Estructura del Proyecto

El proyecto sigue el patrón de **Componentes Contenedores y Presentacionales**:

```text
src/
├── components/
│   ├── Balance.tsx       # Muestra el cálculo total
│   ├── Form.tsx          # Lógica del formulario
│   ├── Table.tsx         # Tabla reutilizable para listar datos
│   ├── Input.tsx         # Wrapper de input con manejo de errores
│   ├── Select.tsx        # Wrapper de select con validación
│   ├── Button.tsx        # Botón reutilizable con variantes
│   └── ErrorMessage.tsx  # Componente de feedback visual
├── schemas/
│   └── Expense.ts        # Esquemas de validación Zod y Tipos TS
├── App.tsx               # Componente principal (Layout)
└── main.tsx              # Punto de entrada
```

## 🔧 Instalación y Uso

Si quieres correr este proyecto en tu máquina local:

1.  **Clonar el repositorio:**

    ```bash
    git clone [https://github.com/](https://github.com/)[TU_USUARIO]/control-gastos.git
    ```

2.  **Instalar dependencias:**

    ```bash
    cd control-gastos
    npm install
    ```

3.  **Correr el servidor de desarrollo:**

    ```bash
    npm run dev
    ```

4.  Abrir `http://localhost:5173` en tu navegador.

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Eres libre de usarlo y modificarlo para tus propios finesq.

---

Hecho con ❤️ por Roberto Isaí Pérez Ayón

```

```
