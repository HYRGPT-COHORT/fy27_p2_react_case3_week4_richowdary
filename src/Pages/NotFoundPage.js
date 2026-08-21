import { Link } from 'react-router-dom';
 
function NotFoundPage() {
  return (
    <section className="state-panel">
      <h1>Page not found</h1>
      <p>The page you requested does not exist.</p>
      <Link className="primary-button" to="/">
        Back to Products
      </Link>
    </section>
  );
}
 
export default NotFoundPage;