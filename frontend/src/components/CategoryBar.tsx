import "../styles/CategoryBar.css";

function CategoryBar({
  categories,
  selectedCategory,
  setSelectedCategory,
}) {
  return (
    <div className="category-bar">
      <button
        onClick={() => setSelectedCategory("All")}
        className={selectedCategory === "All" ? "active" : ""}
      >
        All
      </button>

      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setSelectedCategory(category)}
          className={selectedCategory === category ? "active" : ""}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryBar;