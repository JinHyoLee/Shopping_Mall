import PagePlaceholder from '../components/common/PagePlaceholder';

export default function CartPage() {
  return (
    <PagePlaceholder
      title="장바구니"
      items={['담은 상품 목록 (수량 변경 · 삭제)', '상품 금액 · 할인 · 배송비 · 결제 예정 금액']}
    />
  );
}
