import { useParams, useSearchParams } from 'react-router-dom';
import PagePlaceholder from '../components/common/PagePlaceholder';
import { CATEGORIES } from '../data/categories';
import NotFoundPage from './NotFoundPage';

/** 카테고리 목록(/category/:categoryId)과 검색 결과(/search?q=)를 함께 담당 */
export default function ProductListPage() {
  const { categoryId } = useParams();
  const [params] = useSearchParams();
  const keyword = params.get('q') ?? '';

  // 카테고리 주소인데 없는 카테고리면 404
  const category = CATEGORIES.find((c) => c.id === categoryId);
  if (categoryId && !category) return <NotFoundPage />;

  const title = category ? category.name : `'${keyword}' 검색 결과`;

  return (
    <PagePlaceholder
      title={title}
      items={['정렬 (추천순 · 낮은 가격순 · 높은 가격순 · 할인율순)', '상품 카드 목록']}
    />
  );
}
