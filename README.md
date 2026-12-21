# MY SHOP

React로 만든 종합 쇼핑몰 데모 (브랜드 이름은 임시, `src/config/brand.ts`에서 변경)

## 기술 스택

- React 18 + TypeScript + Vite
- react-router (페이지 주소)
- TanStack Query (상품·주문 데이터 불러오기)
- Zustand (장바구니, 찜, 로그인 상태)
- 백엔드 없이 `src/api` 층에서 샘플 데이터와 localStorage로 서버를 흉내 냄 → 나중에 실제 API로 교체 예정

## 실행

```bash
npm install
npm run dev
```

## 페이지

| 주소 | 화면 |
|---|---|
| `/` | 메인 |
| `/category/:categoryId` | 카테고리별 상품 목록 |
| `/search?q=검색어` | 검색 결과 |
| `/products/:productId` | 상품 상세 |
| `/cart` | 장바구니 |
| `/checkout` | 주문/결제 |
| `/mypage` | 마이페이지 |
| `/login` | 로그인 |

## 진행 상황

| 날짜 | 내용 | 상태 |
|---|---|---|
| 2026-12-21 | 뼈대: 라우터, 공통 레이아웃, 빈 페이지 | 완료 |
| | 데이터 층: 샘플 상품, 가짜 API, TanStack Query | 예정 |
| | 상품 목록 · 검색 | 예정 |
| | 상품 상세 | 예정 |
| | 장바구니 | 예정 |
| | 로그인 · 주문 | 예정 |
| | 마이페이지 · 메인 | 예정 |

## 데모영상



https://github.com/user-attachments/assets/fc3a431b-aa49-4b09-b3f4-7258c58177fa


