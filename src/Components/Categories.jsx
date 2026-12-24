const categories = [
  {
    name: "Starters",
    image: "photo-1625938144755-652e08e359b7",
  },
  {
    name: "Main Course",
    image: "photo-1547592180-85f173990554",
  },
  {
    name: "Desserts",
    image: "photo-1488477181946-6428a0291777",
  },
  {
    name: "Beverages",
    image: "photo-1544145945-f90425340c7e",
  },
];
function Categories() {
  return (
    <section className="page-section">
      <h3 className="subtitle">Food Categories</h3>

      <h1>Explore Our Categories</h1>

      <div className="category-container">
        {categories.map((category, index) => (
          <div className="category-card" key={index}>
            <img
              src={`https://images.unsplash.com/${category.image}?w=500`}
              alt={category.name}
            />

            <h2>{category.name}</h2>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;
