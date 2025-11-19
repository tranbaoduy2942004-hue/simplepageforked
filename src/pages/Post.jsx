import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Post() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    fetch(`https://l8x6pp-8080.csb.app/api/post/${slug}`)
      .then((res) => res.json())
      .then((data) => setPost(data));
  }, [slug]);

  if (!post) return <p>Loading...</p>;

  return (
    <div style={{ padding: 20 }}>
      <h3>{post.title}</h3>
      <p>{post.description}</p>
    </div>
  );
}
