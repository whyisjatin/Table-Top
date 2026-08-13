import CategoryGrid from "../components/CategoryGrid";
import RestaurantHeader from "../components/RestaurantHeader";
import { useState } from "react";
import SearchBar from "../components/SearchBar";
import MenuCard from "../components/MenuCard";
import BannerAd from "../components/BannerAd";
import CartButton from "../components/CartButton";
import CartDrawer from "../components/CartDrawer";
import menuData from "../data/menuData";
import OrderForm from "../components/OrderForm";
import "../styles/Home.css";

function Home() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showOrderForm, setShowOrderForm] = useState(false);

  const categories = [...new Set(menuData.map((item) => item.category))];

  // ==========================
  // ADD TO CART
  // ==========================
  const addToCart = (item) => {
    const existingItem = cart.find(
      (cartItem) => cartItem.id === item.id
    );

    if (existingItem) {
      const updatedCart = cart.map((cartItem) =>
        cartItem.id === item.id
          ? {
              ...cartItem,
              quantity: cartItem.quantity + 1,
            }
          : cartItem
      );

      setCart(updatedCart);
    } else {
      setCart([
        ...cart,
        {
          ...item,
          quantity: 1,
        },
      ]);
    }
  };

  // ==========================
  // INCREASE QUANTITY
  // ==========================
  const increaseQuantity = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  // ==========================
  // DECREASE QUANTITY
  // ==========================
  const decreaseQuantity = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };
  const clearCart = () => {
  setCart([]);
};

  // ==========================
  // FILTER MENU
  // ==========================
  const filteredMenu = menuData.filter((item) => {
    if (selectedCategory === "All") {
      return true;
    }

    return item.category === selectedCategory;
  });

  return (
    <>
      <div className="home-container">
        <RestaurantHeader />
          <CategoryGrid />
      </div>

      <CartButton
        cart={cart}
        onClick={() => setIsCartOpen(true)}
      />

      <CartDrawer
  cart={cart}
  isOpen={isCartOpen}
  setIsOpen={setIsCartOpen}
  increaseQuantity={increaseQuantity}
  decreaseQuantity={decreaseQuantity}
  clearCart={clearCart}
  setShowOrderForm={setShowOrderForm}
/>
<OrderForm
  isOpen={showOrderForm}
  setIsOpen={setShowOrderForm}
/>
    </>
  );
}

export default Home;