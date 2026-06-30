import './StaticPages.css';

const About = () => {
  return (
    <div className="page-wrapper static-page">
      <h1>About Us</h1>
      <p>
        Welcome to <strong>ShopCatalog</strong>, a full-stack e-commerce product
        catalog built as a college capstone project. Our platform demonstrates a
        complete shopping experience — from browsing and searching products to
        managing a cart and checking out.
      </p>
      <p>
        This project was built using the MERN stack: MongoDB for the database,
        Express.js and Node.js for the backend REST API, and React.js (with
        Vite) for a fast, responsive frontend. It showcases authentication with
        JWT, role-based access control for admins, and full CRUD operations on
        products.
      </p>
      <h2>Our Mission</h2>
      <p>
        To provide a clean, intuitive, and responsive shopping experience while
        demonstrating modern web development best practices including
        component-based architecture, RESTful API design, and secure
        authentication.
      </p>
      <h2>Key Features</h2>
      <ul>
        <li>Secure user authentication with JWT</li>
        <li>Product search, filtering, and sorting</li>
        <li>Persistent shopping cart</li>
        <li>Admin dashboard for product management</li>
        <li>Fully responsive design across devices</li>
      </ul>
    </div>
  );
};

export default About;
