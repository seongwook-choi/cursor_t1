# Next.js Cursor AI 샘플 프로젝트

이 프로젝트는 Next.js 14와 Cursor AI를 활용한 기본적인 웹 애플리케이션 샘플입니다.

## 🚀 주요 기능

- **Next.js 14 App Router**: 최신 App Router를 사용한 페이지 라우팅
- **TypeScript**: 타입 안전성을 보장하는 개발 환경
- **Tailwind CSS**: 유틸리티 퍼스트 CSS 프레임워크
- **API Routes**: 서버사이드 API 엔드포인트
- **클라이언트 컴포넌트**: React 상태 관리 및 상호작용

## 📁 프로젝트 구조

```
├── app/
│   ├── api/              # API 라우트
│   │   ├── hello/        # Hello API 예제
│   │   ├── todos/        # 할 일 목록 API
│   │   └── user/         # 사용자 정보 API
│   ├── globals.css       # 전역 스타일
│   ├── layout.tsx        # 루트 레이아웃
│   └── page.tsx          # 홈페이지
├── components/           # 재사용 가능한 컴포넌트
│   ├── Counter.tsx       # 카운터 컴포넌트
│   ├── TodoList.tsx      # 할 일 목록 컴포넌트
│   └── UserCard.tsx      # 사용자 카드 컴포넌트
├── package.json
├── next.config.js
├── tailwind.config.js
└── tsconfig.json
```

## 🛠️ 설치 및 실행

1. **의존성 설치**
   ```bash
   npm install
   ```

2. **개발 서버 실행**
   ```bash
   npm run dev
   ```

3. **브라우저에서 확인**
   ```
   http://localhost:3000
   ```

## 📚 사용된 기술

- **Next.js 14**: React 기반 풀스택 프레임워크
- **TypeScript**: 정적 타입 검사
- **Tailwind CSS**: CSS 프레임워크
- **App Router**: Next.js 13+ 새로운 라우팅 시스템

## 🎯 샘플 기능

### 1. 카운터
- React 상태 관리를 통한 숫자 증가/감소
- 버튼 클릭 이벤트 처리

### 2. 할 일 목록
- 동적 리스트 관리
- 체크박스로 완료 상태 토글
- 할 일 추가/삭제 기능

### 3. 사용자 정보
- API에서 데이터 가져오기
- 로딩 상태 표시
- 에러 처리

### 4. API 엔드포인트
- `GET /api/hello`: 인사말 API
- `POST /api/hello`: POST 요청 처리
- `GET /api/user`: 사용자 정보 조회
- `GET /api/todos`: 할 일 목록 조회
- `POST /api/todos`: 새 할 일 추가
- `PUT /api/todos`: 할 일 상태 업데이트
- `DELETE /api/todos`: 할 일 삭제

## 🔧 개발 명령어

```bash
# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start

# 린트 검사
npm run lint
```

## 📝 추가 학습 자료

- [Next.js 공식 문서](https://nextjs.org/docs)
- [TypeScript 핸드북](https://www.typescriptlang.org/docs/)
- [Tailwind CSS 문서](https://tailwindcss.com/docs)
- [React 공식 문서](https://react.dev/)

---

이 프로젝트는 Cursor AI와 함께 Next.js 개발을 시작하는 데 도움이 되도록 설계되었습니다. 각 컴포넌트와 API는 실제 프로젝트에서 사용할 수 있는 패턴을 보여줍니다.

