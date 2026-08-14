"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useEffect, useState, Fragment } from "react";
import MenuCard from "../../../src/components/MenuCard";
import InlineAdBanner from "../../../src/components/InlineAdBanner";
import { useCart } from "../../../src/context/CartContext";
import "../../../src/styles/CategoryPage.css";

function CategoryPage() {
  const params = useParams();
  const rawCategoryName = params.categoryName;
  const categoryName = Array.isArray(rawCategoryName) ? rawCategoryName[0] : rawCategoryName;
  const [filteredItems, setFilteredItems] = useState([]);
  const { totalItems, totalPrice } = useCart();

  useEffect(() => {
    if (categoryName) {
      const decodedCategory = decodeURIComponent(categoryName).toLowerCase();
      // Fetch all menu items and filter on the frontend to avoid API caching issues
      fetch(`/api/menu`)
        .then(res => res.json())
        .then(data => {
            const filtered = data.filter((item) => {
              if (decodedCategory === 'veg' || decodedCategory === 'non veg') {
                return item.type && item.type.toLowerCase() === decodedCategory;
              }
              return item.category && item.category.toLowerCase() === decodedCategory;
            });
            setFilteredItems(filtered || []);
        })
        .catch(err => console.error(err));
    }
  }, [categoryName]);

  return (
    <div className="category-page">
      <Link href="/" className="back-button">
        ← Back
      </Link>

      <h1>{categoryName ? decodeURIComponent(categoryName).toUpperCase() : ""}</h1>

      <div className="menu-grid">
        {filteredItems.map((item, index) => (
          <Fragment key={item.id}>
            <MenuCard item={item} />
            <InlineAdBanner />
          </Fragment>
        ))}
      </div>

      {totalItems > 0 && (
        <div style={{
          position: "fixed",
          bottom: "24px",
          left: "0",
          right: "0",
          display: "flex",
          justifyContent: "center",
          padding: "0 16px",
          zIndex: 100
        }}>
          <Link href="/checkout" style={{ width: "100%", maxWidth: "400px", textDecoration: "none" }}>
            <button style={{
              width: "100%",
              background: "#1A1817",
              color: "#FAF8F5",
              border: "none",
              padding: "16px 24px",
              borderRadius: "32px",
              fontSize: "16px",
              fontWeight: "bold",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
              cursor: "pointer"
            }}>
              <span>{totalItems} item{totalItems > 1 ? "s" : ""}</span>
              <span>View Cart →</span>
              <span>₹{totalPrice}</span>
            </button>
          </Link>
        </div>
      )}
    </div>
  );
}

export default CategoryPage;
