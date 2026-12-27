/** 상품 하나의 데이터 (나중에 실제 서버가 돌려줄 모양과 같게 맞춤) */
export interface Product {
  id: string; // 예: P001
  name: string;
  brand: string;
  categoryId: string; // data/categories.ts의 id
  price: number; // 정가 (원)
  discountRate: number; // 할인율 (%), 0이면 할인 없음
  stock: number; // 0이면 품절
  image: string; // public 폴더 기준 경로
  isNew: boolean; // 신상품
  salesCount: number; // 판매량 (추천순 정렬에 사용)
  description: string;
}

export type SortKey = 'recommended' | 'priceAsc' | 'priceDesc' | 'discount';

export const SORT_LABEL: Record<SortKey, string> = {
  recommended: '추천순',
  priceAsc: '낮은 가격순',
  priceDesc: '높은 가격순',
  discount: '할인율순',
};

/** 상품 목록을 요청할 때 넘기는 조건 (모두 선택) */
export interface ProductQuery {
  categoryId?: string;
  q?: string; // 검색어
  sort?: SortKey;
}
