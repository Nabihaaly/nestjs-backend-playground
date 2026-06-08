<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

Explored NestJS and honestly really liked it, it feels very similar to .NET in terms of architecture, and since OOP is my favorite paradigm, this def became one of my favorite frameworks.

It provides a well-structured and scalable architecture that makes backend development more organized and maintainable. Definitely worth trying if you haven’t explored it yet.

### Why NestJS over traditional Express.js
NestJS helps solve several limitations of Express.js by providing a more structured and scalable architecture.
- Express.js is unopinionated → It gives full flexibility, but lacks a defined structure. This often leads to inconsistent codebases where different developers follow different patterns, making large-scale applications harder to maintain and scale.
- NestJS is opinionated → It enforces a clear architecture (Modules, Controllers, Services), improving consistency, maintainability, and scalability, though with slightly less flexibility.

### Benefits of NestJS
- Full support for TypeScript out of the box
- Built-in Dependency Injection system for better code organization
- Easy integration with WebSockets, GraphQL, and Microservices
- Encourages scalable and maintainable application structure
- Strong and actively growing community support

## Key Concepts Learned

This project helped in understanding how NestJS organizes backend applications in a clean and scalable way.

## CLI and Project Structure

NestJS CLI is used to generate and manage application structure.

Commands:
```
nest g controller
nest g service
nest g module
npm run start:dev
```

## Folder Structure

- `dist/` → compiled production build  
- `node_modules/` → project dependencies  
- `src/` → main source code  
- `main.ts` → application entry point  
- `app.module.ts` → root module  
- `app.service.ts` → basic service logic  
- `test/` → testing files  
- `.gitignore` → ignored files for Git  
- `tsconfig.json` → TypeScript configuration  
- `nest-cli.json` → Nest CLI configuration  

## Core Architecture

### Controllers
- Handle incoming HTTP requests  
- Define application routes  
- Act as a bridge between client and business logic  

### Services
- Contain business logic  
- Reusable across the application  
- Injected using Dependency Injection  
- Marked with `@Injectable()`  

### Modules
- Organize application into logical features  
- Every NestJS app has at least one module  
- Root module connects all modules together  

## Decorators

Decorators are special functions prefixed with `@` that add metadata to classes, methods, or parameters.

Common examples:
- `@Controller()`  
- `@Get()`  
- `@Injectable()`  

They are used for routing, dependency injection, validation, and more.

## Dependency Injection

NestJS automatically handles dependency injection.

- No manual object creation required  
- Promotes loose coupling  
- Improves testability and maintainability  

## DTOs and Validation

DTOs define the structure of data sent to the backend.

Validation is handled using:
- `class-validator`  
- `class-transformer`  
- `npm install class-validator class-transformer`


Since TypeScript types do not exist at runtime, validation pipes are used to enforce data correctness.

## Pipes

Pipes run before the controller and are used for:
- Validation  
- Data transformation  
- Cleaning input data  

They can be built-in or custom depending on the use case.

## Guards

Guards are used for authentication and authorization.

- Decide whether a request should be allowed or not  
- Implement `CanActivate` interface  
- Common use cases: JWT authentication and role-based access control  

## Authentication (JWT Flow)

Basic flow:
```
User → Login → JWT Generated → Client Stores Token → Request → Guard → Strategy → Controller
```

### Components:
- AuthService → handles login and registration  
- JWT Service → creates tokens  
- JwtStrategy → validates tokens  
- JwtAuthGuard → protects routes  
- bcrypt → password hashing  

### Tokens:
- Access Token → short-lived (e.g. 15 minutes)  
- Refresh Token → long-lived (e.g. 7 days)  


## Role-Based Access Control (RBAC)

RBAC is used to control access based on user roles.

- Implemented using custom decorators and guards  
- Common roles: `admin`, `user`  


## Database (Prisma + PostgreSQL)

- Prisma is used as an ORM for type-safe database queries  
- PostgreSQL is used as the relational database  
- Supabase / Neon can be used for cloud hosting  

### Prisma Commands
```
npx prisma db push
npx prisma generate
npx prisma migrate dev
```

## Key Takeaway

NestJS provides a structured backend architecture inspired by OOP principles. It enforces clean code organization, scalability, and maintainability, making it suitable for production-level applications.
