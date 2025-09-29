import React, { useState, useEffect } from "react";
import "../component/css/blog.css";

function Blog() {
  const [posts, setPosts] = useState([]);

  // Simulate fetching blog posts
  useEffect(() => {
    const dummyPosts = [
      { id: 1, title: "Destinations", content: "Hidden Gems of Southeast Asia" },
      { id: 2, title: "Travel Tips", content: "Budget Travel Hacks That Actually Work" },
      { id: 3, title: "Solo Travel", content: "Solo Female Travel: My Journey to 30 Countries" },
    ];
    setPosts(dummyPosts);
  }, []);

  return (
    <section className="blogs" id="blogs">
      <h2>Latest Adventure</h2>
      <div className="blog-list">
        {posts.map((post) => (
          <div key={post.id} className="blog-card">
            <h3>{post.title}</h3>
            <p>{post.content}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Blog;
