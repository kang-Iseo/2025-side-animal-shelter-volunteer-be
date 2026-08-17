# animal-shelter-volunteer-be

# BE 2025 First Project

NestJS 11 + Prisma 7 + PostgreSQL 기반 백엔드 API 서버입니다.  
프론트엔드 UI는 포함되어 있지 않으며, REST API와 Swagger 문서를 통해 API를 확인·테스트할 수 있습니다.

## Tech Stack


| 구분                  | 기술                                           |
| ------------------- | -------------------------------------------- |
| **Runtime**         | Node.js 20+                                  |
| **Framework**       | NestJS 11                                    |
| **Language**        | TypeScript 5 (Strict Mode)                   |
| **ORM**             | Prisma 7 (`prisma-client` generator)         |
| **Database**        | PostgreSQL 16                                |
| **DB Driver**       | `pg` + `@prisma/adapter-pg` (Driver Adapter) |
| **Validation**      | class-validator, class-transformer           |
| **API Docs**        | Swagger / OpenAPI (`@nestjs/swagger`)        |
| **Package Manager** | pnpm                                         |
| **Container**       | Docker Compose                               |
| **Test**            | Jest, Supertest                              |
| **Lint / Format**   | ESLint, Prettier                             |




## Architecture

레이어드 아키텍처 + DDD 스타일의 모듈 구조를 사용합니다.

```
Client (Browser / Frontend / Postman)
        │
        ▼
┌─────────────────────────────────────┐
│  Presentation  (Controllers)        │
├─────────────────────────────────────┤
│  Application   (Services)           │
├─────────────────────────────────────┤
│  Domain        (Entities, Interfaces)│
├─────────────────────────────────────┤
│  Infrastructure (Prisma Repositories) │
└─────────────────────────────────────┘
        │
        ▼
   PostgreSQL (Prisma 7 + pg adapter)
```



### 공통 처리

- **Global Prefix**: `/api`
- **ValidationPipe**: DTO 화이트리스트 검증
- **TransformInterceptor**: 성공 응답을 `{ statusCode, data, timestamp }` 형태로 래핑
- **HttpExceptionFilter**: 에러 응답을 `{ statusCode, timestamp, path, method, message }` 형태로 통일
- **CORS**: `CORS_ORIGIN` 환경 변수 기반 (기본값 `*`)



## Project Structure

```
be-2026-first-project/
├── prisma/
│   ├── schema.prisma          # DB 스키마
│   ├── generated/             # Prisma Client (generate 결과물)
│   └── migrations/            # 마이그레이션 파일
├── src/
│   ├── common/                # Filter, Interceptor, Pipe, DTO
│   ├── infrastructure/        # DB, Prisma 등 인프라
│   │   └── database/
│   │       └── prisma/
│   ├── modules/               # 비즈니스 모듈
│   │   ├── health/            # ✅ 구현됨
│   │   ├── user/              # ✅ 구현됨 (조회)
│   │   ├── volunteer/         # 🔲 모듈 골격만 존재
│   │   ├── bookmark/          # 🔲 모듈 골격만 존재
│   │   ├── review/            # 🔲 모듈 골격만 존재
│   │   ├── category/          # 🔲 모듈 골격만 존재
│   │   └── file/              # 🔲 모듈 골격만 존재
│   ├── shared/                # 공유 커널, 값 객체
│   ├── app.module.ts
│   └── main.ts
├── docker-compose.yml
├── prisma.config.ts
└── package.json
```



## Getting Started



### Prerequisites

- Node.js 20+
- pnpm 8+
- Docker Desktop



### Installation

```bash
# 1. 의존성 설치
pnpm install

# 2. 환경 변수 설정 (.env 파일 생성)
# DATABASE_URL, POSTGRES_* 등 설정

# 3. PostgreSQL 실행
docker compose up -d

# 4. Prisma Client 생성
pnpm prisma:generate

# 5. DB 마이그레이션
pnpm prisma:migrate
```

> **Note**: 로컬 5432 포트가 이미 사용 중이면 `POSTGRES_PORT=5433`으로 실행하거나 `.env`의 `DATABASE_URL` 포트를 맞춰 주세요.



### Running the Application

```bash
# 개발 (watch)
pnpm start:dev

# 프로덕션
pnpm build
pnpm start:prod
```

서버 기동 후:


| URL                                                                        | 설명             |
| -------------------------------------------------------------------------- | -------------- |
| [http://localhost:3000/api](http://localhost:3000/api)                     | Hello World    |
| [http://localhost:3000/api/health](http://localhost:3000/api/health)       | 헬스체크           |
| [http://localhost:3000/api/docs](http://localhost:3000/api/docs)           | **Swagger UI** |
| [http://localhost:3000/api/users/:id](http://localhost:3000/api/users/:id) | 사용자 조회         |




## API Documentation (Swagger)

Swagger UI: **[http://localhost:3000/api/docs](http://localhost:3000/api/docs)**

브라우저에서 위 주소로 접속하면 API 목록 확인 및 Try it out 테스트가 가능합니다.

현재 등록된 API:


| Method | Path             | Tag    | 설명          |
| ------ | ---------------- | ------ | ----------- |
| `GET`  | `/api`           | Health | Hello World |
| `GET`  | `/api/health`    | Health | 서버/DB 상태    |
| `GET`  | `/api/users/:id` | Users  | 사용자 ID 조회   |




## Response Format



### 성공 응답 (TransformInterceptor)

```json
{
  "statusCode": 200,
  "data": { ... },
  "timestamp": "2026-08-17T14:33:36.787Z"
}
```



### 에러 응답 (HttpExceptionFilter)

```json
{
  "statusCode": 404,
  "timestamp": "2026-08-17T14:35:48.068Z",
  "path": "/api/docs",
  "method": "GET",
  "message": "Cannot GET /api/docs"
}
```



## Database

- **Engine**: PostgreSQL 16 (Docker)
- **ORM**: Prisma 7 with Driver Adapter (`@prisma/adapter-pg`)
- **Relation Mode**: `prisma` (DB에 FK 미생성, Prisma 레벨에서 관계 관리)
- **Client Output**: `prisma/generated` (moduleFormat: `cjs`)



### Prisma Scripts


| Script                 | 설명                                                      |
| ---------------------- | ------------------------------------------------------- |
| `pnpm prisma:generate` | Prisma Client 생성                                        |
| `pnpm prisma:migrate`  | 개발용 마이그레이션                                              |
| `pnpm prisma:deploy`   | 프로덕션 마이그레이션 배포                                          |
| `pnpm prisma:studio`   | DB GUI ([http://localhost:5555](http://localhost:5555)) |
| `pnpm prisma:format`   | schema 포맷                                               |
| `pnpm prisma:validate` | schema 검증                                               |
| `pnpm prisma:reset`    | DB 초기화                                                  |


Prisma 7 호환성 및 트러블슈팅은 [README_prisma.md](./README_prisma.md)를 참고하세요.

## Environment Variables


| 변수                  | 설명                   | 예시                                                                       |
| ------------------- | -------------------- | ------------------------------------------------------------------------ |
| `PORT`              | 서버 포트                | `3000`                                                                   |
| `NODE_ENV`          | 실행 환경                | `development`                                                            |
| `DATABASE_URL`      | PostgreSQL 연결 URL    | `postgresql://postgres:postgres@localhost:5433/be_2026_db?schema=public` |
| `POSTGRES_USER`     | Docker Postgres 유저   | `postgres`                                                               |
| `POSTGRES_PASSWORD` | Docker Postgres 비밀번호 | `postgres`                                                               |
| `POSTGRES_DB`       | Docker Postgres DB명  | `be_2026_db`                                                             |
| `POSTGRES_PORT`     | Docker Postgres 포트   | `5433`                                                                   |
| `CORS_ORIGIN`       | CORS 허용 Origin       | `http://localhost:3000`                                                  |




## Available Scripts


| Script            | 설명            |
| ----------------- | ------------- |
| `pnpm start:dev`  | 개발 서버 (watch) |
| `pnpm start`      | 서버 실행         |
| `pnpm build`      | 빌드            |
| `pnpm start:prod` | 프로덕션 실행       |
| `pnpm lint`       | ESLint        |
| `pnpm test`       | 단위 테스트        |
| `pnpm test:e2e`   | E2E 테스트       |




## Creating New Modules

```bash
pnpm nest generate module modules/example
pnpm nest generate controller modules/example
pnpm nest generate service modules/example
```



## Package Manager

pnpm 사용. Prisma 7 호환을 위해 `.npmrc`에 `@prisma/*` 패키지 hoist 설정이 포함되어 있습니다.

## Related Docs

- [README_prisma.md](./README_prisma.md) — Prisma 7 설정 및 문제 해결
- [docs/role-system-design.md](./docs/role-system-design.md) — 역할 시스템 설계
- [docs/design-rationale/](./docs/design-rationale/) — 설계 의사결정 기록



## License

UNLICENSED