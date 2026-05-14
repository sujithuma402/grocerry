import { useNavigate } from 'react-router-dom';
import './Categories.css';

export default function Categories() {
  const navigate = useNavigate();

  const categories = [
    { 
      id: 1, 
      name: 'Fresh Vegetables', 
      offer: 'Upto 45% Off', 
      img: '/images/fresh vegetables1.png',
      link: '/vegetables'
    },
    { 
      id: 2, 
      name: 'Dairy Products', 
      offer: 'Upto 45% Off', 
      img: '/images/dairy products.png',
      link: '/dairy'
    },
    { 
      id: 3, 
      name: 'Fresh Fruits', 
      offer: 'Upto 45% Off', 
      img: '/images/fresh fruits.png',
      link: '/fruits'
    },
  ];

  const handleShowMore = (link) => {
    navigate(link);
  };

  return (
    <section className="categories">
      <div className="categories-container">
        
        <div className="categories-title">
          <h2>Our <span className="ribbon">Categories</span></h2>
        </div>

        <div className="categories-grid">
          {categories.map((category) => (
            <div key={category.id} className="category-card">
              <div className="card-inner">
                <img 
                  src={category.img} 
                  alt={category.name} 
                  className="category-img"
                />
                <h3>{category.name}</h3>
                <p className="offer">{category.offer}</p>
                
                <button 
                  className="show-more-btn"
                  onClick={() => handleShowMore(category.link)}
                >
                  Show More
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}