import { useState } from "react";
import API from "../api";

export default function CreatePost() {
  const [imageUrl, setImageUrl] = useState("");
  const [caption, setCaption] = useState("");

  const createPost = async () => {
    await API.post("/posts", { imageUrl, caption });
    window.location = "/feed";
  };

  return (
    <div>
      <h2>Create Post</h2>
      <input placeholder="Image URL" onChange={e => setImageUrl(e.target.value)} />
      <input placeholder="Caption" onChange={e => setCaption(e.target.value)} />
      <button onClick={createPost}>Post</button>
    </div>
  );
}
