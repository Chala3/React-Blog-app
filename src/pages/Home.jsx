
import PostCard from '../components/PostCard';

function Home({ posts, loading, error }) {
  if (loading) {
    return (
      <p className="status-message">
        Loading educational articles...
      </p>
    );
  }

  if (error) {
    return (
      <p className="error-message">
        {error}
      </p>
    );
  }

  return (
    <section className="container">

      <div className="hero">
        <span className="hero-label">
          LEARN • EXPLORE • GROW
        </span>

        <h1>Knowledge Begins With Curiosity.</h1>

        <p>
          Explore educational articles about science,
          mathematics, technology and programming.
          Develop your knowledge and discover new ideas.
        </p>
      </div>

      <div className="section-heading">
        <div>
          <h2>Educational Articles</h2>
          <p>Improve your knowledge one lesson at a time.</p>
        </div>

        <span>{posts.length} Lessons</span>
      </div>

      {posts.length === 0 ? (
        <p className="status-message">
          No educational articles are available.
        </p>
      ) : (
        <div className="posts-grid">
          {posts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}

    </section>
  );
}

export default Home;
