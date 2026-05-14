import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        
        {/* Left - Vegetables Image */}
        <div className="hero-image">
          <img 
            src="images/hero1.png" 
            alt="Fresh Organic Vegetables" 
          />
        </div>

        {/* Right - Text Content */}
        <div className="hero-content">
          <h1 className="hero-title">
            Fresh And <span className="highlight">Organic</span> Products For You
          </h1>
          
          <p className="hero-desc">
            Lorem ipsum Dolor,sit Amet Consectetur Adipisicing Elite. 
            Earum Aials Volupats Labore Est,Dolorum Tenetur!
          </p>

          <button className="shop-btn">
            Shop Now
          </button>
        </div>

      </div>
    </section>
  );
}