# 2025-side-animal-shelter-volunteer-be

동물관련 자원봉사 희망자를 위한 **쉽고 빠른 유기동물 봉사신청**을 돕는 **동물 봉사 매칭 서비스** 백엔드 API입니다.

봉사를 찾는 사용자, 봉사 모집을 올리는 보호소·단체, 신청·리뷰·북마크까지 하나의 흐름으로 연결하는 것을 목표로 합니다.  
현재는 REST API와 Swagger 문서를 통해 API를 확인·테스트할 수 있으며, 프론트엔드 UI는 별도 프로젝트로 분리되어 있습니다.

---

## DDD를 도입하려 한 이유

초기 NestJS 기본 구조(Controller–Service–Module)만으로는 **봉사 모집, 신청, 리뷰, 북마크**처럼 경계가 다른 기능들이 한곳에 섞이기 쉽다고 판단했습니다.  
그래서 **바운디드 컨텍스트(Bounded Context)** 단위로 모듈을 나누고, 각 모듈 안에서 **Presentation → Application → Domain → Infrastructure** 레이어를 분리하는 DDD 스타일 구조를 도입하려 노력했습니다.

| 관점 | 적용 방향 |
|------|-----------|
| **바운디드 컨텍스트** | `user`, `volunteer`, `bookmark`, `review`, `category`, `file` 등 도메인별 모듈 분리 |
| **도메인 계층** | Entity, Repository Interface 등 비즈니스 규칙을 인프라로부터 분리 |
| **애플리케이션 계층** | Use Case 역할의 Service가 Domain을 조합 |
| **인프라 계층** | Prisma Repository 등 DB 접근 구현체를 Domain 바깥으로 격리 |
| **공유 커널** | `shared/`에 식별자 인터페이스, 값 객체 등 횡단 관심사 배치 |

완전한 DDD는 아직 진행 중이며, `user`·`health` 모듈에서 레이어 분리 패턴을 먼저 적용하고 나머지 모듈은 골격을 마련해 두었습니다.

---

## 아키텍처

```
Client (프론트엔드 / Swagger / Postman)
        │
        ▼
┌─────────────────────────────────────┐
│  Presentation   (Controllers)       │  HTTP 요청·응답, DTO
├─────────────────────────────────────┤
│  Application    (Services)          │  유스케이스 조합
├─────────────────────────────────────┤
│  Domain         (Entities, Interfaces) │  핵심 비즈니스 규칙
├─────────────────────────────────────┤
│  Infrastructure (Prisma Repositories) │  DB·외부 시스템 연동
└─────────────────────────────────────┘
        │
        ▼
   PostgreSQL (Prisma 7 + pg Driver Adapter)
```

### 바운디드 컨텍스트 (모듈) 현황

| 모듈 | 역할 | 구현 상태 |
|------|------|-----------|
| `health` | 서버·DB 상태 확인 | ✅ 구현 |
| `user` | 사용자 조회 | ✅ 구현 (조회) |
| `volunteer` | 봉사 모집·신청 | 🔲 골격만 존재 |
| `bookmark` | 북마크·그룹 | 🔲 골격만 존재 |
| `review` | 봉사 후기 | 🔲 골격만 존재 |
| `category` | 카테고리 | 🔲 골격만 존재 |
| `file` | 파일·버킷 | 🔲 골격만 존재 |

### User 모듈 DDD 적용 예시

`user` 모듈은 아래처럼 레이어를 나눴습니다.

```
modules/user/
├── presentation/controllers/   # UserController — HTTP 진입점
├── application/services/       # UserService — 유스케이스
├── domain/
│   ├── entities/               # UserEntity — 도메인 모델
│   └── repositories/           # UserRepository 인터페이스
└── infrastructure/persistence/ # PrismaUserRepository — DB 구현
```

Repository Interface를 Domain에 두고, Prisma 구현체는 Infrastructure에 배치해 **도메인이 ORM에 의존하지 않도록** 했습니다.

---

## 프로젝트 구조

```
2025-side-animal-shelter-volunteer-be/
├── prisma/
│   ├── schema.prisma
│   ├── generated/             # Prisma Client
│   └── migrations/
├── src/
│   ├── common/                # Filter, Interceptor, Pipe, DTO
│   ├── infrastructure/        # DB, Prisma (횡단 인프라)
│   ├── modules/               # 바운디드 컨텍스트
│   ├── shared/                # 공유 커널, 값 객체
│   ├── app.module.ts
│   └── main.ts
├── docs/                      # 설계 문서 (역할, 스키마, 의사결정)
├── docker-compose.yml
└── package.json
```

---

## 기술 스택

| 구분 | 기술 |
|------|------|
| 런타임 | Node.js 20+ |
| 프레임워크 | NestJS 11 |
| 언어 | TypeScript 5 (Strict) |
| ORM | Prisma 7 |
| 데이터베이스 | PostgreSQL 16 |
| DB 드라이버 | `pg` + `@prisma/adapter-pg` |
| 검증 | class-validator, class-transformer |
| API 문서 | Swagger / OpenAPI |
| 패키지 매니저 | pnpm |
| 컨테이너 | Docker Compose |

---

## 시작하기

### 사전 요구사항

- Node.js 20+
- pnpm 8+
- Docker Desktop

### 설치 및 실행

```bash
pnpm install
docker compose up -d
pnpm prisma:generate
pnpm prisma:migrate
pnpm start:dev
```

> 로컬 5432 포트가 사용 중이면 `POSTGRES_PORT=5433`으로 실행하거나 `.env`의 `DATABASE_URL` 포트를 맞춰 주세요.

### 접속 URL

| URL | 설명 |
|-----|------|
| http://localhost:3000/api | Hello World |
| http://localhost:3000/api/health | 헬스체크 |
| http://localhost:3000/api/docs | Swagger UI |
| http://localhost:3000/api/users/:id | 사용자 조회 |

---

## API 문서 (Swagger)

**http://localhost:3000/api/docs**

| Method | Path | 설명 |
|--------|------|------|
| `GET` | `/api` | Hello World |
| `GET` | `/api/health` | 서버·DB 상태 |
| `GET` | `/api/users/:id` | 사용자 ID 조회 |

---

## 공통 처리

- **Global Prefix**: `/api`
- **ValidationPipe**: DTO 화이트리스트 검증
- **TransformInterceptor**: 성공 응답 `{ statusCode, data, timestamp }` 래핑
- **HttpExceptionFilter**: 에러 응답 형식 통일
- **CORS**: `CORS_ORIGIN` 환경 변수 기반

---

## 부가 정보

<details>
<summary><strong>Available Scripts</strong></summary>

| Script | 설명 |
|--------|------|
| `pnpm start:dev` | 개발 서버 (watch) |
| `pnpm start` | 서버 실행 |
| `pnpm build` | 빌드 |
| `pnpm start:prod` | 프로덕션 실행 |
| `pnpm lint` | ESLint |
| `pnpm test` | 단위 테스트 |
| `pnpm test:e2e` | E2E 테스트 |

</details>

<details>
<summary><strong>Prisma 스크립트</strong></summary>

| Script | 설명 |
|--------|------|
| `pnpm prisma:generate` | Prisma Client 생성 |
| `pnpm prisma:migrate` | 개발용 마이그레이션 |
| `pnpm prisma:deploy` | 프로덕션 마이그레이션 배포 |
| `pnpm prisma:studio` | DB GUI (http://localhost:5555) |
| `pnpm prisma:format` | schema 포맷 |
| `pnpm prisma:validate` | schema 검증 |
| `pnpm prisma:reset` | DB 초기화 |

</details>

<details>
<summary><strong>Prisma 관련 문제 해결</strong></summary>

Prisma 7 호환성 및 트러블슈팅은 [README_prisma.md](./README_prisma.md)를 참고하세요.

주요 내용:
- Prisma 6 vs 7 차이점
- Node.js 버전 호환성
- 패키지 매니저별 설정
- ESM / CJS 모듈 호환성
- 단계별 문제 해결 체크리스트

</details>

<details>
<summary><strong>환경 변수</strong></summary>

| 변수 | 설명 | 예시 |
|------|------|------|
| `PORT` | 서버 포트 | `3000` |
| `NODE_ENV` | 실행 환경 | `development` |
| `DATABASE_URL` | PostgreSQL 연결 URL | `postgresql://postgres:postgres@localhost:5433/be_2026_db?schema=public` |
| `POSTGRES_USER` | Docker Postgres 유저 | `postgres` |
| `POSTGRES_PASSWORD` | Docker Postgres 비밀번호 | `postgres` |
| `POSTGRES_DB` | Docker Postgres DB명 | `be_2026_db` |
| `POSTGRES_PORT` | Docker Postgres 포트 | `5433` |
| `CORS_ORIGIN` | CORS 허용 Origin | `http://localhost:3000` |

</details>

<details>
<summary><strong>응답 형식</strong></summary>

### 성공 응답

```json
{
  "statusCode": 200,
  "data": { },
  "timestamp": "2026-08-17T14:33:36.787Z"
}
```

### 에러 응답

```json
{
  "statusCode": 404,
  "timestamp": "2026-08-17T14:35:48.068Z",
  "path": "/api/docs",
  "method": "GET",
  "message": "Cannot GET /api/docs"
}
```

</details>

<details>
<summary><strong>데이터베이스</strong></summary>

- **엔진**: PostgreSQL 16 (Docker)
- **ORM**: Prisma 7 + Driver Adapter (`@prisma/adapter-pg`)
- **Relation Mode**: `prisma` (DB FK 미생성, Prisma 레벨 관계 관리)
- **Client Output**: `prisma/generated` (moduleFormat: `cjs`)

</details>

<details>
<summary><strong>새 모듈 생성 (NestJS CLI)</strong></summary>

```bash
pnpm nest generate module modules/example
pnpm nest generate controller modules/example
pnpm nest generate service modules/example
```

</details>

<details>
<summary><strong>패키지 매니저</strong></summary>

pnpm 사용. Prisma 7 호환을 위해 `.npmrc`에 `@prisma/*` 패키지 hoist 설정이 포함되어 있습니다.

</details>

<details>
<summary><strong>관련 문서</strong></summary>

- [README_prisma.md](./README_prisma.md) — Prisma 7 설정 및 문제 해결
- [docs/role-system-design.md](./docs/role-system-design.md) — 역할 시스템 설계
- [docs/design-rationale/](./docs/design-rationale/) — 설계 의사결정 기록

</details>

---

## License

UNLICENSED
