import { Link } from 'react-router-dom';
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import './Footer.css';

export default function Footer() {
  const handleSubscribe = (e) => {
    e.preventDefault();
    alert('Subscribed successfully!');
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        
        <div className="footer-grid">
          
          {/* Column 1 - GroCo */}
          <div className="footer-col">
            <div className="footer-logo">
              <span className="logo-icon">🛒</span>
              <h3>GroCo</h3>
            </div>
            <p className="footer-desc">
              Lorem ipsum Dolor, sit Amet Consectetur Adipisicing Elite Earum Aials Volupats Labore Est.Dolorum Tenetur!
            </p>
            <div className="social-icons">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link"><FaFacebookF /></a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link"><FaTwitter /></a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link"><FaInstagram /></a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link"><FaLinkedinIn /></a>
            </div>
          </div>

          {/* Column 2 - Contact Info */}
          <div className="footer-col">
            <h4 className="footer-heading">contact Info</h4>
            <ul className="contact-list">
              <li><FiPhone className="contact-icon" /> +123-9887-0987</li>
              <li><FiPhone className="contact-icon" /> +123-9887-0987</li>
              <li><FiMail className="contact-icon" /> gayauthi@gmail.com</li>
              <li><FiMapPin className="contact-icon" /> Mumbai, India-9989876</li>
            </ul>
          </div>

          {/* Column 3 - Quick Link */}
          <div className="footer-col">
            <h4 className="footer-heading">Quick Link</h4>
            <ul className="quick-links">
              <li><Link to="/">Home</Link></li>
              <li><a href="#features">Features</a></li>
              <li><a href="#products">Products</a></li>
              <li><a href="#categories">Categories</a></li>
              <li><a href="#review">Review</a></li>
              <li><a href="#blog">Blog</a></li>
            </ul>
          </div>

          {/* Column 4 - Newsletter */}
          <div className="footer-col">
            <h4 className="footer-heading">Newsletter</h4>
            <p className="newsletter-text">Subscribe For Latest Updates</p>
            <form onSubmit={handleSubscribe} className="newsletter-form">
              <input 
                type="email" 
                placeholder="Enter Your Email" 
                className="newsletter-input"
                required
              />
              <button type="submit" className="subscribe-btn">
                Subscribe
              </button>
            </form>
          </div>

        </div>

      </div>
    </footer>
  );
}