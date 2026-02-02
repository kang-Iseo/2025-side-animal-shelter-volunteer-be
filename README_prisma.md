# Prisma 7 호환성 및 문제 해결 가이드

이 문서는 Prisma 7.x를 사용하는 프로젝트에서 발생할 수 있는 호환성 문제와 해결 방법을 정리한 것입니다.

## 목차

1. [Prisma 7의 주요 변경사항](#prisma-7의-주요-변경사항)
2. [Node.js 버전 호환성](#nodejs-버전-호환성)
3. [패키지 매니저별 호환성](#패키지-매니저별-호환성)
4. [ESM 모듈 시스템 호환성](#esm-모듈-시스템-호환성)
5. [문제 해결 체크리스트](#문제-해결-체크리스트)
6. [권장 설정](#권장-설정)

---

## Prisma 7의 주요 변경사항

### 1. Driver Adapter 도입

**Prisma 6 이하:**
- Rust 기반 Query Engine 사용
- `@prisma/client`만으로 모든 기능 제공
- 데이터베이스별 네이티브 드라이버 직접 사용

**Prisma 7 이상:**
- **Driver Adapter 패턴** 도입 (권장)
- `@prisma/adapter-pg`, `@prisma/adapter-postgresql` 등 별도 패키지 필요
- Node.js 네이티브 드라이버를 통해 연결
- 더 나은 성능과 호환성 제공

```typescript
// Prisma 6 방식 (여전히 지원되지만 권장되지 않음)
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

// Prisma 7 권장 방식 (Driver Adapter 사용)
import { PrismaClient } from '@prisma/client';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });
```

### 2. ESM (ECMAScript Modules) 지원 강화

**Prisma 6:**
- 주로 CommonJS 환경에서 사용
- ESM 지원이 제한적

**Prisma 7:**
- ESM을 완전히 지원
- `package.json`에 `"type": "module"` 설정 시 ESM 모드로 동작
- TypeScript `module: "NodeNext"` 설정과 호환

### 3. Generator 옵션 변경

**Prisma 6:**
```prisma
generator client {
  provider = "prisma-client-js"
}
```

**Prisma 7:**
```prisma
generator client {
  provider = "prisma-client-js"  // 또는 "prisma-client"
  previewFeatures = ["typedSql", "relationJoins"]
  output = "./generated"  // 선택적
  moduleFormat = "esm"    // ESM 모드 지정
}
```

### 4. Node.js 버전 요구사항 강화

**Prisma 6:**
- Node.js 14+ 지원

**Prisma 7:**
- **Node.js 20.19+** 또는 **22.12+** 또는 **24.0+** 필수
- 더 낮은 버전에서는 Prisma CLI 실행 시 에러 발생

---

## Node.js 버전 호환성

### 버전별 호환성

| Prisma 버전 | Node.js 최소 버전 | Node.js 권장 버전 |
|------------|------------------|------------------|
| Prisma 6.x | 14.0.0+ | 18.0.0+ |
| Prisma 7.0.x | 20.19.0+ | 20.19.0+ |
| Prisma 7.1.x | 20.19.0+ | 20.19.0+ |
| Prisma 7.2.x | 20.19.0+ | 20.19.0+ |
| Prisma 7.3.x | 20.19.0+ | 22.12.0+ |

### Node.js 버전 확인

```bash
node --version
# 출력 예시: v20.11.1 (Prisma 7.3+ 사용 불가)
# 출력 예시: v20.19.0 (Prisma 7.3+ 사용 가능)
```

### Node.js 버전 업그레이드 방법

#### nvm 사용 시

```bash
# 최신 LTS 버전 설치
nvm install 20.19.0
nvm use 20.19.0

# 또는 .nvmrc 파일 생성 후
echo "20.19.0" > .nvmrc
nvm use
```

#### 직접 설치 시

- [Node.js 공식 사이트](https://nodejs.org/)에서 다운로드
- 또는 Homebrew: `brew install node@20`

---

## 패키지 매니저별 호환성

### npm

**장점:**
- Prisma와 가장 호환성이 좋음
- 추가 설정 불필요

**단점:**
- 설치 속도가 느림
- 디스크 공간 사용량이 큼

**설정:**
```json
// package.json
{
  "type": "module"  // ESM 사용 시
}
```

### pnpm

**장점:**
- 빠른 설치 속도
- 디스크 공간 효율적

**단점:**
- Prisma와 호환성 문제 발생 가능
- 추가 설정 필요

**필수 설정 (.npmrc):**
```ini
# Prisma 패키지 호이스팅
public-hoist-pattern[]=@prisma/*

# Peer dependency 호환성
legacy-peer-deps=true

# 자동 피어 의존성 설치
auto-install-peers=true
```

**주의사항:**
- `shamefully-hoist=true`는 사용하지 않는 것을 권장 (다른 패키지와 충돌 가능)
- `node-linker=hoisted`는 필요시에만 사용

### yarn

**장점:**
- npm과 유사한 호환성

**단점:**
- pnpm보다 느림

**설정:**
```yaml
# .yarnrc.yml
nodeLinker: node-modules
```

---

## ESM 모듈 시스템 호환성

### CommonJS vs ESM

**CommonJS (Prisma 6 주로 사용):**
```javascript
// package.json에 "type": "module" 없음
const { PrismaClient } = require('@prisma/client');
```

**ESM (Prisma 7 권장):**
```javascript
// package.json에 "type": "module" 있음
import { PrismaClient } from '@prisma/client';
```

### ESM 설정 방법

#### 1. package.json 설정

```json
{
  "type": "module",
  "scripts": {
    "prisma:generate": "prisma generate"
  }
}
```

#### 2. tsconfig.json 설정

```json
{
  "compilerOptions": {
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "target": "ES2023"
  }
}
```

#### 3. Prisma Schema 설정

```prisma
generator client {
  provider = "prisma-client-js"
  previewFeatures = ["typedSql"]
  moduleFormat = "esm"  // ESM 모드 명시
}
```

### ESM 관련 에러 해결

#### ERR_REQUIRE_ESM 에러

**증상:**
```
Error [ERR_REQUIRE_ESM]: require() of ES Module .../zeptomatch/dist/index.js
```

**원인:**
- Prisma CLI가 CommonJS로 실행되지만 내부 의존성이 ESM 모듈
- pnpm의 호이스팅 문제로 모듈 해석 실패

**해결 방법:**

1. **pnpx로 최신 Prisma 사용 (권장)**
   ```json
   {
     "scripts": {
       "prisma:generate": "pnpx prisma@latest generate --schema=./prisma/schema.prisma"
     }
   }
   ```

2. **.npmrc 설정 확인**
   ```ini
   public-hoist-pattern[]=@prisma/*
   legacy-peer-deps=true
   ```

3. **Node.js 버전 확인**
   ```bash
   node --version  # 20.19+ 필요
   ```

---

## 문제 해결 체크리스트

### 1단계: 환경 확인

```bash
# Node.js 버전 확인
node --version
# 출력: v20.19.0 이상이어야 함

# 패키지 매니저 버전 확인
pnpm --version  # 또는 npm --version

# Prisma 버전 확인
pnpm list prisma
```

**문제 발견 시:**
- Node.js 버전이 20.19 미만 → 업그레이드 필요
- Prisma 버전이 7.0 미만 → 업그레이드 고려

### 2단계: package.json 확인

```json
{
  "type": "module",  // ESM 사용 시 필수
  "dependencies": {
    "@prisma/client": "^7.0.0",
    "@prisma/adapter-pg": "^7.0.0"  // Driver Adapter 사용 시
  },
  "devDependencies": {
    "prisma": "^7.0.0"
  }
}
```

**체크 포인트:**
- ✅ `"type": "module"` 설정 여부 확인
- ✅ Prisma 버전이 7.0 이상인지 확인
- ✅ Driver Adapter 패키지 설치 여부 확인

### 3단계: .npmrc 설정 확인 (pnpm 사용 시)

```ini
# 필수 설정
public-hoist-pattern[]=@prisma/*
legacy-peer-deps=true
auto-install-peers=true
strict-peer-dependencies=false
```

**체크 포인트:**
- ✅ `public-hoist-pattern[]=@prisma/*` 설정 확인
- ✅ `legacy-peer-deps=true` 설정 확인
- ❌ `shamefully-hoist=true` 제거 (필요시에만 사용)

### 4단계: Prisma Schema 확인

```prisma
generator client {
  provider = "prisma-client-js"
  previewFeatures = ["typedSql"]  // 선택적
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

**체크 포인트:**
- ✅ generator provider가 올바른지 확인
- ✅ datasource provider가 올바른지 확인
- ✅ DATABASE_URL 환경 변수 설정 확인

### 5단계: Prisma CLI 실행 방식 확인

**권장 방식:**
```json
{
  "scripts": {
    "prisma:generate": "pnpx prisma@latest generate --schema=./prisma/schema.prisma",
    "prisma:migrate": "pnpx prisma@latest migrate dev --schema=./prisma/schema.prisma",
    "prisma:format": "pnpx prisma@latest format --schema=./prisma/schema.prisma",
    "prisma:validate": "pnpx prisma@latest validate --schema=./prisma/schema.prisma"
  }
}
```

**이유:**
- `pnpx prisma@latest`는 최신 Prisma를 임시로 다운로드해 실행
- 로컬 설치된 Prisma의 ESM 호환성 문제를 우회
- 매번 최신 버전 사용으로 버그 수정 자동 반영

### 6단계: 에러별 해결 방법

#### 에러 1: ERR_REQUIRE_ESM

```
Error [ERR_REQUIRE_ESM]: require() of ES Module .../zeptomatch/dist/index.js
```

**해결 순서:**
1. Node.js 버전 확인 및 업그레이드 (20.19+)
2. `.npmrc`에 `public-hoist-pattern[]=@prisma/*` 추가
3. `pnpx prisma@latest` 사용
4. `node_modules` 삭제 후 재설치: `rm -rf node_modules pnpm-lock.yaml && pnpm install`

#### 에러 2: Node.js 버전 불일치

```
Prisma only supports Node.js versions 20.19+, 22.12+, 24.0+.
```

**해결 순서:**
1. Node.js 버전 확인: `node --version`
2. nvm으로 업그레이드: `nvm install 20.19.0 && nvm use 20.19.0`
3. 또는 직접 설치: [Node.js 공식 사이트](https://nodejs.org/)

#### 에러 3: Prisma Client 생성 실패

```
Error: Can't find Prisma Client
```

**해결 순서:**
1. Prisma Client 생성: `pnpm prisma:generate`
2. `node_modules` 확인: `ls node_modules/.prisma/client`
3. TypeScript 경로 확인: `import { PrismaClient } from '@prisma/client'`

#### 에러 4: Driver Adapter 연결 실패

```
Error: Invalid `prisma.xxx.findMany()` invocation
```

**해결 순서:**
1. Driver Adapter 패키지 설치 확인: `pnpm list @prisma/adapter-pg`
2. PrismaService에서 adapter 설정 확인
3. DATABASE_URL 환경 변수 확인

---

## 권장 설정

### 최종 권장 package.json 스크립트

```json
{
  "scripts": {
    "prisma:generate": "pnpx prisma@latest generate --schema=./prisma/schema.prisma",
    "prisma:migrate": "pnpx prisma@latest migrate dev --schema=./prisma/schema.prisma",
    "prisma:studio": "pnpx prisma@latest studio --schema=./prisma/schema.prisma",
    "prisma:format": "pnpx prisma@latest format --schema=./prisma/schema.prisma",
    "prisma:validate": "pnpx prisma@latest validate --schema=./prisma/schema.prisma",
    "prisma:deploy": "pnpx prisma@latest migrate deploy --schema=./prisma/schema.prisma",
    "prisma:reset": "pnpx prisma@latest migrate reset --schema=./prisma/schema.prisma"
  }
}
```

### 최종 권장 .npmrc (pnpm)

```ini
# Prisma 패키지 호이스팅
public-hoist-pattern[]=@prisma/*

# Peer dependency 호환성
legacy-peer-deps=true

# 자동 피어 의존성 설치
auto-install-peers=true

# Strict peer dependencies
strict-peer-dependencies=false
```

### 최종 권장 PrismaService (NestJS)

```typescript
import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PrismaService.name);
  private pool: Pool;

  constructor() {
    const pool = new Pool({
      connectionString: process.env.DATABASE_URL,
    });

    const adapter = new PrismaPg(pool);
    super({ adapter });

    this.pool = pool;
  }

  async onModuleInit() {
    try {
      await this.$connect();
      this.logger.log('Database connection established');
    } catch (error) {
      this.logger.error('Failed to connect to database', error);
      throw error;
    }
  }

  async onModuleDestroy() {
    await this.$disconnect();
    await this.pool.end();
    this.logger.log('Database connection closed');
  }

  async isHealthy(): Promise<boolean> {
    try {
      await this.$queryRaw`SELECT 1`;
      return true;
    } catch {
      return false;
    }
  }
}
```

---

## 참고 자료

- [Prisma 공식 문서](https://www.prisma.io/docs)
- [Prisma 7 릴리스 노트](https://github.com/prisma/prisma/releases)
- [Prisma GitHub Issues](https://github.com/prisma/prisma/issues)
- [Node.js 버전 지원 정책](https://nodejs.org/en/about/releases/)

---

## 문제 해결 요약

### 빠른 해결 체크리스트

1. ✅ **Node.js 버전**: 20.19+ 확인
2. ✅ **Prisma 스크립트**: `pnpx prisma@latest` 사용
3. ✅ **.npmrc 설정**: `public-hoist-pattern[]=@prisma/*` 및 `legacy-peer-deps=true`
4. ✅ **의존성 재설치**: `rm -rf node_modules pnpm-lock.yaml && pnpm install`
5. ✅ **Prisma Client 생성**: `pnpm prisma:generate`

이 순서대로 진행하면 대부분의 문제가 해결됩니다.
