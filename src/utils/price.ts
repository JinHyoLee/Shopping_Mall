import type { Product } from '../types/product';

/** 89000 → ₩89,000 */
export const won = (n: number) => `₩${n.toLocaleString('ko-KR')}`;

/** 할인가: 정가 × (100 - 할인율)%, 10원 단위로 반올림 */
export const salePrice = (p: Pick<Product, 'price' | 'discountRate'>) =>
  Math.round((p.price * (100 - p.discountRate)) / 100 / 10) * 10;
