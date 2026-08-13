import "../styles/MenuCard.css";

function MenuCard({ item, addToCart }) {
  return (
    <div className="menu-card">
      <div className="image-container">
        <img src={item.image} alt={item.name} />
      </div>

      <div className="menu-content">
        <h3>{item.name}</h3>

        <div className="card-info">
          <span className="rating">⭐ {item.rating}</span>

          <span className="food-type">
            {item.type === "Veg" ? "🟢 Veg" : "🔴 Non Veg"}
          </span>
        </div>

        <p className="description">{item.description}</p>

        <div className="bottom-section">
          <h4>₹{item.price}</h4>

          <button onClick={() => addToCart(item)}>
            + Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default MenuCard;