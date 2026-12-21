import { NavLink } from 'react-router-dom';
import { CATEGORIES } from '../../data/categories';

/** 헤더 아래 카테고리 메뉴. 지금 보고 있는 카테고리는 강조됨 */
export default function CategoryNav() {
  return (
    <nav className="category-nav">
      <div className="container category-inner">
        <NavLink to="/" end className="category-link">
          홈
        </NavLink>
        {CATEGORIES.map((c) => (
          <NavLink key={c.id} to={`/category/${c.id}`} className="category-link">
            {c.name}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
