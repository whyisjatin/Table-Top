import "../styles/RestaurantHeader.css";

function RestaurantHeader() {
  return (
    <div className="restaurant-header">

      <img
        src="https://images.unsplash.com/photo-1552566626-52f8b828add9"
        alt="Restaurant"
      />

      <div className="restaurant-details">

        <h1>Coffee House</h1>

        <p>
          📍 Khadakpada, Kalyan West
        </p>

        <div className="restaurant-rating">

          ⭐ 4.8

          <span>(500+ Reviews)</span>

        </div>

      </div>

    </div>
  );
}

export default RestaurantHeader;