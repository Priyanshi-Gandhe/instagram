import { useEffect, useState } from "react";
import API from "../api";
import PostCard from "../components/PostCard";

export default function Feed() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    API.get("/posts/feed").then(res => setPosts(res.data));
  }, []);

  return (
    <div>
      <h2>Home Feed</h2>
      {posts.map(post => <PostCard key={post._id} post={post} />)}
    </div>
  );
}
