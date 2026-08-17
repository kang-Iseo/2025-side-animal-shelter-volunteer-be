# 역할(Role) 시스템 설계 가이드

## 요구사항 분석

### 현재 요구사항
- 일반 유저가 기본 상태
- 모집글 등록을 위해 인증/승인 프로세스 필요
- 역할 변경 이력 관리 필요

### 고려사항
1. **역할 승인 프로세스**: 요청 → 대기 → 승인/거절
2. **역할 이력 관리**: 언제 어떤 역할을 얻었는지 추적
3. **다중 역할 지원**: 일반 유저이면서 모집자일 수도 있음
4. **확장성**: 향후 권한(Permission) 시스템 추가 가능

---

## 설계 옵션 비교

### 옵션 1: 현재 방식 (String 필드)

```prisma
model User {
  role String @default("USER") // "USER", "ORGANIZER", "ADMIN"
}
```

**장점:**
- 간단하고 빠름
- 쿼리가 단순함

**단점:**
- 역할 승인 프로세스 관리 불가
- 역할 변경 이력 추적 불가
- 다중 역할 지원 불가
- 권한 시스템 확장 어려움

### 옵션 2: Role 테이블 분리 (권장)

```prisma
model Role {
  id          BigInt    @id @default(autoincrement())
  name        String    @unique // "USER", "ORGANIZER", "ADMIN"
  description String?
  isDefault   Boolean   @default(false) // 기본 역할 여부
}

model UserRole {
  id        BigInt    @id @default(autoincrement())
  userId    BigInt
  roleId    BigInt
  status    RoleStatus @default(PENDING) // PENDING, APPROVED, REJECTED
  requestedAt DateTime @default(now())
  approvedAt  DateTime?
  approvedBy  BigInt?  // 승인한 관리자 ID
  reason      String?  // 승인/거절 사유
}
```

**장점:**
- 역할 승인 프로세스 관리 가능
- 역할 변경 이력 추적 가능
- 다중 역할 지원 가능
- 권한 시스템 확장 용이

**단점:**
- 스키마가 복잡해짐
- 쿼리가 다소 복잡해짐

---

## 권장 설계안

역할 승인 프로세스와 이력 관리가 필요하므로 **Role 테이블을 분리**하는 것을 권장합니다.

### 스키마 설계

```prisma
// ============================================
// 역할 및 권한 관련
// ============================================

// 역할 마스터 (USER, ORGANIZER, ADMIN 등)
model Role {
  id          BigInt    @id @default(autoincrement()) @map("id")
  guid        String    @unique @map("guid") @db.VarChar(40)
  name        String    @unique @map("name") // "USER", "ORGANIZER", "ADMIN", "SHELTER"
  displayName String    @map("display_name") // "일반 사용자", "모집자", "관리자", "보호소"
  description String?   @map("description") @db.Text
  isDefault   Boolean   @default(false) @map("is_default") // 회원가입 시 기본 부여 여부
  isSystem    Boolean   @default(false) @map("is_system") // 시스템 역할 여부 (삭제 불가)
  priority    Int       @default(0) @map("priority") // 역할 우선순위 (높을수록 권한 높음)
  createdAt   DateTime  @default(now()) @map("created_at")
  updatedAt   DateTime  @updatedAt @map("updated_at")
  deletedAt   DateTime? @map("deleted_at")

  userRoles UserRole[]
  permissions RolePermission[]

  @@map("roles")
}

// 사용자-역할 연결 (다대다 관계)
model UserRole {
  id          BigInt     @id @default(autoincrement()) @map("id")
  guid        String     @unique @map("guid") @db.VarChar(40)
  userId      BigInt     @map("user_id")
  roleId      BigInt     @map("role_id")
  status      RoleStatus @default(PENDING) @map("status")
  
  // 승인 프로세스 관련
  requestedAt DateTime   @default(now()) @map("requested_at")
  requestedBy  BigInt?   @map("requested_by") // 본인이 요청한 경우 userId와 동일, 관리자가 부여한 경우 관리자 ID
  approvedAt  DateTime? @map("approved_at")
  approvedBy   BigInt?   @map("approved_by") // 승인한 관리자 ID
  rejectedAt  DateTime? @map("rejected_at")
  rejectedBy  BigInt?   @map("rejected_by") // 거절한 관리자 ID
  reason       String?   @map("reason") @db.Text // 승인/거절 사유
  
  expiresAt   DateTime? @map("expires_at") // 역할 만료일 (선택적)
  createdAt   DateTime  @default(now()) @map("created_at")
  updatedAt   DateTime  @updatedAt @map("updated_at")
  deletedAt   DateTime? @map("deleted_at")

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)
  role Role @relation(fields: [roleId], references: [id], onDelete: Cascade)

  @@unique([userId, roleId])
  @@index([userId, status])
  @@map("user_roles")
}

enum RoleStatus {
  PENDING   // 승인 대기 중
  APPROVED  // 승인됨 (활성)
  REJECTED  // 거절됨
  REVOKED   // 회수됨
  EXPIRED   // 만료됨
}

// 역할별 권한 (향후 확장용)
model Permission {
  id          BigInt    @id @default(autoincrement()) @map("id")
  guid        String    @unique @map("guid") @db.VarChar(40)
  name        String    @unique @map("name") // "volunteer.post.create", "volunteer.post.delete"
  displayName String    @map("display_name")
  description String?   @map("description") @db.Text
  resource    String    @map("resource") // "volunteer.post", "user", "admin"
  action      String    @map("action") // "create", "read", "update", "delete"
  createdAt   DateTime  @default(now()) @map("created_at")
  updatedAt   DateTime  @updatedAt @map("updated_at")
  deletedAt   DateTime? @map("deleted_at")

  rolePermissions RolePermission[]

  @@unique([resource, action])
  @@map("permissions")
}

// 역할-권한 연결 (다대다 관계)
model RolePermission {
  id           BigInt   @id @default(autoincrement()) @map("id")
  guid         String   @unique @map("guid") @db.VarChar(40)
  roleId       BigInt   @map("role_id")
  permissionId BigInt   @map("permission_id")
  createdAt    DateTime @default(now()) @map("created_at")
  updatedAt    DateTime @updatedAt @map("updated_at")
  deletedAt    DateTime? @map("deleted_at")

  role       Role       @relation(fields: [roleId], references: [id], onDelete: Cascade)
  permission Permission @relation(fields: [permissionId], references: [id], onDelete: Cascade)

  @@unique([roleId, permissionId])
  @@map("role_permissions")
}
```

### User 모델 수정

```prisma
model User {
  id           BigInt    @id @default(autoincrement()) @map("id")
  guid         String    @unique @map("guid") @db.VarChar(40)
  email        String    @unique @map("email")
  password     String?   @map("password")
  name         String    @map("name")
  nickname     String    @map("nickname")
  phone        String?   @map("phone")
  profileImage String?   @map("profile_image")
  status       String    @default("ACTIVE") @map("status")
  // role 필드 제거 (UserRole로 대체)
  loginMethod  String?   @default("EMAIL") @map("login_method")
  lastLoginAt  DateTime? @map("last_login_at")
  refreshToken String?   @map("refresh_token")
  createdAt    DateTime  @default(now()) @map("created_at")
  updatedAt    DateTime  @updatedAt @map("updated_at")
  deletedAt    DateTime? @map("deleted_at")

  accounts        Account[]
  locations       UserLocation[]
  bookmarkGroups  BookmarkGroup[]
  volunteerPosts  VolunteerPost[]
  applications    VolunteerApplication[]
  writtenReviews  Review[]               @relation("ReviewWriter")
  reputationGroup ReputationGroup?
  volunteerTimes  VolunteerTime[]
  userRoles       UserRole[]             // 추가

  @@map("users")
}
```

---

## 사용 시나리오

### 시나리오 1: 일반 유저가 모집자 역할 요청

```typescript
// 1. 사용자가 모집자 역할 요청
const roleRequest = await prisma.userRole.create({
  data: {
    guid: generateGuid(),
    userId: user.id,
    roleId: organizerRole.id, // ORGANIZER 역할 ID
    status: "PENDING",
    requestedAt: new Date(),
    requestedBy: user.id, // 본인이 요청
    reason: "봉사 모집글을 작성하고 싶습니다."
  }
})

// 2. 관리자가 승인
await prisma.userRole.update({
  where: { id: roleRequest.id },
  data: {
    status: "APPROVED",
    approvedAt: new Date(),
    approvedBy: adminUser.id,
    reason: "서류 검토 완료. 승인합니다."
  }
})
```

### 시나리오 2: 사용자의 활성 역할 조회

```typescript
// 사용자의 승인된 역할만 조회
const activeRoles = await prisma.userRole.findMany({
  where: {
    userId: user.id,
    status: "APPROVED",
    deletedAt: null,
    OR: [
      { expiresAt: null },
      { expiresAt: { gt: new Date() } }
    ]
  },
  include: {
    role: true
  }
})

// 역할 이름 배열로 변환
const roleNames = activeRoles.map(ur => ur.role.name)
// ["USER", "ORGANIZER"]
```

### 시나리오 3: 권한 체크

```typescript
// 사용자가 봉사 모집글을 작성할 수 있는지 확인
const canCreatePost = await prisma.userRole.findFirst({
  where: {
    userId: user.id,
    status: "APPROVED",
    deletedAt: null,
    role: {
      permissions: {
        some: {
          permission: {
            resource: "volunteer.post",
            action: "create"
          }
        }
      }
    }
  }
})

if (!canCreatePost) {
  throw new ForbiddenException("봉사 모집글 작성 권한이 없습니다.")
}
```

---

## 마이그레이션 전략

### 1단계: Role 테이블 생성 및 기본 데이터 삽입

```sql
-- 기본 역할 생성
INSERT INTO roles (guid, name, display_name, is_default, is_system, priority) VALUES
('role-user-001', 'USER', '일반 사용자', true, true, 0),
('role-organizer-001', 'ORGANIZER', '모집자', false, false, 1),
('role-admin-001', 'ADMIN', '관리자', false, true, 100);
```

### 2단계: 기존 User의 role을 UserRole로 마이그레이션

```typescript
// 마이그레이션 스크립트
const users = await prisma.user.findMany({
  where: { role: { not: null } }
})

for (const user of users) {
  const role = await prisma.role.findUnique({
    where: { name: user.role }
  })
  
  if (role) {
    await prisma.userRole.create({
      data: {
        guid: generateGuid(),
        userId: user.id,
        roleId: role.id,
        status: "APPROVED", // 기존 사용자는 자동 승인
        requestedAt: user.createdAt,
        approvedAt: user.createdAt
      }
    })
  }
}
```

### 3단계: User 모델에서 role 필드 제거

```prisma
// role 필드 제거
model User {
  // role String @default("USER") @map("role") // 제거
  userRoles UserRole[] // 추가
}
```

---

## 장점 요약

1. **역할 승인 프로세스**: 요청 → 대기 → 승인/거절 흐름 관리
2. **역할 이력 추적**: 언제 어떤 역할을 얻었는지, 누가 승인했는지 기록
3. **다중 역할 지원**: 한 사용자가 여러 역할을 가질 수 있음
4. **역할 만료 관리**: 임시 역할 부여 가능
5. **권한 시스템 확장**: Permission 테이블로 세밀한 권한 관리 가능
6. **감사(Audit)**: 모든 역할 변경 이력 추적 가능

---

## 결론

**역할 승인 프로세스가 필요하다면 Role 테이블을 분리하는 것을 강력히 권장합니다.**

현재 String 필드 방식은 간단하지만, 승인 프로세스와 이력 관리를 위해서는 별도 테이블이 필수입니다.
