"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Leaf, Drumstick, Utensils, Pizza, Sandwich, UtensilsCrossed, CupSoda, IceCream } from "lucide-react";
import "../styles/CategoryGrid.css";

const getCategoryIcon = (name) => {
  const n = name.toLowerCase();
  if (n === 'veg') return <Leaf size={24} className="category-icon" />;
  if (n === 'non veg') return <Drumstick size={24} className="category-icon" />;
  if (n === 'starters') return <Utensils size={24} className="category-icon" />;
  if (n === 'pizza') return <Pizza size={24} className="category-icon" />;
  if (n === 'burgers') return <Sandwich size={24} className="category-icon" />;
  if (n === 'pasta') return <UtensilsCrossed size={24} className="category-icon" />;
  if (n === 'drinks') return <CupSoda size={24} className="category-icon" />;
  if (n === 'desserts') return <IceCream size={24} className="category-icon" />;
  return <Utensils size={24} className="category-icon" />;
};

function CategoryGrid() {
    const router = useRouter();
    const [categoryData, setCategoryData] = useState([]);

    useEffect(() => {
        fetch('/api/categories')
            .then(res => res.json())
            .then(data => setCategoryData(data || []))
            .catch(err => console.error(err));
    }, []);

  return (
    <div className="category-wrapper">
      {categoryData.map((category) => (
        <div
          className="category-card"
          key={category.id}
          onClick={() =>
            router.push(`/category/${category.name.toLowerCase()}`)
          }
        >
          <h3>
            {getCategoryIcon(category.name)}
            <span>{category.name}</span>
          </h3>
        </div>
      ))}
    </div>
  );
}

export default CategoryGrid;
