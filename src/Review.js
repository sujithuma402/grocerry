import './Review.css';

export default function Review() {
  const reviews = [
    {
      id: 1,
      name: 'John Deo',
      img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
      text: 'Lorem ipsum Dolor, sit Amet Consectetur Adipisicing Elite Earum Aials Volupats Labore Est.Dolorum Tenetur!',
      rating: 5
    },
    {
      id: 2,
      name: 'John Deo',
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
      text: 'Lorem ipsum Dolor, sit Amet Consectetur Adipisicing Elite Earum Aials Volupats Labore Est.Dolorum Tenetur!',
      rating: 5
    },
    {
      id: 3,
      name: 'John Deo',
      img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
      text: 'Lorem ipsum Dolor, sit Amet Consectetur Adipisicing Elite Earum Aials Volupats Labore Est.Dolorum Tenetur!',
      rating: 4.5
    }
  ];

  return (
    <section className="review">
      <div className="review-container">
        
        {/* Title with Ribbon */}
        <div className="review-title">
          <h2>Customer's <span className="ribbon">Review</span></h2>
        </div>

        {/* 3 Review Cards */}
        <div className="review-grid">
          {reviews.map((review) => (
            <div key={review.id} className="review-card">
              <div className="review-inner">
                <img 
                  src={review.img} 
                  alt={review.name} 
                  className="review-avatar"
                />
                <p className="review-text">{review.text}</p>
                <h3 className="review-name">{review.name}</h3>
                
                {/* Stars */}
                <div className="review-rating">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="star">
                      {i < Math.floor(review.rating) ? '★' : i < review.rating ? '⯨' : '☆'}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}