import { BrowserRouter, Routes, Route } from 'react-router-dom';
import CategoriesPage from './CategoriesPage';
import { CartProvider } from './CartContext';
import Header from './Header';
import Hero from './Hero';
import Features from './Features';
import Products from './Products';
import Categories from './Categories';
import Review from './Review';
import Blog from './Blog';
import Footer from './Footer';
import Cart from './Cart';
import About from './About';
import Contact from './Contact';




function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Products />
      <Categories />
      <Review />
      <Blog />
      <Footer />
    </>
  )
}

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/categories"element={<CategoriesPage/>}/>
          <Route path="/about" element={<About />} />
          <Route path="/vegetables" element={<CategoriesPage />} />
          <Route path="/dairy" element={<CategoriesPage />} />
          <Route path="/fruits" element={<CategoriesPage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;