import { BRAND } from '../../config/brand';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-brand">{BRAND.name}</p>
        <p>{BRAND.slogan}</p>
        <p className="footer-note">포트폴리오용 데모 쇼핑몰. 실제 주문과 결제는 이루어지지 않음.</p>
      </div>
    </footer>
  );
}
