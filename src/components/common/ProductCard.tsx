import { Link } from 'react-router-dom';
import type { Product } from '../../types/product';
import { salePrice, won } from '../../utils/price';

const LOW_STOCK = 5; // 이 수 이하로 남으면 '품절 임박' 표시

/** 상품 카드: 상품 목록과 메인 화면에서 함께 사용 */
export default function ProductCard({ product }: { product: Product }) {
  const soldOut = product.stock === 0;
  const discounted = product.discountRate > 0;

  return (
    <Link to={`/products/${product.id}`} className={`product-card ${soldOut ? 'sold-out' : ''}`}>
      <div className="product-thumb">
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.isNew && <span className="tag-new">NEW</span>}
        {soldOut && <span className="sold-out-label">품절</span>}
      </div>

      <p className="product-brand">{product.brand}</p>
      <p className="product-name">{product.name}</p>

      <div className="product-price">
        {discounted && <span className="discount">{product.discountRate}%</span>}
        <strong>{won(salePrice(product))}</strong>
      </div>
      {discounted && <p className="original-price">{won(product.price)}</p>}

      {!soldOut && product.stock <= LOW_STOCK && (
        <p className="low-stock">품절 임박 · {product.stock}개 남음</p>
      )}
    </Link>
  );
}
