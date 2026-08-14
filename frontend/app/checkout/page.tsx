"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "../../src/context/CartContext";

export default function CheckoutPage() {
  const { cart, removeFromCart, totalPrice, clearCart } = useCart();
  const router = useRouter();

  const taxes = totalPrice * 0.05; // 5% GST
  const serviceCharge = totalPrice * 0.05; // 5% Service Charge
  const grandTotal = totalPrice + taxes + serviceCharge;

  const handlePlaceOrder = () => {
    // In a real app, this would process payment or send to backend.
    // For now, we just clear the cart and go to status.
    clearCart();
    router.push("/order-status");
  };

  if (cart.length === 0) {
    return (
      <div style={{ maxWidth: "600px", margin: "0 auto", padding: "24px", minHeight: "100vh", background: "#FAF8F5", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <h1 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "28px" }}>Your cart is empty</h1>
        <Link href="/" style={{ marginTop: "16px", color: "#0f9d58", textDecoration: "none", fontWeight: "bold" }}>
          ← Back to Menu
        </Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "24px", minHeight: "100vh", background: "#FAF8F5" }}>
      <Link href="/" style={{ color: "#0f9d58", textDecoration: "none", fontWeight: "bold", fontSize: "16px", textTransform: "uppercase", letterSpacing: "1px" }}>
        ← Back
      </Link>
      
      <h1 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "36px", color: "#1A1817", marginTop: "24px", marginBottom: "32px" }}>
        Checkout
      </h1>

      <div style={{ background: "#FDFBF9", padding: "24px", borderRadius: "24px", boxShadow: "0 12px 32px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.04)", marginBottom: "24px" }}>
        <h2 style={{ fontSize: "18px", margin: "0 0 16px 0", borderBottom: "1px solid #Eae6df", paddingBottom: "12px" }}>Your Order</h2>
        
        {cart.map(item => (
          <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
            <div>
              <div style={{ fontWeight: "bold", color: "#1A1817" }}>{item.name}</div>
              <div style={{ fontSize: "12px", color: "#7A7571" }}>Qty: {item.quantity} × ₹{item.price}</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ fontWeight: "bold" }}>₹{item.price * item.quantity}</div>
              <button onClick={() => removeFromCart(item.id)} style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer", fontSize: "18px" }}>×</button>
            </div>
          </div>
        ))}

        <div style={{ borderTop: "1px dashed #D5D1CB", paddingTop: "16px", marginTop: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", color: "#7A7571" }}>
            <span>Subtotal</span>
            <span>₹{totalPrice.toFixed(2)}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", color: "#7A7571" }}>
            <span>Taxes (5%)</span>
            <span>₹{taxes.toFixed(2)}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", color: "#7A7571" }}>
            <span>Service Charge (5%)</span>
            <span>₹{serviceCharge.toFixed(2)}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "bold", fontSize: "20px", color: "#1A1817", marginTop: "12px", borderTop: "1px solid #Eae6df", paddingTop: "12px" }}>
            <span>Grand Total</span>
            <span>₹{grandTotal.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div style={{ background: "#FDFBF9", padding: "24px", borderRadius: "24px", boxShadow: "0 12px 32px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.04)", marginBottom: "40px" }}>
        <h2 style={{ fontSize: "18px", margin: "0 0 16px 0" }}>Details</h2>
        <input type="text" placeholder="Table Number" style={{ width: "100%", padding: "16px", borderRadius: "12px", border: "1px solid #D5D1CB", marginBottom: "16px", fontSize: "16px", boxSizing: "border-box" }} />
        <textarea placeholder="Any special cooking instructions?" style={{ width: "100%", padding: "16px", borderRadius: "12px", border: "1px solid #D5D1CB", fontSize: "16px", minHeight: "100px", fontFamily: "inherit", boxSizing: "border-box" }}></textarea>
      </div>

      <button onClick={handlePlaceOrder} style={{
        width: "100%",
        background: "#1A1817",
        color: "white",
        border: "none",
        padding: "20px",
        borderRadius: "32px",
        fontSize: "18px",
        fontWeight: "bold",
        cursor: "pointer",
        boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
        transition: "0.2s"
      }}>
        PAY & PLACE ORDER — ₹{grandTotal.toFixed(2)}
      </button>
    </div>
  );
}
