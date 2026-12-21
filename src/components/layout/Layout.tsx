import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import CategoryNav from './CategoryNav';
import Footer from './Footer';

/** 모든 페이지 공통 틀: 헤더 + 카테고리 메뉴 + 본문 + 푸터 */
export default function Layout() {
  const { pathname } = useLocation();

  // 페이지를 옮기면 맨 위로 스크롤
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="app">
      <Header />
      <CategoryNav />
      <main className="main container">
        <Outlet /> {/* 주소에 맞는 페이지가 여기 들어감 */}
      </main>
      <Footer />
    </div>
  );
}
