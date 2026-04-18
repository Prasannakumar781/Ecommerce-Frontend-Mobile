import { Link } from "react-router-dom";
import "./Home.css"; // We'll add styles here

function Home() {
  const featuredProducts = [
    {
      id: 1,
      name: "Galaxy Tab S10 Ultra",
      image: "https://m.media-amazon.com/images/I/51vmwJbwoUL._AC_UF894,1000_QL80_.jpg",
      price: 1199,
    },
    {
      id: 2,
      name: "iPhone 17 Air",
      image: "https://www.usatoday.com/gcdn/authoring/authoring-images/2025/09/09/USAT/86061221007-applei-phone-aircolorlineup-250909.jpg?width=700&height=501&fit=crop&format=pjpg&auto=webp",
      price: 1299,
    },
    {
      id: 3,
      name: "MacBook Pro 16",
      image: "https://i.ebayimg.com/images/g/EGUAAOSwSWhjxdjA/s-l1600.webp",
      price: 2399,
    },
    {
      id: 4,
      name: "Dell XPS 13",
      image: "https://m.media-amazon.com/images/I/61kn7cyc46L._AC_UF894,1000_QL80_.jpg",
      price: 1499,
    },
  ];

  return (
    <div className="home-container">
      <header className="home-header">
        <h1>Welcome to Our World's No.1 Electronics Store!</h1>
        <p>Discover the best gadgets and electronics.</p>
        <Link to="/products">
          <button className="shop-now">Shop Now</button>
        </Link>
      </header>

      <section className="featured-products">
        <h2>Featured Products</h2>
        <div className="products-grid">
          {featuredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>${product.price.toFixed(2)}</p>
              <Link to="/products">
                <button className="view-btn">View Product</button>
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;


