import { useParams } from 'react-router-dom';
import PagePlaceholder from '../components/common/PagePlaceholder';
import { useProduct } from '../hooks/useProducts';

export default function ProductDetailPage() {
  const { productId } = useParams();
  const { data: product, isLoading, error } = useProduct(productId);

  // 1단계 임시 화면: 상품 하나 불러오기 확인용. 3단계에서 실제 상세 화면으로 바꿈
  if (isLoading) return <p className="muted">불러오는 중…</p>;
  if (error) return <p className="muted">{error.message}</p>;

  return (
    <PagePlaceholder
      title={product ? product.name : '상품 상세'}
      items={['상품 이미지', '상품명 · 할인가 · 배송 안내', '수량 선택 · 장바구니 담기 · 찜']}
    />
  );
}
