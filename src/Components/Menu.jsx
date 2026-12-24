const foodItems = [
  {
    name: "Veg Pizza",
    price: 199,
    image: "photo- pizza",
  },
  {
    name: "Paneer Tikka",
    price: 220,
    image: "photo-1567188040759-fb8a883dc6d8",
  },
  {
    name: "One-Pot Veggie Mash Bowl",
    price: 350,
    image: "photo-1547592180-85f173990554",
  },
  {
    name: "Burger",
    price: 150,
    image: "photo-1568901346375-23c9450c58cd",
  },
  {
    name: "Pasta",
    price: 190,
    image: "photo-1473093295043-cdd812d0e601",
  },
  {
    name: "Chocolate Cake",
    price: 120,
    image: "photo-1578985545062-69928b1d9587",
  },
];

function Menu() {
  return (
    <section className="page-section">
      <h3 className="subtitle">Our Menu</h3>

      <h1>Explore Our Delicious Food</h1>

      <div className="food-container">
        {foodItems.map((food, index) => (
          <div className="food-card" key={index}>
            <img
              src={
                food.image === "photo- pizza"
                  ? "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
                  : `https://images.unsplash.com/${food.image}?w=500`
              }
              alt={food.name}
            />

            <div className="food-info">
              <h2>{food.name}</h2>

              <p>Fresh and delicious food.</p>

              <h3>₹{food.price}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Menu;
