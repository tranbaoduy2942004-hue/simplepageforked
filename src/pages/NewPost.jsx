import { useState } from "react";

export default function NewPost() {
  const [form, setForm] = useState({
    slug: "",
    title: "",
    description: ""
  });
  const [msg, setMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const res = await fetch("https://l8x6pp-8080.csb.app/api/post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      setMsg(data.message || "Created");
    } catch (error) {
      setMsg("Failed to create post");
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Add New Post</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Slug"
          onChange={(e) => setForm({ ...form, slug: e.target.value })}
        />
        <br />

        <input
          type="text"
          placeholder="Title"
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <br />

        <input
          type="text"
          placeholder="Description"
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />
        <br />

        <button type="submit">Add</button>
      </form>

      <p>{msg}</p>
    </div>
  );
}
