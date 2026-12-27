import type { Product, ProductQuery } from '../types/product';
import { salePrice } from '../utils/price';
import { ApiError, delay, readDb } from './db';

/** 검색 비교용: 대소문자·띄어쓰기를 무시함 ("무선이어폰" = "무선 이어폰") */
const normalize = (s: string) => s.toLowerCase().replace(/\s+/g, '');

/**
 * 상품 목록. 나중에 실제 서버를 붙이면
 * fetch(`/api/products?category=...&q=...&sort=...`)로 바꾸면 됨.
 */
export async function getProducts(query: ProductQuery = {}): Promise<Product[]> {
  await delay();
  const { categoryId, q, sort = 'recommended' } = query;
  const keyword = q ? normalize(q) : '';

  const result = readDb().products.filter(
    (p) =>
      (!categoryId || p.categoryId === categoryId) &&
      (!keyword || normalize(p.name).includes(keyword) || normalize(p.brand).includes(keyword)),
  );

  result.sort((a, b) => {
    if (sort === 'priceAsc') return salePrice(a) - salePrice(b);
    if (sort === 'priceDesc') return salePrice(b) - salePrice(a);
    if (sort === 'discount') return b.discountRate - a.discountRate;
    return b.salesCount - a.salesCount; // 추천순 = 많이 팔린 순
  });
  return result;
}

/** 상품 하나. 없으면 404 에러 */
export async function getProduct(id: string): Promise<Product> {
  await delay();
  const product = readDb().products.find((p) => p.id === id);
  if (!product) throw new ApiError(404, '상품을 찾을 수 없어요.');
  return product;
}
