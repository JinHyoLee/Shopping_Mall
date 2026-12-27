import { Link, useParams, useSearchParams } from 'react-router-dom';
import ProductCard from '../components/common/ProductCard';
import StatusView from '../components/common/StatusView';
import { CATEGORIES } from '../data/categories';
import { useProducts } from '../hooks/useProducts';
import { SORT_LABEL, type SortKey } from '../types/product';
import NotFoundPage from './NotFoundPage';

const SORT_KEYS = Object.keys(SORT_LABEL) as SortKey[];

/** 카테고리 목록(/category/:categoryId)과 검색 결과(/search?q=)를 함께 담당 */
export default function ProductListPage() {
  const { categoryId } = useParams();
  const [params, setParams] = useSearchParams();
  const keyword = params.get('q')?.trim() ?? '';

  // 정렬은 주소에 저장 (?sort=priceAsc) → 새로고침·링크 공유해도 유지. 잘못된 값이면 추천순
  const sortParam = params.get('sort') as SortKey | null;
  const sort: SortKey = sortParam && SORT_KEYS.includes(sortParam) ? sortParam : 'recommended';

  const category = CATEGORIES.find((c) => c.id === categoryId);
  const { data: products, isLoading, error, refetch } = useProducts({ categoryId, q: keyword, sort });

  // 카테고리 주소인데 없는 카테고리면 404
  if (categoryId && !category) return <NotFoundPage />;

  function changeSort(next: SortKey) {
    const nextParams = new URLSearchParams(params); // 검색어(q)는 그대로 두고 정렬만 바꿈
    if (next === 'recommended') nextParams.delete('sort');
    else nextParams.set('sort', next);
    setParams(nextParams, { replace: true });
  }

  const isSearch = !categoryId;
  const noResult = products?.length === 0;
  // 정렬·개수는 보여줄 상품이 있을 때만 (검색어 없는 /search, 결과 0개일 때는 숨김)
  const showTools = (!isSearch || Boolean(keyword)) && !noResult;
  const title = category ? category.name : keyword ? `'${keyword}' 검색 결과` : '검색';

  // 결과가 없을 때 보여줄 카테고리 바로가기
  const categoryLinks = (
    <div className="chip-list">
      {CATEGORIES.map((c) => (
        <Link key={c.id} to={`/category/${c.id}`} className="chip">
          {c.name}
        </Link>
      ))}
    </div>
  );

  function renderBody() {
    if (isSearch && !keyword) {
      return <StatusView type="empty" title="검색어를 입력해 주세요." action={categoryLinks} />;
    }
    if (isLoading) return <StatusView type="loading" />;
    if (error) {
      return (
        <StatusView
          type="error"
          title="상품을 불러오지 못했어요."
          description={error.message}
          action={
            <button className="btn-outline" onClick={() => refetch()}>
              다시 시도
            </button>
          }
        />
      );
    }
    if (!products || products.length === 0) {
      return (
        <StatusView
          type="empty"
          title={isSearch ? `'${keyword}'에 대한 검색 결과가 없어요.` : '아직 등록된 상품이 없어요.'}
          description="다른 검색어를 입력하거나 카테고리를 둘러보세요."
          action={categoryLinks}
        />
      );
    }
    return (
      <div className="product-grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    );
  }

  return (
    <section>
      <div className="list-header">
        <h1 className="page-title">{title}</h1>
        {showTools && products && !isLoading && (
          <span className="list-count">총 {products.length}개</span>
        )}
      </div>

      {showTools && (
        <div className="sort-bar" role="group" aria-label="정렬">
          {SORT_KEYS.map((key) => (
            <button
              key={key}
              className={`sort-btn ${sort === key ? 'active' : ''}`}
              aria-pressed={sort === key}
              onClick={() => changeSort(key)}
            >
              {SORT_LABEL[key]}
            </button>
          ))}
        </div>
      )}

      {renderBody()}
    </section>
  );
}
