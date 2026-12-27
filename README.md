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
| 2026-12-27 | 데이터 층: 샘플 상품, 가짜 API, TanStack Query | 완료 |
| 2026-12-27 | 상품 목록 · 검색: 상품 카드, 정렬, 결과 없음 · 에러 화면 | 완료 |
| | 상품 상세 | 예정 |
| | 장바구니 | 예정 |
| | 로그인 · 주문 | 예정 |
| | 마이페이지 · 메인 | 예정 |

## 구현된 기능

### 공통 레이아웃

- 헤더: 로고, 검색창, 로그인 · 마이페이지 · 장바구니 링크
- 카테고리 메뉴: 홈 · 푸드 · 패션 · 디지털 · 리빙, 지금 보고 있는 메뉴에 밑줄 표시
- 없는 주소나 없는 카테고리로 들어오면 404 화면
- 페이지를 옮기면 맨 위로 스크롤
- 브랜드 이름은 `src/config/brand.ts` 한 곳에서 관리 (현재 임시 이름)

### 데이터 층 (가짜 서버)

- 샘플 상품 20개 (카테고리마다 5개, 브랜드는 모두 지어낸 이름), 상품 이미지는 직접 만든 일러스트
- 상품 API: 목록(카테고리 · 검색어 · 정렬), 상품 하나 불러오기
  - 실제 서버처럼 0.2~0.4초 지연 후 응답하고, 실패는 에러(`ApiError`)로 돌려줌
- 검색: 상품명 · 브랜드에서 찾고, 대소문자와 띄어쓰기는 무시함 ("무선이어폰" = "무선 이어폰")
- 할인가는 정가 × (100 - 할인율)%를 10원 단위로 반올림해 계산함

### 상품 목록 · 검색

- 상품 카드: 이미지, 브랜드, 상품명, 할인율 · 할인가, 취소선 정가, NEW 배지
  - 재고 5개 이하면 "품절 임박", 재고 0이면 이미지를 흐리게 하고 "품절" 표시
- 정렬: 추천순(판매량) · 낮은 가격순 · 높은 가격순 · 할인율순
  - 고른 정렬을 주소에 저장(`?sort=priceAsc`)해서 새로고침 · 링크 공유 후에도 유지됨
- 카테고리 목록과 검색 결과를 같은 페이지에서 처리함 (`/category/:id`, `/search?q=`)
- 불러오는 동안 카드 모양 회색 박스, 결과가 없으면 안내 문구와 카테고리 바로가기, 에러가 나면 "다시 시도" 버튼
- 뒤로 가기를 하면 헤더 검색창 글자도 그때 검색어로 바뀜

## 주요 구현 기술

| 기술 | 사용한 곳 |
|---|---|
| react-router | 페이지마다 주소를 두고, 공통 레이아웃(`Outlet`) 안에서 페이지 전환. 카테고리 id(`useParams`)와 검색어 · 정렬(`useSearchParams`)을 주소에서 읽음 |
| API 층 (`src/api`) | 화면은 api 함수만 부르고, 지금은 샘플 데이터 + localStorage로 응답함. 나중에 백엔드를 붙이면 이 폴더 안만 `fetch`로 바꾸면 됨 |
| TanStack Query | 상품 데이터를 불러오고 로딩 · 에러 상태와 캐싱을 맡음. 같은 조건으로 다시 들어오면 재요청하지 않음 |
| DB 버전 관리 | 가짜 DB에 버전 번호를 두고, 샘플 데이터를 바꾸면 저장된 예전 데이터를 자동으로 새로 만듦 |
| 주소에 화면 상태 저장 | 정렬 값을 `?sort=`로 저장해 새로고침 · 공유 · 뒤로 가기에도 같은 화면 유지 |
| CSS Grid `auto-fill` | 화면 너비에 맞춰 한 줄 상품 수가 자동으로 바뀌는 카드 그리드 |

## 폴더 구조

```
public/images/products/  샘플 상품 이미지 20장
src/
  api/         가짜 서버: db(저장소 · 지연 · 에러), products
  components/
    layout/    Layout, Header, CategoryNav, Footer
    common/    ProductCard, StatusView, PagePlaceholder
  config/      brand (브랜드 이름 · 배송비 기준)
  data/        categories, products (샘플 데이터)
  hooks/       useProducts (TanStack Query)
  pages/       메인, 상품 목록, 상세, 장바구니, 주문, 마이페이지, 로그인, 404
  types/       product (데이터 모양 · 정렬 종류)
  utils/       price (할인가 · 금액 표시)
```

## 참고

- 데이터는 브라우저 localStorage의 `shop-db`에 저장됨
- 샘플 데이터로 되돌리려면 개발자도구 → Application → Local Storage에서 `shop-db`를 삭제하고 새로고침하면 됨
- 포트폴리오용 데모라 실제 주문과 결제는 이루어지지 않음

## 데모영상



https://github.com/user-attachments/assets/fc3a431b-aa49-4b09-b3f4-7258c58177fa



https://github.com/user-attachments/assets/48de644e-d12e-42c0-9f18-cf459d8fbed1


