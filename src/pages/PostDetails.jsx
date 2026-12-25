
import { useParams, Link } from 'react-router-dom';

function PostDetails({ posts, loading, error }) {
  const { id } = useParams();

  if (loading) {
    return (
      <p className="status-message">
        Loading lesson...
      </p>
    );
  }

  if (error) {
    return (
      <p className="error-message">{error}</p>
    );
  }

  const post = posts.find(
    item => String(item.id) === id
  );

  if (!post) {
    return (
      <section className="container">
        <h2>Lesson Not Found</h2>

        <Link to="/" className="read-more">
          Return to Home
        </Link>
      </section>
    );
  }

  return (
    <article className="article-container">

      <span className="hero-label">
        {post.category}
      </span>

      <h1>{post.title}</h1>

      <p className="article-author">
        Written by {post.author}
      </p>

      <div className="article-body">
        <h2>Lesson Overview</h2>

        <p>{post.body}</p>
      </div>

      <Link to="/" className="back-link">
        ← Back to Educational Articles
      </Link>

    </article>
  );
}

export default PostDetails;

