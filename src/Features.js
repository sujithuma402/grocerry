import './Features.css';

export default function Features() {
  return (
    <section className="features">
      <div className="features-container">
        
        {/* Title with Ribbon */}
        <div className="features-title">
          <h2>Our <span className="ribbon">Features</span></h2>
        </div>

        {/* 3 Cards */}
        <div className="features-grid">
          
          {/* Card 1 - Fresh And Organic */}
          <div className="feature-card">
            <div className="card-inner">
              <img 
                src="https://cdn-icons-png.flaticon.com/512/2553/2553691.png" 
                alt="Fresh And Organic" 
                className="feature-icon"
              />
              <h3>Fresh And Organic</h3>
              <p>Lorem ipsum Dolor,sit Amet Consectetur Adipisicing</p>
            </div>
          </div>

          {/* Card 2 - Free Delivery - Active Orange */}
          <div className="feature-card active">
            <div className="card-inner">
              <img 
                src="https://cdn-icons-png.flaticon.com/512/411/411763.png" 
                alt="Free Delivery" 
                className="feature-icon"
              />
              <h3>Free Delivery</h3>
              <p>Lorem ipsum Dolor,sit Amet Consectetur Adipisicing Elite</p>
            </div>
          </div>

          {/* Card 3 - Easy Payment */}
          <div className="feature-card">
            <div className="card-inner">
              <img 
                src="https://cdn-icons-png.flaticon.com/512/5501/5501360.png" 
                alt="Easy Payment" 
                className="feature-icon"
              />
              <h3>Easy Payment</h3>
              <p>Lorem ipsum Dolor,sit Amet Consectetur Adipisicing Elite</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}