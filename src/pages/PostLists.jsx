import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function PostLists() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://l8x6pp-8080.csb.app/api/posts")
      .then((res) => res.json())
      .then((data) => setPosts(data));
  }, []);

  return (
    <ul>
      {posts.map((p) => (
        <li key={p.slug}>
          <Link to={`/posts/${p.slug}`}>
            <h3>{p.title}</h3>
          </Link>
        </li>
      ))}
    </ul>
  );
}
