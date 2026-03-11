import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {

  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(res => res.json())
      .then(data => {
        setBlogs(data);
      });
  }, []);

  return (
    <div>
      <h2>All Blogs</h2>

      {blogs.slice(0,10).map((blog) => (
        <div key={blog.id}>
          <h3>{blog.title}</h3>

          <Link to={`/blogs/${blog.id}`}>
            Read More
          </Link>

        </div>
      ))}

    </div>
  );
}

export default Home;