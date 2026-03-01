# Document Management API (Backend)

This service is built with NestJS + Prisma + MySQL.

## Prerequisites

- Node.js 20+ (LTS recommended)
- pnpm (recommended package manager)
- MySQL 8+ running locally

## 1) Install MySQL

Install MySQL using your preferred method.

- macOS (Homebrew):
  - `brew install mysql`
  - `brew services start mysql`
- Verify:
  - `mysql --version`

If MySQL asks for a password and your local setup is different from this README, update `DATABASE_URL` in `.env.development` accordingly.

## 2) Create the database

Login to MySQL and create the project database:

```sql
CREATE DATABASE document_management_system;
```

The default backend env expects:

`DATABASE_URL="mysql://root:@localhost:3306/document_management_system"`

## 3) Install project dependencies

```bash
pnpm install
```

If `pnpm` is not installed:

```bash
corepack enable
corepack prepare pnpm@latest --activate
```

## 4) Confirm backend environment file

This project already includes `.env.development`. It should contain values similar to:

```env
PORT=4000
APP_NAME="Document Management System"
API_URL="http://localhost:4000"
WEBSITE_URL="http://localhost:3000"
DATABASE_URL="mysql://root:@localhost:3306/document_management_system"
```

Adjust the `DATABASE_URL` username/password if your MySQL credentials are different.

## 5) Setup Prisma (required)

Run Prisma client generation first, then push schema to MySQL:

```bash
pnpm run generate:dev
pnpm run migrate:dev
```

What these do:

- `generate:dev` generates the Prisma client from `prisma/schema`
- `migrate:dev` (`prisma db push`) syncs schema to your MySQL database

## 6) Run the backend

```bash
pnpm run dev
```

Backend should start at: `http://localhost:4000`

## Useful commands

- Run in dev mode: `pnpm run dev`
- Build: `pnpm run build`

## Quick troubleshooting

- `P1001` / cannot connect to database:
  - ensure MySQL service is running
  - recheck host/port/user/password in `DATABASE_URL`
- `Unknown database`:
  - create database `document_management_system` first
- Prisma client errors:
  - rerun `pnpm run generate:dev`
