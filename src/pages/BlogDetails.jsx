import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function BlogDetails() {

  const { id } = useParams();

  const [blog, setBlog] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then(res => res.json())
      .then(data => {
        setBlog(data);
      });
  }, [id]);

  return (
    <div>

      {blog && (
        <>
          <h2>{blog.title}</h2>
          <p>{blog.body}</p>
        </>
      )}

    </div>
  );
}

export default BlogDetails;