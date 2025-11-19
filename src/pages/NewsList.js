import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function NewsList() {
  const [news, setNews] = useState([]);

  useEffect(() => {
    fetch("https://l8x6pp-8080.csb.app/api/news")
      .then((r) => r.json())
      .then(setNews)
      .catch((e) => console.error("Lỗi:", e));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Tin tức</h2>
      {news.length === 0 ? (
        <p>Đang tải...</p>
      ) : (
        <ul>
          {news.map((n) => (
            <li key={n.slug}>
              <Link to={`/news/${n.slug}`}>{n.title}</Link> — {n.author}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
