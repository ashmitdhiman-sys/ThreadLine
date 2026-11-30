
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, changeQuantity, clearCart } from './redux/cartSlice';
import './App.css';

const products = [
  {
    id: 1,
    name: 'Classic White T-Shirt',
    category: 'T-Shirts',
    price: 599,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600'
  },
  {
    id: 2,
    name: 'Casual Beige Shirt',
    category: 'Shirts',
    price: 999,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600'
  },
  {
    id: 3,
    name: 'Classic Blue Jeans',
    category: 'Jeans',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600'
  },
  {
    id: 4,
    name: 'Black Essential T-Shirt',
    category: 'T-Shirts',
    price: 699,
    image: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600'
  },
  {
    id: 5,
    name: 'Everyday Casual Shirt',
    category: 'Shirts',
    price: 1099,
    image: 'https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?w=600'
  },
  {
    id: 6,
    name: 'Relaxed Fit Jeans',
    category: 'Jeans',
    price: 1499,
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600'
  }
];

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');

  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart.items);

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'All' ||
      product.category === selectedCategory;

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const checkout = () => {
    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    alert('Thank you for shopping with ThreadLine! Your order is confirmed.');
    dispatch(clearCart());
  };

  return (
    <div className="app">
      <nav className="navbar">
        <h2>THREADLINE.</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#categories">Categories</a>
          <a href="#products">Shop</a>
          <a href="#cart">Cart ({cartCount})</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div>
          <p className="subtitle">NEW COLLECTION 2026</p>
          <h1>Style that speaks for you.</h1>
          <p>Discover everyday essentials for the modern man.</p>
          <a href="#products" className="shop-button">
            Shop Now
          </a>
        </div>
      </section>

      <section className="categories" id="categories">
        <h2>Explore Categories</h2>
        <div className="category-list">
          {['T-Shirts', 'Shirts', 'Jeans'].map((category) => (
            <button
              className="category-card"
              key={category}
              onClick={() => {
                setSelectedCategory(category);
                document.getElementById('products').scrollIntoView();
              }}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <section className="products" id="products">
        <h2>Our Collection</h2>

        <input
          className="search-input"
          type="text"
          placeholder="Search for products..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <div className="filter-buttons">
          {['All', 'T-Shirts', 'Shirts', 'Jeans'].map((category) => (
            <button
              key={category}
              className={
                selectedCategory === category ? 'active-filter' : ''
              }
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <div className="product-info">
                <h3>{product.name}</h3>
                <p>{product.category}</p>
                <h4>₹{product.price}</h4>
                <button onClick={() => dispatch(addToCart(product))}>
                  Add to Cart
                </button>
              </div>
            </div>
          ))}

          {filteredProducts.length === 0 && (
            <p>No products found.</p>
          )}
        </div>
      </section>

      <section className="cart-section" id="cart">
        <h2>Your Shopping Cart</h2>

        {cart.length === 0 ? (
          <p>Your cart is currently empty.</p>
        ) : (
          <>
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <span>{item.name}</span>

                <div className="quantity-controls">
                  <button
                    onClick={() =>
                      dispatch(changeQuantity({
                        id: item.id,
                        amount: -1
                      }))
                    }
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      dispatch(changeQuantity({
                        id: item.id,
                        amount: 1
                      }))
                    }
                  >
                    +
                  </button>
                </div>

                <strong>₹{item.price * item.quantity}</strong>
              </div>
            ))}

            <h3 className="cart-total">Total: ₹{cartTotal}</h3>

            <button className="checkout-button" onClick={checkout}>
              Proceed to Checkout
            </button>
          </>
        )}
      </section>

      <footer>
        <p>© 2026 ThreadLine. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
