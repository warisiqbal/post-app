import  { useState } from "react";

const Feed = () => {
  const [posts, setPosts] = useState([
    {
      _id: 1,
      image:
        "https://ik.imagekit.io/va2h3pdgf/image_-u6G-GMrl.jpg",
      caption: "This is a sample caption for the post.",
    }
  ]);
  console.log(posts)
  return (
    <section className="feed">
      <h1>Feed Page</h1>
      {posts.length > 0 ? (
        
        posts.map((post) => (
          <div key={post._id} className="post-card">
            <img src={post.image} alt="Post" />
            <h3>{post.caption}</h3>
          </div>
        ))
      ) : (
        <p>No posts available.</p>
      )}
    </section>
  );
};

export default Feed;
