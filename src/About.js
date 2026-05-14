import './About.css';
import Footer from './Footer';

export default function About() {
  return (
    <>
      <section className="about-page">
        <div className="about-container">
          
          <h1 className="about-title">About Us</h1>
          
          <div className="about-image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1557821552-17105176677c?w=800&auto=format&fit=crop&q=60" 
              alt="Shopping Cart Illustration" 
              className="about-image"
            />
          </div>

          <div className="about-content">
            <p>
              We are a modern grocery brand focused on delivering fresh, organic, and high-quality 
              products for everyday life. Our goal is to offer fruits, vegetables, and dairy that are 
              both healthy and affordable, giving customers confidence in every purchase they make.
            </p>

            <p>
              We believe in sourcing directly from farmers, sustainable practices, and quality checks. 
              Every product we deliver is handpicked with attention to freshness and a passion for healthy living.
            </p>

            <p>
              Our team brings together experience, technology, and fresh ideas to deliver the best for 
              our customers. We're committed to offering a smooth shopping experience and 
              products that inspire your healthy lifestyle.
            </p>

            <p>
              Thank you for being a part of our journey. Together, we continue to build a better and 
              more nutritious future.
            </p>
          </div>

        </div>
      </section>
      <Footer />
    </>
  );
}