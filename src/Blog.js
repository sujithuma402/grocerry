import { FiUser, FiCalendar } from 'react-icons/fi';
import './Blog.css';

export default function Blog() {
  const blogs = [
    {
      id: 1,
      img: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600',
      author: 'Admin',
      date: '1st May, 2021',
      title: 'Fresh And Organic vegitables And Fruits',
      desc: 'Lorem ipsum Dolor, sit Amet Consectetur Adipisicing Elite'
    },
    {
      id: 2,
      img: 'https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?w=600',
      author: 'Admin',
      date: '1st May, 2021',
      title: 'Fresh And Organic vegitables And Fruits',
      desc: 'Lorem ipsum Dolor, sit Amet Consectetur Adipisicing Elite'
    },
    {
      id: 3,
      img: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=600',
      author: 'Admin',
      date: '1st May, 2021',
      title: 'Fresh And Organic vegitables And Fruits',
      desc: 'Lorem ipsum Dolor, sit Amet Consectetur Adipisicing Elite'
    }
  ];

  return (
    <section className="blog">
      <div className="blog-container">
        
        {/* Title with Ribbon */}
        <div className="blog-title">
          <h2>Our <span className="ribbon">Blog</span></h2>
        </div>

        {/* 3 Blog Cards */}
        <div className="blog-grid">
          {blogs.map((blog) => (
            <div key={blog.id} className="blog-card">
              <div className="blog-image-wrapper">
                <img src={blog.img} alt={blog.title} className="blog-img" />
              </div>
              
              <div className="blog-content">
                <div className="blog-meta">
                  <span className="meta-item">
                    <FiUser className="meta-icon" /> By {blog.author}
                  </span>
                  <span className="meta-item">
                    <FiCalendar className="meta-icon" /> {blog.date}
                  </span>
                </div>
                
                <h3 className="blog-heading">{blog.title}</h3>
                <p className="blog-desc">{blog.desc}</p>
                
                <button className="read-more-btn">
                  Read More
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}