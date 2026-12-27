import type { Product } from '../types/product';

/*
 * 샘플 상품 20개 (카테고리마다 5개). 브랜드는 모두 지어낸 이름.
 * 가짜 DB(api/db.ts)가 처음 만들어질 때 이 데이터로 채워짐.
 */

// [id, 상품명, 브랜드, 카테고리, 정가, 할인율, 재고, 이미지 파일, 신상품, 판매량, 설명]
type Row = [string, string, string, string, number, number, number, string, boolean, number, string];

const rows: Row[] = [
  // 푸드
  ['P001', '유기농 원두 1kg', '하루커피', 'food', 32000, 15, 64, 'coffee', false, 820, '고소하고 부드러운 미디엄 로스팅 원두예요.'],
  ['P002', '수제 그래놀라 500g', '오늘베이크', 'food', 12000, 0, 150, 'granola', false, 640, '견과류와 귀리를 듬뿍 넣어 오븐에 구웠어요.'],
  ['P003', '제주 감귤 5kg', '제주담', 'food', 28000, 20, 0, 'tangerine', false, 910, '당도 높은 제주 노지 감귤이에요.'],
  ['P004', '생수 2L 12병', '맑은샘', 'food', 9900, 10, 300, 'water', true, 1200, '매일 마시기 좋은 깨끗한 먹는샘물이에요.'],
  ['P005', '무항생제 계란 30구', '그린팜', 'food', 11900, 5, 45, 'eggs', true, 760, '무항생제 인증 농장에서 온 신선한 계란이에요.'],
  // 패션
  ['P006', '울 블렌드 니트 스웨터', '무드니트', 'fashion', 45000, 30, 22, 'sweater', false, 380, '부드러운 울 혼방 소재의 데일리 니트예요.'],
  ['P007', '워싱 데님 자켓', '인디고웍스', 'fashion', 79000, 25, 12, 'denim', false, 290, '오래 입어도 질리지 않는 클래식 데님 자켓이에요.'],
  ['P008', '코튼 기본 티셔츠', '데일리웨어', 'fashion', 15000, 0, 300, 'tshirt', false, 1500, '탄탄한 면 소재의 기본 반팔 티셔츠예요.'],
  ['P009', '쿠셔닝 러닝화', '러닝메이트', 'fashion', 89000, 20, 4, 'sneakers', true, 430, '가볍고 쿠션감 좋은 데일리 러닝화예요.'],
  ['P010', '캔버스 토트백', '에브리백', 'fashion', 25000, 10, 80, 'tote', true, 350, '노트북도 들어가는 넉넉한 캔버스 가방이에요.'],
  // 디지털
  ['P011', '노이즈캔슬링 무선 이어폰', '사운드랩', 'digital', 89000, 20, 120, 'earphone', false, 980, '주변 소음을 줄여주는 무선 이어폰이에요.'],
  ['P012', '스마트 워치', '타임핏', 'digital', 210000, 15, 35, 'smartwatch', false, 540, '심박수와 수면을 기록하는 스마트 워치예요.'],
  ['P013', '블루투스 스피커', '사운드랩', 'digital', 59000, 0, 0, 'speaker', false, 470, '작지만 풍성한 소리를 내는 휴대용 스피커예요.'],
  ['P014', '기계식 키보드', '키위테크', 'digital', 129000, 10, 48, 'keyboard', false, 320, '타건감이 좋은 텐키리스 기계식 키보드예요.'],
  ['P015', '무소음 무선 마우스', '키위테크', 'digital', 29000, 30, 3, 'mouse', true, 690, '클릭 소리가 거의 없는 무선 마우스예요.'],
  // 리빙
  ['P016', '극세사 차렵이불 Q', '포근홈', 'living', 69000, 35, 17, 'blanket', false, 410, '포근하고 가벼운 사계절 극세사 이불이에요.'],
  ['P017', '스테인리스 텀블러 500ml', '오브제리빙', 'living', 18000, 0, 210, 'tumbler', false, 880, '보온·보냉이 오래가는 이중 진공 텀블러예요.'],
  ['P018', '리드 디퓨저 세트', '숨결향', 'living', 25000, 15, 9, 'diffuser', false, 360, '은은한 향이 오래가는 디퓨저 세트예요.'],
  ['P019', '세라믹 머그컵 2P', '오브제리빙', 'living', 16000, 0, 95, 'mug', true, 520, '손에 잘 잡히는 도톰한 세라믹 머그컵이에요.'],
  ['P020', '라탄 수납 바구니', '살림공방', 'living', 22000, 20, 40, 'basket', true, 270, '자연 소재로 만든 다용도 수납 바구니예요.'],
];

export const SAMPLE_PRODUCTS: Product[] = rows.map(
  ([id, name, brand, categoryId, price, discountRate, stock, file, isNew, salesCount, description]) => ({
    id,
    name,
    brand,
    categoryId,
    price,
    discountRate,
    stock,
    image: `/images/products/${file}.png`,
    isNew,
    salesCount,
    description,
  }),
);
