import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <section className="panel-card">
      <h2>Page not found</h2>
      <Link to="/collector" className="primary-btn">
        Back to home
      </Link>
    </section>
  );
};

export default NotFoundPage;
