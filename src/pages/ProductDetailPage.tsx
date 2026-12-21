import { useParams } from 'react-router-dom';
import PagePlaceholder from '../components/common/PagePlaceholder';

export default function ProductDetailPage() {
  const { productId } = useParams();

  return (
    <PagePlaceholder
      title={`상품 상세 (${productId})`}
      items={['상품 이미지', '상품명 · 할인가 · 배송 안내', '수량 선택 · 장바구니 담기 · 찜']}
    />
  );
}
