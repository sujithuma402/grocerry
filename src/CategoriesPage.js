import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './CategoriesPage.css';

export default function CategoriesPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const getCategoryFromPath = () => {
    if (location.pathname === '/vegetables') return 'Vegetables';
    if (location.pathname === '/fruits') return 'Fruits';
    if (location.pathname === '/dairy') return 'Dairy Products';
    if (location.pathname === '/meats') return 'Fresh Meats';
    if (location.pathname === '/categories') return 'Vegetables';
    return 'Vegetables';
  };

  const [activeCategory, setActiveCategory] = useState(getCategoryFromPath());

  useEffect(() => {
    setActiveCategory(getCategoryFromPath());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  const products = {
    'Vegetables': [
      { id: 1, name: 'Fresh Tomato', price: 4.99, image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400', brand: 'Avain Farm' },
      { id: 2, name: 'Organic Carrot', price: 2.99, image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400', brand: 'Avain Farm' },
      { id: 3, name: 'Green Cabbage', price: 3.49, image: 'https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=400', brand: 'Avain Farm' },
      { id: 4, name: 'Fresh Garlic', price: 2.49, image: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=400', brand: 'Avain Farm' },
      { id: 5, name: 'Red Onion', price: 1.99, image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400', brand: 'Avain Farm' },
      { id: 6, name: 'Green Broccoli', price: 3.99, image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400', brand: 'Avain Farm' },
      { id: 7, name: 'Fresh Potato', price: 2.49, image: 'https://images.unsplash.com/photo-1518977679171-b9253ca3a3aa?w=400', brand: 'Avain Farm' },
      { id: 8, name: 'Green Beans', price: 3.29, image: 'https://images.unsplash.com/photo-1597362925123-77861d3fbac7?w=400', brand: 'Avain Farm' },
      { id: 9, name: 'Sweet Corn', price: 2.79, image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=400', brand: 'Avain Farm' }
    ],
    'Fruits': [
      { id: 10, name: 'Fresh Orange', price: 5.99, image: 'https://images.unsplash.com/photo-1582979512210-99b6a53386f9?w=400', brand: 'Avain Farm' },
      { id: 11, name: 'Red Apple', price: 4.99, image: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400', brand: 'Avain Farm' },
      { id: 12, name: 'Yellow Banana', price: 2.49, image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400', brand: 'Avain Farm' },
      { id: 13, name: 'Fresh Grapes', price: 6.49, image: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=400', brand: 'Avain Farm' },
      { id: 14, name: 'Sweet Mango', price: 7.99, image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=400', brand: 'Avain Farm' },
      { id: 15, name: 'Green Kiwi', price: 5.49, image: 'https://images.unsplash.com/photo-1585059895524-72359e06133a?w=400', brand: 'Avain Farm' },
      { id: 16, name: 'Fresh Strawberry', price: 8.99, image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400', brand: 'Avain Farm' },
      { id: 17, name: 'Juicy Pineapple', price: 4.99, image: 'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=400', brand: 'Avain Farm' },
      { id: 18, name: 'Fresh Watermelon', price: 6.99, image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400', brand: 'Avain Farm' }
    ],
    'Dairy Products': [
      { id: 19, name: 'Fresh Milk', price: 8.99, image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400', brand: 'Avain milk' },
      { id: 20, name: 'Swiss Cheese', price: 12.99, image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400', brand: 'Avain milk' },
      { id: 21, name: 'Greek Yogurt', price: 6.99, image: 'https://images.unsplash.com/photo-1571212515416-fcaaa31f5d3b?w=400', brand: 'Avain milk' },
      { id: 22, name: 'Fresh Butter', price: 7.49, image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400', brand: 'Avain milk' },
      { id: 23, name: 'Organic Eggs', price: 5.99, image: 'https://images.unsplash.com/photo-1582722872445-44dc8211d6f9?w=400', brand: 'Avain milk' },
      { id: 24, name: 'Cottage Cheese', price: 4.99, image: 'https://images.unsplash.com/photo-1552767059-ce182ead6c1b?w=400', brand: 'Avain milk' },
      { id: 25, name: 'Fresh Cream', price: 6.49, image: 'https://images.unsplash.com/photo-1628088068450-b7e3f4c3e2a3?w=400', brand: 'Avain milk' },
      { id: 26, name: 'Mozzarella', price: 9.99, image: 'https://images.unsplash.com/photo-1589881133595-a3c085cb731d?w=400', brand: 'Avain milk' },
      { id: 27, name: 'Paneer Cubes', price: 8.49, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400', brand: 'Avain milk' }
    ],
    'Fresh Meats': [
      { id: 28, name: 'Fresh Chicken', price: 12.99, image: 'https://images.unsplash.com/photo-1587593810167-a3759234b112?w=400', brand: 'Avain Meats' },
      { id: 29, name: 'Beef Steak', price: 18.99, image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400', brand: 'Avain Meats' },
      { id: 30, name: 'Mutton Curry Cut', price: 16.99, image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400', brand: 'Avain Meats' },
      { id: 31, name: 'Fish Fillet', price: 14.99, image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400', brand: 'Avain Meats' },
      { id: 32, name: 'Prawns', price: 22.99, image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=400', brand: 'Avain Meats' },
      { id: 33, name: 'Chicken Breast', price: 11.99, image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400', brand: 'Avain Meats' },
      { id: 34, name: 'Lamb Chops', price: 19.99, image: 'https://images.unsplash.com/photo-1546964124-0cce460f38ef?w=400', brand: 'Avain Meats' },
      { id: 35, name: 'Turkey Slice', price: 13.99, image: 'https://images.unsplash.com/photo-1574672280600-4accfa5b6f98?w=400', brand: 'Avain Meats' },
      { id: 36, name: 'Salmon Fish', price: 24.99, image: 'https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?w=400', brand: 'Avain Meats' }
    ]
  };

  const categories = ['Vegetables', 'Fruits', 'Dairy Products', 'Fresh Meats'];

  const handleCategoryClick = (cat) => {
    setActiveCategory(cat);
    if (cat === 'Vegetables') navigate('/vegetables');
    if (cat === 'Fruits') navigate('/fruits');
    if (cat === 'Dairy Products') navigate('/dairy');
    if (cat === 'Fresh Meats') navigate('/meats');
  };

  const handleAddToCart = (product) => {
    alert(`Added ${product.name} to cart!`);
  };

  return (
    <div className="categories-page">
      <div className="categories-layout">

        <div className="categories-sidebar">
          <h2 className="sidebar-title">Categories</h2>
          <div className="sidebar-arrow">▼</div>

          <ul className="category-list">
            {categories.map((cat) => (
              <li
                key={cat}
                className={activeCategory === cat ? 'active' : ''}
                onClick={() => handleCategoryClick(cat)}
              >
                {cat}
              </li>
            ))}
          </ul>
        </div>

        <div className="products-section">
          <div className="products-grid">
            {products[activeCategory]?.slice(0, 9).map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-heart">♥</div>
                <img src={product.image} alt={product.name} className="product-img" />
                <div className="product-info">
                  <div className="product-price">${product.price}</div>
                  <h3 className="product-name">{product.name}</h3>
                  {product.brand && <p className="product-brand">{product.brand}</p>}
                  <button
                    className="buy-now-btn"
                    onClick={() => handleAddToCart(product)}
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="back-btn-wrapper">
            <button className="back-btn" onClick={() => navigate('/')}>
              ← Back
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}