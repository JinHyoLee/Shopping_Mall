import type { ReactNode } from 'react';

type Props =
  | { type: 'loading'; count?: number } // 불러오는 중: 카드 모양 회색 박스
  | { type: 'error' | 'empty'; title: string; description?: string; action?: ReactNode };

/** 불러오는 중 · 에러 · 결과 없음 화면을 한 곳에서 처리 */
export default function StatusView(props: Props) {
  if (props.type === 'loading') {
    return (
      <div className="product-grid" aria-busy="true" aria-label="불러오는 중">
        {Array.from({ length: props.count ?? 8 }, (_, i) => (
          <div key={i} className="skeleton-card">
            <div className="skeleton skeleton-thumb" />
            <div className="skeleton skeleton-line short" />
            <div className="skeleton skeleton-line" />
            <div className="skeleton skeleton-line short" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={`status-view ${props.type}`} role={props.type === 'error' ? 'alert' : undefined}>
      <p className="status-icon">{props.type === 'error' ? '⚠️' : '🔍'}</p>
      <p className="status-title">{props.title}</p>
      {props.description && <p className="status-desc">{props.description}</p>}
      {props.action && <div className="status-action">{props.action}</div>}
    </div>
  );
}
