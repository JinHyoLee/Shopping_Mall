import { useQuery } from '@tanstack/react-query';
import { getProduct, getProducts } from '../api/products';
import type { ProductQuery } from '../types/product';

/**
 * 화면은 api 함수를 직접 부르지 않고 이 훅만 씀.
 * TanStack Query가 로딩·에러 상태와 캐싱(같은 조건이면 다시 요청하지 않음)을 맡아줌.
 */
export const useProducts = (query: ProductQuery = {}) =>
  useQuery({
    queryKey: ['products', query], // 조건이 바뀌면 자동으로 다시 불러옴
    queryFn: () => getProducts(query),
  });

export const useProduct = (id: string | undefined) =>
  useQuery({
    queryKey: ['product', id],
    queryFn: () => getProduct(id!),
    enabled: Boolean(id), // id가 있을 때만 요청
  });
