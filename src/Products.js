import { useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';
import './Products.css';

export default function Products() {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const products = [
    { id: 1, name: 'Fresh Apple', price: '$4.99- $10.99', rating: 5, img: '/images/fresh apple.png' },
    { id: 2, name: 'Fresh Brinjal', price: '$4.99- $10.99', rating: 5, img: '/images/fresh brinjal.png' },
    { id: 3, name: 'Fresh Carrot', price: '$4.99- $10.99', rating: 5, img: '/images/fresh carrot.png' },
    { id: 4, name: 'Fresh Onion', price: '$4.99- $10.99', rating: 5, img: '/images/fresh onion.png' },
    { id: 5, name: 'Fresh Orange', price: '$4.99- $10.99', rating: 5, img: '/images/fresh orange.png' },
    { id: 6, name: 'Fresh Watermelon', price: '$4.99- $10.99', rating: 5, img: '/images/fresh watermelon.png' },
  ];

  const handleAddToCart = (product) => {
    addToCart(product);
    navigate('/cart'); // Cart page ku pogum
  };

  return (
    <section className="products">
      <div className="products-container">
        
        <div className="products-title">
          <h2>Our <span className="ribbon">products</span></h2>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <div className="card-inner">
                <img src={product.img} alt={product.name} className="product-img" />
                <h3>{product.name}</h3>
                <p className="price">{product.price}</p>
                
                <div className="rating">
                  {[...Array(product.rating)].map((_, i) => (
                    <span key={i} className="star">★</span>
                  ))}
                </div>

                <button 
                  className="add-btn" 
                  onClick={() => handleAddToCart(product)}
                >
                  Add to card
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}