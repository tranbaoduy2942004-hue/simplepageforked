import { Routes, Route, useNavigate } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Posts from "./pages/Posts";
import PostLists from "./pages/PostLists";
import Post from "./pages/Post";
import NewPost from "./pages/NewPost";
import Login from "./pages/Login";
import Stats from "./pages/Stats";
import NoMatch from "./pages/NoMatch";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  function logOut() {
    setUser(null);
    navigate("/");
  }

  return (
    <>
      <Navbar user={user} onLogout={logOut} />
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/posts" element={<Posts />}>
          <Route index element={<PostLists />} />
          <Route path=":slug" element={<Post />} />
        </Route>

        <Route path="/about" element={<About />} />

        <Route
          path="/newpost"
          element={
            <ProtectedRoute user={user}>
              <NewPost />
            </ProtectedRoute>
          }
        />

        <Route
          path="/stats"
          element={
            <ProtectedRoute user={user}>
              <Stats />
            </ProtectedRoute>
          }
        />

        <Route path="/login" element={<Login onLogin={setUser} />} />
        <Route path="*" element={<NoMatch />} />
      </Routes>
    </>
  );
}
