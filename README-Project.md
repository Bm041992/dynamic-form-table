# Dynamic Form & Table

Overview

This project is a configuration-driven React application that dynamically renders a **Form** and a **Table** using JSON schema and configuration.

---

# Tech Stack

* React + TypeScript
* Tailwind CSS
* @tanstack/react-table
* React Hook Form

---

# Setup Instructions

```bash
npm install
npm run dev
```

---

# Features

### Dynamic Form

- Built using JSON schema
- Supports text, number, select, checkbox, date
- Required validation
- Default values support
- Conditional fields (e.g., show Joining Date only for Admin)

---

### Dynamic Table

- Dynamic columns from configuration
- Sorting on column click
- Pagination with page numbers
- Page size selection
- Global search (filtering)
- Custom rendering:

  - Status → Active / Inactive

---

## Application Flow

1. User fills the form
2. Submits data
3. Data is added to dataset
4. Table updates instantly (latest record on top)

---

## Design Decisions

- **Schema-driven approach**
  Form and table are generated from configuration, making components reusable and scalable.

- **Separation of concerns**

  - Form logic handled in `FormRenderer`
  - Table logic handled in `TableRenderer`

- **React Hook Form**
  Used for efficient form state management and validation.

- **TanStack Table**
  Used for advanced table features like sorting, filtering, and pagination.

- **TypeScript**
  Ensures type safety and better maintainability.