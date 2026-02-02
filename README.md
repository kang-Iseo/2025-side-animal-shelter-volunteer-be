# NestJS 11 + Prisma 7 + PostgreSQL Backend Project

## Tech Stack

- **Framework**: NestJS 11
- **ORM**: Prisma 7 (with @prisma/adapter-pg)
- **Database**: PostgreSQL
- **Validation**: class-validator, class-transformer
- **Language**: TypeScript (Strict Mode)
- **Module System**: ESM (ECMAScript Modules)
- **Package Manager**: pnpm

## Project Structure

```
src/
├── common/              # 공통 모듈
│   ├── filters/        # Exception Filters
│   ├── interceptors/   # Interceptors
│   ├── pipes/          # Pipes
│   ├── decorators/     # Custom Decorators
│   └── guards/         # Guards
├── modules/            # 비즈니스 모듈들
├── prisma/             # Prisma 관련 파일
│   ├── prisma.service.ts
│   └── prisma.module.ts
├── app.module.ts       # 루트 모듈
├── app.controller.ts   # 루트 컨트롤러
├── app.service.ts     # 루트 서비스
└── main.ts            # 애플리케이션 진입점
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm 8+ (install: `npm install -g pnpm`)
- Docker & Docker Compose

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   pnpm install
   ```
   > **Note**: Prisma 7 requires `@prisma/*` packages to be hoisted. This is configured in `.npmrc` file.

3. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

4. Start PostgreSQL with Docker Compose:
   ```bash
   docker-compose up -d
   ```

5. Generate Prisma Client:
   ```bash
   pnpm prisma:generate
   ```
   > **Note**: After installing dependencies, you need to manually run `pnpm prisma:generate` to generate the Prisma Client.

6. Run database migrations:
   ```bash
   pnpm prisma:migrate
   ```

### Running the Application

```bash
# Development
pnpm start:dev

# Production
pnpm build
pnpm start:prod
```

### Available Scripts

- `pnpm start:dev` - Start development server with watch mode
- `pnpm build` - Build the application
- `pnpm start:prod` - Start production server
- `pnpm prisma:generate` - Generate Prisma Client
- `pnpm prisma:migrate` - Run database migrations
- `pnpm prisma:studio` - Open Prisma Studio
- `pnpm prisma:format` - Format Prisma schema
- `pnpm prisma:validate` - Validate Prisma schema
- `pnpm test` - Run unit tests
- `pnpm test:e2e` - Run e2e tests
- `pnpm lint` - Run ESLint

### Creating New Modules

When creating new modules using NestJS CLI, use pnpm:

```bash
# Generate a new module
pnpm nest generate module modules/users

# Generate a new controller
pnpm nest generate controller modules/users

# Generate a new service
pnpm nest generate service modules/users
```

### Package Manager

This project uses **pnpm** as the package manager. The `.npmrc` file is configured to ensure Prisma 7 compatibility by hoisting `@prisma/*` packages to the root `node_modules`.

### Module System

This project uses **ESM (ECMAScript Modules)** as specified by `"type": "module"` in `package.json`. TypeScript is configured with `module: "NodeNext"` and `moduleResolution: "NodeNext"` to ensure proper ESM support. This is required for Prisma 7 compatibility.

### Prisma 관련 문제 해결

Prisma 7.x 사용 시 발생할 수 있는 호환성 문제와 해결 방법은 **[README_prisma.md](./README_prisma.md)** 문서를 참고하세요.

주요 내용:
- Prisma 6 vs 7 차이점
- Node.js 버전 호환성
- 패키지 매니저별 설정
- ESM 모듈 시스템 호환성
- 단계별 문제 해결 체크리스트

## Architecture

- **Controller-Service-Module 구조**: 모든 모듈은 이 구조를 따릅니다.
- **DTO 검증**: class-validator를 사용하여 엄격한 검증을 수행합니다.
- **의존성 주입**: NestJS의 DI 컨테이너를 철저히 활용합니다.

## API Endpoints

- `GET /api` - Hello World
- `GET /api/health` - Health check

## Database

Prisma 7의 Driver Adapter를 사용하여 PostgreSQL과 연결합니다. `@prisma/adapter-pg`를 통해 최적화된 연결을 제공합니다.

## License

UNLICENSED


---


# 📌 