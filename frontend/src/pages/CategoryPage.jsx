import { useParams, Link } from "react-router-dom";
import menuData from "../data/menuData";
import MenuCard from "../components/MenuCard";
import BannerAd from "../components/BannerAd";
import "../styles/CategoryPage.css";

function CategoryPage() {
  const { categoryName } = useParams();

  const filteredItems = menuData.filter(
    (item) =>
      item.category.toLowerCase() ===
      categoryName.toLowerCase()
  );

  return (
    <div className="category-page">

      <Link to="/" className="back-button">
        ← Back
      </Link>

      <h1>{categoryName.toUpperCase()}</h1>

      <div className="menu-grid">

        {filteredItems.flatMap((item, index) => {
          const elements = [
            <MenuCard
              key={item.id}
              item={item}
              addToCart={() => {}}
            />,
          ];

          if ((index + 1) % 2 === 0) {
            elements.push(
              <div
                className="ad-section"
                key={`ad-${index}`}
              >
                <BannerAd />
              </div>
            );
          }

          return elements;
        })}

      </div>

    </div>
  );
}

export default CategoryPage;