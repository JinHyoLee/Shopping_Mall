import PagePlaceholder from '../components/common/PagePlaceholder';

export default function CheckoutPage() {
  return (
    <PagePlaceholder
      title="주문/결제"
      items={['배송지 입력', '결제 수단 선택', '최종 결제 금액 · 결제하기', '주문 완료 화면']}
    />
  );
}
