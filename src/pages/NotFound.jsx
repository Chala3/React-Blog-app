
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="not-found">

      <h1>404</h1>

      <h2>Page Not Found</h2>

      <p>
        Sorry, the educational page you are looking
        for does not exist.
      </p>

      <Link to="/" className="submit-button">
        Return to Home
      </Link>

    </section>
  );
}

export default NotFound;
