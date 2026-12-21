interface Props {
  title: string;
  /** 앞으로 이 페이지에 들어갈 내용 (뼈대 단계 안내용) */
  items: string[];
}

/** 아직 구현하지 않은 페이지에 들어갈 내용을 보여주는 임시 화면 */
export default function PagePlaceholder({ title, items }: Props) {
  return (
    <section>
      <h1 className="page-title">{title}</h1>
      <div className="placeholder">
        {items.map((item) => (
          <div key={item} className="placeholder-box">
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}
