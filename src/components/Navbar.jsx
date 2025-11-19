import { Link } from "react-router-dom";

export default function Navbar({ user, onLogout }) {
  return (
    <nav style={{ margin: 10 }}>
      <Link to="/" style={{ padding: 5 }}>
        Home
      </Link>
      <Link to="/contact" style={{ padding: 5 }}>
        contacts
      </Link>
      <Link to="/posts" style={{ padding: 5 }}>
        Posts
      </Link>
      <Link to="/newpost" style={{ padding: 5 }}>
        NewPost
      </Link>
      <Link to="/about" style={{ padding: 5 }}>
        About
      </Link>

      {user && (
        <Link to="/stats" style={{ padding: 5 }}>
          Stats
        </Link>
      )}
      {!user && (
        <Link to="/login" style={{ padding: 5 }}>
          Login
        </Link>
      )}
      {user && (
        <span
          onClick={onLogout}
          style={{ padding: 5, cursor: "pointer", color: "red" }}
        >
          Logout
        </span>
      )}
    </nav>
  );
}
