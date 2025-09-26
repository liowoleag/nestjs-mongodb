# NestJS + MongoDB API

A robust NestJS application implementing Clean Architecture with Domain Driven Design (DDD), CQRS, and MongoDB.

## 🏗️ Architecture

This project implements **Clean Architecture** with the following layers:

```
src/
├── domain/                 # Domain Layer
│   └── user/
│       ├── entities/       # Domain entities
│       ├── value-objects/  # Value objects
│       ├── events/         # Domain events
│       └── repositories/   # Repository interfaces
├── application/            # Application Layer
│   └── user/
│       ├── commands/       # CQRS commands
│       └── queries/        # CQRS queries
├── infrastructure/         # Infrastructure Layer
│   ├── database/          # MongoDB with Mongoose
│   └── logger/            # Logging configuration
├── presentation/          # Presentation Layer
│   └── modules/
│       ├── user/          # User module
│       ├── auth/          # Authentication module
│       └── health/        # Health checks
└── shared/               # Shared code
    ├── domain/           # Domain abstractions
    └── application/      # Application abstractions
```

## 🚀 Features

- **Clean Architecture**: Clear separation of concerns
- **Domain Driven Design (DDD)**: Rich domain modeling
- **CQRS**: Command and Query separation
- **MongoDB + Mongoose**: NoSQL database with robust ODM
- **JWT Authentication**: Secure authentication
- **Swagger/OpenAPI**: Automatic API documentation
- **Rate Limiting**: Abuse protection
- **Validation**: Robust input validation
- **Security**: Helmet, CORS, and best practices
- **Docker**: Containerized deployment

## 🛠️ Technology Stack

- **NestJS**: Node.js framework
- **TypeScript**: Programming language
- **MongoDB**: NoSQL database
- **Mongoose**: ODM for MongoDB
- **Redis**: Cache (optional)
- **JWT**: Authentication
- **Docker**: Containerization

## 📋 Prerequisites

- Node.js >= 18
- Docker and Docker Compose (recommended)
- MongoDB >= 6.0 (if running locally)

## 🚀 Quick Start

### With Docker (Recommended)

```bash
# Clone repository
git clone <repository-url>
cd nestjs-mongodb-api

# Start all services
docker compose up -d

# Check status
docker compose ps
```

### Local Development

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start development server
npm run start:dev
```

## 📚 API Endpoints

- **Health**: `GET /api/v1/health`
- **Documentation**: `GET /api/v1/docs`
- **Create User**: `POST /api/v1/users`
- **Get User**: `GET /api/v1/users/:id`
- **Login**: `POST /api/v1/auth/login`

## 🧪 Testing

```bash
npm run test              # Unit tests
npm run test:cov          # Coverage
npm run test:e2e          # E2E tests
```

## 🔧 Available Scripts

```bash
npm run build             # Build application
npm run start:dev         # Development mode
npm run start:prod        # Production mode
npm run lint              # Run linter
npm run format            # Format code
```

## 🍃 MongoDB Commands

```bash
# Connect to MongoDB
docker compose exec mongodb mongosh robust_app

# View collections
db.getCollectionNames()

# View users
db.users.find().pretty()

# Create index
db.users.createIndex({ email: 1 }, { unique: true })
```

## 🚀 Deployment

```bash
# Production deployment
docker compose up -d

# View logs
docker compose logs -f app

# Stop services
docker compose down
```

## 🏛️ Architecture Benefits

- **Technology Independence**: Easy to change databases or frameworks
- **Testability**: Business logic isolated and testable
- **Maintainability**: Changes localized to specific layers
- **Scalability**: Clear separation enables horizontal scaling

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

---

**Happy coding! 🚀**