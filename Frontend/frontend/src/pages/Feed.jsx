import  { useEffect, useState } from "react";
import axios from "axios";

const Feed = () => {
  const [posts, setPosts] = useState([]);

  useEffect(()=>{
      axios.get("http://localhost:3000/posts").then((res)=>{
        setPosts(res.data.posts);
      })
  },[])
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
