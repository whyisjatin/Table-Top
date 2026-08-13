import { useNavigate } from "react-router-dom";
import "../styles/CategoryGrid.css";
import categoryData from "../data/categoryData";
import BannerAd from "./BannerAd";
import { Fragment } from "react";

function CategoryGrid() {
    const navigate = useNavigate();
  return (
    <div className="category-wrapper">
      {categoryData.flatMap((category, index) => {
        const elements = [
          <div
  className="category-card"
  key={category.id}
  onClick={() =>
    navigate(`/category/${category.name.toLowerCase()}`)
  }
>
            <img src={category.image} alt={category.name} />
            <h3>{category.name}</h3>
          </div>,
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
  );
}

export default CategoryGrid;
