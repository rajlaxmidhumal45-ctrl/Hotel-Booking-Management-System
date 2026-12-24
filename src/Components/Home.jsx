import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <h3>Welcome To Royal Restaurant</h3>

          <h1>
            Enjoy Our Delicious
            <span> Food</span>
          </h1>

          <p>
            Experience the taste of happiness. Enjoy delicious food prepared
            with fresh ingredients and love.
          </p>

          <Link to="/menu" className="main-btn">
            Explore Menu
          </Link>
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <h2>🍕</h2>
          <h3>Quality Food</h3>
          <p>Fresh ingredients and delicious food.</p>
        </div>

        <div className="feature-card">
          <h2>👨‍🍳</h2>
          <h3>Expert Chefs</h3>
          <p>Our chefs prepare food with passion.</p>
        </div>

        <div className="feature-card">
          <h2>🚚</h2>
          <h3>Fast Service</h3>
          <p>Enjoy excellent and quick service.</p>
        </div>

        <div className="feature-card">
          <h2>🍽️</h2>
          <h3>Best Quality</h3>
          <p>Enjoy a wonderful dining experience.</p>
        </div>
      </section>

      <section className="home-about">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=700"
          alt="Restaurant interior"
        />

        <div>
          <h3>About Our Restaurant</h3>

          <h1>Welcome To Royal Restaurant</h1>

          <p>
            We provide delicious food, excellent hospitality and a comfortable
            atmosphere. Visit us with your family and friends.
          </p>

          <Link to="/about" className="main-btn">
            Read More
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
