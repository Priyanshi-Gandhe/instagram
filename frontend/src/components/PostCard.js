import API from "../api";

export default function PostCard({ post }) {
  const likePost = async () => {
    await API.post(`/posts/like/${post._id}`);
    window.location.reload();
  };

  const commentPost = async () => {
    const text = prompt("Enter comment");
    await API.post(`/posts/comment/${post._id}`, { text });
    window.location.reload();
  };

  return (
    <div style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
      <h4>{post.user.username}</h4>
      <img src={post.imageUrl} alt="" width="200" />
      <p>{post.caption}</p>

      <button onClick={likePost}>❤️ {post.likes.length}</button>
      <button onClick={commentPost}>💬 Comment</button>

      {post.comments.map((c, i) => (
        <p key={i}>💬 {c.text}</p>
      ))}
    </div>
  );
}
