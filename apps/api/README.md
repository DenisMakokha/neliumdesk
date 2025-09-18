# NeliumDesk API

This is the backend API for NeliumDesk, a lightweight ticketing system for small teams.

## Technologies Used

- Node.js with Express
- TypeScript
- Prisma ORM with SQLite (for development)
- JWT for authentication
- Bcrypt for password hashing
- Multer for file uploads
- Nodemailer for email notifications

## Project Structure

```
src/
├── controllers/     # Request handlers
├── middleware/      # Custom middleware
├── routes/          # API route definitions
├── services/        # Business logic
├── utils/           # Helper functions
└── server.ts        # Entry point
```

## Getting Started

### Prerequisites

- Node.js v18+
- pnpm or npm

### Installation

1. Install dependencies:
```bash
pnpm install
```

2. Setup database:
```bash
pnpm db:migrate
pnpm db:seed
```

3. Start development server:
```bash
pnpm dev
```

### Environment Variables

Copy `.env.example` to `.env` and configure the following variables:

- `DATABASE_URL` - Database connection string
- `JWT_SECRET` - Secret key for JWT signing
- `SMTP_HOST` - Email SMTP host (optional)
- `SMTP_USER` - Email SMTP username (optional)
- `SMTP_PASS` - Email SMTP password (optional)

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Tickets
- `GET /api/tickets` - Get all tickets
- `GET /api/tickets/:id` - Get ticket by ID
- `POST /api/tickets` - Create new ticket
- `PUT /api/tickets/:id` - Update ticket
- `DELETE /api/tickets/:id` - Delete ticket

### Comments
- `POST /api/tickets/:id/comments` - Add comment to ticket
- `GET /api/tickets/:id/comments` - Get comments for ticket

### Attachments
- `POST /api/tickets/:id/attachments` - Upload attachment to ticket

## Database Schema

The schema includes the following models:
- User (Requester, Agent, Admin roles)
- Team
- Category
- Priority
- Ticket (with status workflow)
- Comment
- Attachment
- AuditLog

## Development

### Running Tests
```bash
pnpm test
```

### Linting
```bash
pnpm lint
```

## Deployment

For production, switch the database provider in `prisma/schema.prisma` from SQLite to PostgreSQL.

## License

MIT