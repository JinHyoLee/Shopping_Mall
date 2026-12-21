export interface Category {
  id: string; // 주소에 쓰임: /category/food
  name: string;
}

/** 상품 카테고리 (상단 메뉴 순서) */
export const CATEGORIES: Category[] = [
  { id: 'food', name: '푸드' },
  { id: 'fashion', name: '패션' },
  { id: 'digital', name: '디지털' },
  { id: 'living', name: '리빙' },
];
