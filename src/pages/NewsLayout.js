import { Outlet } from "react-router-dom";

export default function NewsLayout() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Tin tức</h1>
      {/* chỗ này sẽ thay đổi giữa list và detail */}
      <Outlet />
    </div>
  );
}
