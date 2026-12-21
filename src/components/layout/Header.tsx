import { useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { BRAND } from '../../config/brand';

export default function Header() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [keyword, setKeyword] = useState(params.get('q') ?? '');

  const cartCount = 0; // 4단계(장바구니)에서 실제 개수로 연결

  function handleSearch(e: FormEvent) {
    e.preventDefault();
    const q = keyword.trim();
    if (q) navigate(`/search?q=${encodeURIComponent(q)}`);
  }

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">
          {BRAND.name}
        </Link>

        <form className="search" onSubmit={handleSearch} role="search">
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="상품명이나 브랜드를 검색해 보세요"
            aria-label="상품 검색"
          />
          <button type="submit" aria-label="검색">
            🔍
          </button>
        </form>

        <nav className="header-menu">
          <Link to="/login">로그인</Link>
          <Link to="/mypage">마이페이지</Link>
          <Link to="/cart" className="cart-link">
            장바구니
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </Link>
        </nav>
      </div>
    </header>
  );
}
