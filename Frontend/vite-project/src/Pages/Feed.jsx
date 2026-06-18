import React from "react";
import axios from "axios";
import { Trash } from 'lucide-react';

const Feed = () => {
  const [posts, setPosts] = React.useState([
    {
      _id: "6a2b996f785796d5b639e4c8",
      Image: "https://ik.imagekit.io/arnab024/image_co1XbjjyE.jpg",
      Caption: "Sunset",
    }
  ]);

  React.useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await axios.get("http://localhost:3000/posts");
        console.log(response.data);
        setPosts(response.data.posts);
      } catch (error) {
        console.error("Error fetching posts:", error);
      }
    };
    fetchPosts();
  }, []);
  return (
    <section className="feed-section">
      {posts.length > 0 ? (
        posts.map((post) => (
          <div className="post-card" key={post._id}>
            <img src={post.Image} alt={post.Caption} />
            <p>{post.Caption}</p>
            <button onClick={() => {
              axios.delete("http://localhost:3000/posts/" + post._id);
              setPosts(posts.filter(p => p._id !== post._id));
              navigate("/feed");
            }}>
              <Trash />
            </button>
          </div>
        ))
      ) : (
        <p>No posts available</p>
      )}
      ;
    </section>
  );
};

export default Feed;
