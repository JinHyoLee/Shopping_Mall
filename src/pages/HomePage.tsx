import PagePlaceholder from '../components/common/PagePlaceholder';

export default function HomePage() {
  return (
    <PagePlaceholder
      title="메인"
      items={['배너 (이전/다음 버튼)', '할인 상품 줄', '신상품 줄']}
    />
  );
}
