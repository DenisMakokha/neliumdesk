# NeliumDesk - Ticketing System

A lean, Microsoft/Xero fluid ticketing tool for small teams built with Node.js + Express + PostgreSQL (Prisma) for API, React + Vite + Tailwind + TanStack Query/Table for UI.

## Features

- **Ticket Management**: Create, update, and track tickets with status workflow
- **User Management**: Role-based access control (Requester, Agent, Admin)
- **Team Organization**: Assign tickets to teams
- **Categories & Priorities**: Organize tickets by category and priority level
- **File Attachments**: Upload and manage attachments for tickets
- **Comments**: Internal and public communication on tickets
- **Audit Logs**: Track all system activities
- **Responsive UI**: Works on desktop and mobile devices
- **Modern Architecture**: Clean separation of concerns with monorepo structure

## Project Structure

```
neliumdesk/
├─ apps/
│  ├─ api/                # Node/Express API
│  └─ web/                # React (Vite) frontend
├─ packages/
│  └─ ui/                 # (optional) shared UI bits
└─ README.md
```

## Technologies Used

### Backend
- Node.js + Express
- TypeScript
- Prisma ORM (PostgreSQL/SQLite)
- JWT Authentication
- Bcrypt for password hashing
- Multer for file uploads

### Frontend
- React + Vite
- TypeScript
- Tailwind CSS
- TanStack Query for API state management
- TanStack Table for data grids
- Radix UI primitives
- React Router

## Getting Started

### Prerequisites
- Node.js >= 18
- pnpm >= 8
- PostgreSQL (for production) or SQLite (for development)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   cd neliumdesk
   pnpm install
   ```

3. Setup database:
   ```bash
   cd apps/api
   npx prisma migrate dev --name init
   ```

4. Run the development servers:
   ```bash
   # Terminal 1 - API
   cd apps/api
   pnpm dev
   
   # Terminal 2 - Frontend
   cd apps/web
   pnpm dev
   ```

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Register new user

### Tickets
- `GET /api/tickets` - Get all tickets
- `GET /api/tickets/:id` - Get ticket by ID
- `POST /api/tickets` - Create new ticket
- `PUT /api/tickets/:id` - Update ticket
- `DELETE /api/tickets/:id` - Delete ticket

### Attachments
- `POST /api/attachments/:ticketId` - Upload attachment
- `GET /api/attachments/:id` - Get attachment
- `DELETE /api/attachments/:id` - Delete attachment

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## Environment Variables

### API (.env)
```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/neliumdesk
JWT_SECRET=replace_me
SMTP_HOST=smtp.example.com
SMTP_USER=...
SMTP_PASS=...
```

## Production Deployment

1. Switch to PostgreSQL in `prisma/schema.prisma`
2. Run migrations: `npx prisma migrate deploy`
3. Build for production:
   ```bash
   cd apps/api
   pnpm build
   
   cd apps/web
   pnpm build
   ```

## License

MIT. © Denis Makokha / Nelium Systems