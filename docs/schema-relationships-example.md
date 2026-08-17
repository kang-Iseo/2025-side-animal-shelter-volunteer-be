# 봉사 구인글 관련 테이블 관계 설명

이 문서는 봉사 구인글 시스템의 테이블 간 관계를 실제 시나리오를 통해 설명합니다.

## 테이블 구조 개요

```
User (사용자)
  ├── VolunteerPost (작성한 봉사 구인글)
  │   ├── VolunteerTimeSlot (봉사 시간대)
  │   ├── VolunteerPostItem (필요한 준비물)
  │   │   └── Item (준비물 마스터)
  │   ├── VolunteerApplication (신청자들)
  │   │   ├── ApplicationTimeSlot (신청자가 선택한 시간대)
  │   │   └── VolunteerApplicationCancellation (취소 이력)
  │   ├── Bookmark (북마크)
  │   └── Review (리뷰)
  └── VolunteerTime (실제 참여한 봉사 시간 기록)
```

---

## 실제 시나리오 예시

### 시나리오: "서울 동물보호센터 봉사 모집"

#### 1단계: 봉사 구인글 작성

**사용자 A (보호소 직원)**가 봉사 구인글을 작성합니다.

```typescript
// VolunteerPost 생성
const volunteerPost = {
  guid: "01HZ1234567890ABCDEFGHIJ",
  authorId: 1,  // 사용자 A의 ID
  categoryId: 5,  // "동물보호" 카테고리
  title: "서울 동물보호센터 봉사 모집",
  description: "유기견 산책 및 청소 봉사자를 모집합니다.",
  shelterName: "서울 동물보호센터",
  shelterAddress: "서울시 강남구 테헤란로 123",
  latitude: 37.5665,
  longitude: 126.9780,
  maxParticipants: 10,
  status: "RECRUITING",
  imageUrls: ["https://example.com/image1.jpg"]
}
```

**관계:**
- `User` (id: 1) ← `authorId` → `VolunteerPost` (1:N)
- `Category` (id: 5) ← `categoryId` → `VolunteerPost` (1:N)

---

#### 2단계: 봉사 시간대 설정

**사용자 A**가 봉사 가능한 시간대를 등록합니다.

```typescript
// VolunteerTimeSlot 생성 (같은 봉사 구인글에 여러 시간대)
const timeSlots = [
  {
    guid: "01HZ2345678901BCDEFGHIJK",
    volunteerPostId: 100,  // 위에서 생성한 봉사 구인글 ID
    date: "2024-02-15",
    startTime: "09:00",
    endTime: "12:00",
    maxParticipants: 5
  },
  {
    guid: "01HZ3456789012CDEFGHIJKL",
    volunteerPostId: 100,
    date: "2024-02-15",
    startTime: "13:00",
    endTime: "17:00",
    maxParticipants: 5
  },
  {
    guid: "01HZ4567890123DEFGHIJKLM",
    volunteerPostId: 100,
    date: "2024-02-16",
    startTime: "09:00",
    endTime: "12:00",
    maxParticipants: 5
  }
]
```

**관계:**
- `VolunteerPost` (id: 100) ← `volunteerPostId` → `VolunteerTimeSlot` (1:N)
- 하나의 봉사 구인글에 여러 시간대가 연결됨

---

#### 3단계: 필요 준비물 등록

**사용자 A**가 봉사에 필요한 준비물을 등록합니다.

```typescript
// 먼저 Item 마스터에 준비물이 없으면 생성
const items = [
  {
    guid: "01HZ5678901234EFGHIJKLMN",
    name: "장갑",
    unit: "켤레"
  },
  {
    guid: "01HZ6789012345FGHIJKLMNO",
    name: "마스크",
    unit: "개"
  }
]

// VolunteerPostItem으로 봉사 구인글과 준비물 연결
const postItems = [
  {
    guid: "01HZ7890123456GHIJKLMNOP",
    volunteerPostId: 100,
    itemId: 50,  // 장갑의 ID
    quantity: "10켤레",
    isRequired: true
  },
  {
    guid: "01HZ8901234567HIJKLMNOPQ",
    volunteerPostId: 100,
    itemId: 51,  // 마스크의 ID
    quantity: "20개",
    isRequired: true
  }
]
```

**관계:**
- `VolunteerPost` (id: 100) ← `volunteerPostId` → `VolunteerPostItem` (1:N)
- `Item` (id: 50, 51) ← `itemId` → `VolunteerPostItem` (1:N)
- `VolunteerPostItem`은 `VolunteerPost`와 `Item`을 연결하는 **다대다 관계의 중간 테이블**
- 같은 `Item`을 여러 `VolunteerPost`에서 재사용 가능 (예: "장갑"은 다른 봉사 구인글에서도 사용)

---

#### 4단계: 봉사 신청

**사용자 B, C, D**가 봉사에 신청합니다.

```typescript
// 사용자 B의 신청
const applicationB = {
  guid: "01HZ9012345678IJKLMNOPQR",
  userId: 2,  // 사용자 B의 ID
  volunteerPostId: 100,
  status: "PENDING",
  message: "동물을 좋아해서 신청합니다!"
}

// 사용자 C의 신청
const applicationC = {
  guid: "01HZ0123456789JKLMNOPQRS",
  userId: 3,  // 사용자 C의 ID
  volunteerPostId: 100,
  status: "APPROVED",  // 승인됨
  message: "경험이 많습니다."
}

// 사용자 D의 신청
const applicationD = {
  guid: "01HZ1234567890KLMNOPQRST",
  userId: 4,  // 사용자 D의 ID
  volunteerPostId: 100,
  status: "PENDING"
}
```

**관계:**
- `User` (id: 2, 3, 4) ← `userId` → `VolunteerApplication` (1:N)
- `VolunteerPost` (id: 100) ← `volunteerPostId` → `VolunteerApplication` (1:N)
- 한 사용자는 같은 봉사 구인글에 **한 번만 신청 가능** (`@@unique([userId, volunteerPostId])`)

---

#### 5단계: 신청자가 시간대 선택

**사용자 C**가 승인된 후, 참여할 시간대를 선택합니다.

```typescript
// ApplicationTimeSlot 생성
const applicationTimeSlots = [
  {
    guid: "01HZ2345678901LMNOPQRSTU",
    volunteerApplicationId: 200,  // 사용자 C의 신청 ID
    volunteerTimeSlotId: 101,  // 2월 15일 오전 9-12시 시간대
  },
  {
    guid: "01HZ3456789012MNOPQRSTUV",
    volunteerApplicationId: 200,
    volunteerTimeSlotId: 103,  // 2월 16일 오전 9-12시 시간대
  }
]
```

**관계:**
- `VolunteerApplication` (id: 200) ← `volunteerApplicationId` → `ApplicationTimeSlot` (1:N)
- `VolunteerTimeSlot` (id: 101, 103) ← `volunteerTimeSlotId` → `ApplicationTimeSlot` (1:N)
- `ApplicationTimeSlot`은 `VolunteerApplication`과 `VolunteerTimeSlot`을 연결하는 **다대다 관계의 중간 테이블**
- 한 신청자가 여러 시간대를 선택할 수 있고, 한 시간대에 여러 신청자가 선택할 수 있음

**데이터 흐름:**
```
VolunteerPost (봉사 구인글)
  └── VolunteerTimeSlot (봉사 시간대들)
      ├── 시간대 1: 2/15 09:00-12:00
      ├── 시간대 2: 2/15 13:00-17:00
      └── 시간대 3: 2/16 09:00-12:00

VolunteerApplication (신청자들)
  └── ApplicationTimeSlot (선택한 시간대)
      ├── 사용자 C → 시간대 1 선택
      └── 사용자 C → 시간대 3 선택
```

---

#### 6단계: 신청 취소

**사용자 B**가 신청을 취소합니다.

```typescript
// VolunteerApplicationCancellation 생성
const cancellation = {
  guid: "01HZ4567890123NOPQRSTUVW",
  applicationId: 201,  // 사용자 B의 신청 ID
  reason: "개인 사정으로 참여가 어렵습니다.",
  cancelledBy: "USER"  // USER 또는 ORGANIZER
}

// VolunteerApplication의 status도 업데이트
// status: "PENDING" → "CANCELLED"
```

**관계:**
- `VolunteerApplication` (id: 201) ← `applicationId` → `VolunteerApplicationCancellation` (1:N)
- 한 신청에 여러 번의 취소 이력이 기록될 수 있음 (예: 취소 후 재신청 후 다시 취소)

---

#### 7단계: 실제 봉사 참여 및 시간 기록

**사용자 C**가 실제로 봉사에 참여했습니다.

```typescript
// VolunteerTime 생성 (실제 참여 시간 기록)
const volunteerTimes = [
  {
    guid: "01HZ5678901234OPQRSTUVWX",
    userId: 3,  // 사용자 C
    volunteerPostId: 100,
    applicationId: 200,  // 신청 ID (선택적)
    date: "2024-02-15",
    startTime: "2024-02-15T09:00:00Z",
    endTime: "2024-02-15T12:00:00Z",
    hours: 3.0,
    verified: true,
    verifiedBy: "1"  // 사용자 A (보호소 직원)의 ID
  },
  {
    guid: "01HZ6789012345PQRSTUVWXY",
    userId: 3,
    volunteerPostId: 100,
    applicationId: 200,
    date: "2024-02-16",
    startTime: "2024-02-16T09:00:00Z",
    endTime: "2024-02-16T12:00:00Z",
    hours: 3.0,
    verified: true,
    verifiedBy: "1"
  }
]
```

**관계:**
- `User` (id: 3) ← `userId` → `VolunteerTime` (1:N)
- `VolunteerPost` (id: 100) ← `volunteerPostId` → `VolunteerTime` (1:N)
- `VolunteerTime`은 **실제 참여한 시간**을 기록하는 테이블
- `ApplicationTimeSlot`은 "신청한 시간대"이고, `VolunteerTime`은 "실제 참여한 시간"임

**차이점:**
- `ApplicationTimeSlot`: 신청 시 선택한 시간대 (계획)
- `VolunteerTime`: 실제로 참여한 시간 (실제)

---

## 관계 요약

### 1:N 관계 (일대다)

| 부모 테이블 | 자식 테이블 | 설명 |
|------------|------------|------|
| `User` | `VolunteerPost` | 한 사용자가 여러 봉사 구인글 작성 |
| `User` | `VolunteerApplication` | 한 사용자가 여러 봉사에 신청 |
| `User` | `VolunteerTime` | 한 사용자가 여러 번 봉사 참여 |
| `VolunteerPost` | `VolunteerTimeSlot` | 한 봉사 구인글에 여러 시간대 |
| `VolunteerPost` | `VolunteerPostItem` | 한 봉사 구인글에 여러 준비물 |
| `VolunteerPost` | `VolunteerApplication` | 한 봉사 구인글에 여러 신청자 |
| `VolunteerApplication` | `ApplicationTimeSlot` | 한 신청에 여러 시간대 선택 |
| `VolunteerApplication` | `VolunteerApplicationCancellation` | 한 신청에 여러 취소 이력 |

### N:M 관계 (다대다)

| 테이블 1 | 중간 테이블 | 테이블 2 | 설명 |
|---------|-----------|---------|------|
| `VolunteerPost` | `VolunteerPostItem` | `Item` | 봉사 구인글과 준비물 (한 봉사에 여러 준비물, 한 준비물을 여러 봉사에서 사용) |
| `VolunteerApplication` | `ApplicationTimeSlot` | `VolunteerTimeSlot` | 신청자와 시간대 (한 신청자가 여러 시간대 선택, 한 시간대에 여러 신청자) |

### 중요 제약사항

1. **중복 신청 방지**
   ```prisma
   @@unique([userId, volunteerPostId])
   ```
   - 한 사용자는 같은 봉사 구인글에 한 번만 신청 가능

2. **중복 준비물 방지**
   ```prisma
   @@unique([volunteerPostId, itemId])
   ```
   - 한 봉사 구인글에 같은 준비물을 중복 등록 불가

3. **중복 시간대 선택 방지**
   ```prisma
   @@unique([volunteerApplicationId, volunteerTimeSlotId])
   ```
   - 한 신청에서 같은 시간대를 중복 선택 불가

---

## 실제 쿼리 예시

### 1. 봉사 구인글과 관련된 모든 정보 조회

```typescript
const post = await prisma.volunteerPost.findUnique({
  where: { id: 100 },
  include: {
    author: true,  // 작성자 정보
    category: true,  // 카테고리 정보
    timeSlots: true,  // 봉사 시간대들
    postItems: {
      include: {
        item: true  // 준비물 정보
      }
    },
    applications: {
      include: {
        user: true,  // 신청자 정보
        timeSlots: {
          include: {
            timeSlot: true  // 선택한 시간대 정보
          }
        }
      }
    }
  }
})
```

### 2. 사용자가 신청한 봉사와 선택한 시간대 조회

```typescript
const applications = await prisma.volunteerApplication.findMany({
  where: { userId: 3 },
  include: {
    volunteerPost: {
      include: {
        category: true
      }
    },
    timeSlots: {
      include: {
        timeSlot: true
      }
    }
  }
})
```

### 3. 실제 참여한 봉사 시간 조회

```typescript
const volunteerTimes = await prisma.volunteerTime.findMany({
  where: { 
    userId: 3,
    verified: true  // 인증된 봉사 시간만
  },
  include: {
    volunteerPost: true
  }
})

// 총 봉사 시간 계산
const totalHours = volunteerTimes.reduce((sum, vt) => sum + vt.hours, 0)
```

---

## 데이터 흐름 다이어그램

```
[User A] 작성
    ↓
[VolunteerPost] "서울 동물보호센터 봉사 모집"
    ├── [VolunteerTimeSlot] 2/15 09:00-12:00
    ├── [VolunteerTimeSlot] 2/15 13:00-17:00
    ├── [VolunteerTimeSlot] 2/16 09:00-12:00
    │
    ├── [VolunteerPostItem] → [Item] "장갑"
    ├── [VolunteerPostItem] → [Item] "마스크"
    │
    └── [VolunteerApplication] User B 신청
        ├── [ApplicationTimeSlot] → [VolunteerTimeSlot] 2/15 09:00-12:00
        └── [VolunteerApplicationCancellation] 취소 이력
    │
    └── [VolunteerApplication] User C 신청 (승인됨)
        ├── [ApplicationTimeSlot] → [VolunteerTimeSlot] 2/15 09:00-12:00
        └── [ApplicationTimeSlot] → [VolunteerTimeSlot] 2/16 09:00-12:00
            ↓ 실제 참여
        └── [VolunteerTime] 2/15 3시간 (인증됨)
        └── [VolunteerTime] 2/16 3시간 (인증됨)
```

---

## 핵심 포인트

1. **VolunteerPost**는 모든 봉사 관련 데이터의 중심
2. **VolunteerTimeSlot**은 봉사 가능 시간대를 정의
3. **ApplicationTimeSlot**은 신청자가 선택한 시간대 (계획)
4. **VolunteerTime**은 실제 참여한 시간 (실제)
5. **Item**은 재사용 가능한 준비물 마스터 데이터
6. **VolunteerPostItem**은 봉사 구인글과 준비물을 연결
7. **VolunteerApplicationCancellation**은 취소 이력을 기록 (감사/분석용)
