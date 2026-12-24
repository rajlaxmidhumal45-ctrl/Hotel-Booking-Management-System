function About() {
  return (
    <section className="page-section">
      <h3 className="subtitle">About Us</h3>

      <h1>Welcome To Royal Restaurant</h1>

      <div className="about-container">
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700"
          alt="Restaurant dining"
        />

        <div>
          <h2>We Serve Delicious Food</h2>

          <p>
            Royal Restaurant is a place where taste meets quality. We believe in
            providing fresh, healthy and delicious food to every customer.
          </p>

          <p>
            Our restaurant offers a comfortable environment, friendly staff and
            a memorable dining experience.
          </p>

          <h3>Our Specialities</h3>

          <ul>
            <li>Fresh Ingredients</li>
            <li>Professional Chefs</li>
            <li>Friendly Staff</li>
            <li>Excellent Hospitality</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
