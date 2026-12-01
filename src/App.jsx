
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, changeQuantity, clearCart } from './redux/cartSlice';
import './App.css';

const products = [
  { id: 1, name: 'Classic White T-Shirt', category: 'T-Shirts', price: 599, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600' },
  { id: 2, name: 'Casual Beige Shirt', category: 'Shirts', price: 999, image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600' },
  { id: 3, name: 'Classic Blue Jeans', category: 'Jeans', price: 1299, image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600' },
  { id: 4, name: 'Black Essential T-Shirt', category: 'T-Shirts', price: 699, image: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600' },
  { id: 5, name: 'Everyday Casual Shirt', category: 'Shirts', price: 1099, image: 'https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?w=600' },
  { id: 6, name: 'Relaxed Fit Jeans', category: 'Jeans', price: 1499, image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600' }
];

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState('shop');
  const [paymentMethod, setPaymentMethod] = useState('UPI');

  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart.items);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    setPage('cart');
    window.scrollTo(0, 0);
  };

  const placeOrder = () => {
    dispatch(clearCart());
    setPage('success');
    window.scrollTo(0, 0);
  };

  return (
    <div className="app">
      <nav className="navbar">
        <h2 onClick={() => setPage('shop')} style={{ cursor: 'pointer' }}>
          THREADLINE.
        </h2>

        <div className="nav-links">
          <a href="#home" onClick={() => setPage('shop')}>Home</a>
          <a href="#categories" onClick={() => setPage('shop')}>Categories</a>
          <a href="#products" onClick={() => setPage('shop')}>Shop</a>
          <a
            href="#cart"
            onClick={(event) => {
              event.preventDefault();
              setPage('cart');
            }}
          >
            Cart ({cartCount})
          </a>
        </div>
      </nav>

      {page === 'shop' && (
        <>
          <section className="hero" id="home">
  <div className="hero-content">
    <p className="subtitle">NEW COLLECTION 2026</p>
    <h1>Style that speaks for you.</h1>
    <p>Discover everyday essentials for the modern man.</p>
    <button
      className="shop-button"
      onClick={() => document.getElementById('products').scrollIntoView()}
    >
      Shop Now
    </button>
  </div>

  <div className="hero-visual">
    <img
      src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
      alt="White men's T-shirt"
    />
    <img
      src="https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600"
      alt="Men's casual shirt"
    />
    <img
      src="https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600"
      alt="Men's fashion"
    />
    <span>THE EVERYDAY EDIT · 2026</span>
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
                  className={selectedCategory === category ? 'active-filter' : ''}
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
                    <button onClick={() => handleAddToCart(product)}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}

              {filteredProducts.length === 0 && <p>No products found.</p>}
            </div>
          </section>
        </>
      )}

      {page === 'cart' && (
        <section className="cart-section page-section">
          <h2>Your Shopping Cart</h2>

          {cart.length === 0 ? (
            <>
              <p>Your cart is currently empty.</p>
              <button className="checkout-button" onClick={() => setPage('shop')}>
                Continue Shopping
              </button>
            </>
          ) : (
            <>
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <span>{item.name}</span>

                  <div className="quantity-controls">
                    <button onClick={() => dispatch(changeQuantity({ id: item.id, amount: -1 }))}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => dispatch(changeQuantity({ id: item.id, amount: 1 }))}>+</button>
                  </div>

                  <strong>₹{item.price * item.quantity}</strong>
                </div>
              ))}

              <h3 className="cart-total">Total: ₹{cartTotal}</h3>

              <button className="checkout-button" onClick={() => setPage('payment')}>
                Proceed to Payment
              </button>
              <button className="back-button" onClick={() => setPage('shop')}>
                Continue Shopping
              </button>
            </>
          )}
        </section>
      )}

      {page === 'payment' && (
        <section className="payment-section page-section">
          <h2>Payment Options</h2>
          <p className="payment-total">Your total: ₹{cartTotal}</p>

          <div className="payment-options">
            {['UPI', 'Credit/Debit Card', 'Cash on Delivery'].map((method) => (
              <label className="payment-option" key={method}>
                <input
                  type="radio"
                  name="payment"
                  value={method}
                  checked={paymentMethod === method}
                  onChange={(event) => setPaymentMethod(event.target.value)}
                />
                {method}
              </label>
            ))}
          </div>

          <p className="demo-note">
            Demo checkout: no real payment will be collected.
          </p>

          <button
            className="checkout-button"
            onClick={placeOrder}
            disabled={cart.length === 0}
          >
            Place Order
          </button>

          <button className="back-button" onClick={() => setPage('cart')}>
            Back to Cart
          </button>
        </section>
      )}

      {page === 'success' && (
        <section className="success-section page-section">
          <h2>Thank You for Shopping!</h2>
          <p>Your ThreadLine order has been placed successfully.</p>
          <p>Payment method: {paymentMethod}</p>
          <button className="checkout-button" onClick={() => setPage('shop')}>
            Continue Shopping
          </button>
        </section>
      )}

      <footer>
        <p>© 2026 ThreadLine. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
