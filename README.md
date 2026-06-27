# Inventory Management System

A full-stack inventory management system built with Node.js, Express, Prisma, React, and MySQL.

## Tech Stack

**Backend**
- Node.js + Express.js
- Prisma ORM (MySQL)
- JWT Authentication
- TypeScript

**Frontend**
- React 19
- TypeScript
- Vite
- React Router v6
- Axios

## Database Schema

See `backend/prisma/schema.prisma` for the full schema. Key models:

- **User** - authentication and roles (USER, ADMIN)
- **Product** - inventory items with unique SKU, price, and stock
- **Order** - customer orders with statuses (PENDING, CONFIRMED, SHIPPED, DELIVERED, CANCELLED)
- **OrderItem** - line items linking orders to products
- **StockHistory** - immutable audit log of all stock movements (ADDITION, DEDUCTION, ADJUSTMENT)

## Getting Started

### Prerequisites

- Node.js >= 18
- MySQL >= 8.0
- npm

### 1. Clone and install

```bash
git clone <repo-url>
cd Management-system-project
```

**Backend**
```bash
cd backend
npm install
```

**Frontend**
```bash
cd frontend
npm install
```

### 2. Database setup

Start your MySQL server and create the database:

```sql
CREATE DATABASE inventory_db;
```

Configure the connection in `backend/.env`:

```env
DATABASE_URL="mysql://root:password@localhost:3306/inventory_db"
JWT_SECRET="super_secret_jwt_key_change_me"
JWT_EXPIRES_IN="24h"
PORT=5000
```

### 3. Run database migrations

```bash
cd backend
npx prisma migrate dev --name init
npx prisma generate
```

### 4. Start the backend

```bash
cd backend
npm run dev
```

The API will be available at `http://localhost:5000/api`.

### 5. Start the frontend

In a new terminal:

```bash
cd frontend
npm run dev
```

The frontend will be available at `http://localhost:5173`.

## API Documentation

Full API documentation is available in [`API_DOCUMENTATION.md`](./API_DOCUMENTATION.md).

## Postman Collection

Import [`POSTMAN_COLLECTION.json`](./POSTMAN_COLLECTION.json) into Postman to test all API endpoints.

## Core Business Rules

- Stock **cannot become negative** (enforced in stock adjustment and order placement).
- Every stock movement **creates a history record**.
- Order placement **automatically deducts stock** inside a database transaction.
- Order cancellation **automatically restores stock** inside a database transaction.
- SKU must be **unique**.
- All protected APIs require **JWT authentication**.
- Data consistency is ensured using **Prisma transactions**.

## Available Scripts

### Backend

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with ts-node |
| `npm run build` | Compile TypeScript to JavaScript |
| `npm start` | Start production server |
| `npm run prisma` | Run Prisma CLI commands |

### Frontend

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Build for production |
| `npm run lint` | Run linter |
| `npm run preview` | Preview production build |

## Project Structure

```
Management-system-project/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── migrations/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   └── index.ts
│   ├── .env
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   ├── vite.config.ts
│   └── package.json
├── API_DOCUMENTATION.md
├── POSTMAN_COLLECTION.json
└── README.md
```

## Default Credentials

No default user is created. Use the Register endpoint to create the first user.

## License

ISC
