import { useState } from 'react';
import './StaticPages.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would call a backend API endpoint.
    console.log('Contact form submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="page-wrapper static-page">
      <h1>Contact Us</h1>
      <p>Have a question or feedback? We'd love to hear from you.</p>

      {submitted && (
        <p className="success-text">
          Thank you for reaching out! We'll get back to you soon.
        </p>
      )}

      <form onSubmit={handleSubmit} className="contact-form">
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn-primary">
          Send Message
        </button>
      </form>

      <div className="contact-info">
        <h2>Other Ways to Reach Us</h2>
        <p>Email: support@shopcatalog.com</p>
        <p>Phone: +91 98765 43210</p>
        <p>Address: 123 Market Street, Mumbai, Maharashtra, India</p>
      </div>
    </div>
  );
};

export default Contact;
