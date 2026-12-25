
import { Link } from 'react-router-dom';

function PostCard({ post }) {
  return (
    <article className="post-card">

      <span className="post-category">
        {post.category}
      </span>

      <h2>{post.title}</h2>

      <p>
        {post.body.slice(0, 125)}...
      </p>

      <Link
        to={`/posts/${post.id}`}
        className="read-more"
      >
        Read Lesson →
      </Link>

    </article>
  );
}

export default PostCard;
