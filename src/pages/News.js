import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function News() {
  const { slug } = useParams();
  const [item, setItem] = useState();

  useEffect(() => {
    fetch(`https://l8x6pp-8080.csb.app/api/news/${slug}`)
      .then((r) => r.json())
      .then(setItem)
      .catch((e) => console.error("Lỗi:", e));
  }, [slug]);

  if (!item) return <p>Đang tải...</p>;

  return (
    <div style={{ padding: 20 }}>
      <h2>{item.title}</h2>
      <p>{item.content}</p>
      <p>
        <b>Tác giả:</b> {item.author}
      </p>
    </div>
  );
}
