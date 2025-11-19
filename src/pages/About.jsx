import { useEffect, useState } from "react";

export default function About() {
  // 🧠 Bước 1: tạo state để lưu tổng số bài viết
  const [count, setCount] = useState(null);

  // ⚡ Bước 2: gọi API khi trang load
  useEffect(() => {
    fetch("https://l8x6pp-8080.csb.app/api/blogs/count")
      .then((res) => res.json())
      .then((data) => setCount(data.total))
      .catch((err) => console.error("Lỗi khi fetch:", err));
  }, []);

  // 🎨 Bước 3: hiển thị ra giao diện
  return (
    <div style={{ padding: 20 }}>
      <h2>About View</h2>
      <p>Lorem ipsum dolor sit amet, consectetur adip.</p>

      {count !== null ? (
        <p>
          <b>Tổng số bài viết:</b> {count}
        </p>
      ) : (
        <p>Đang tải dữ liệu...</p>
      )}
    </div>
  );
}
