"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function OrderStatusPage() {
  const [status, setStatus] = useState<"preparing" | "ready">("preparing");
  const [rating, setRating] = useState<number>(0);
  const [reviewText, setReviewText] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const router = useRouter();

  // Simulate order preparation time
  useEffect(() => {
    const timer = setTimeout(() => {
      setStatus("ready");
    }, 6000); // 6 seconds for demo purposes
    return () => clearTimeout(timer);
  }, []);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Real app would API POST this review data here
    setTimeout(() => {
      router.push("/");
    }, 3000);
  };

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "24px", minHeight: "100vh", background: "#FAF8F5", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      
      {status === "preparing" ? (
        <div style={{ textAlign: "center", animation: "pulse 2s infinite" }}>
          <div style={{ fontSize: "64px", marginBottom: "24px" }}>👨‍🍳</div>
          <h1 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "32px", color: "#1A1817", marginBottom: "8px" }}>
            Preparing your order...
          </h1>
          <p style={{ color: "#7A7571", fontSize: "16px" }}>The chefs are working their magic.</p>
          
          <Link href="/games" style={{ display: "inline-block", marginTop: "32px", padding: "16px 32px", background: "#FDFBF9", border: "1px solid #D5D1CB", borderRadius: "32px", color: "#1A1817", textDecoration: "none", fontWeight: "bold", boxShadow: "0 4px 12px rgba(0,0,0,0.05)" }}>
            Play Games while you wait 🎮
          </Link>
          <style>{`@keyframes pulse { 0% { opacity: 0.8; transform: scale(0.98); } 50% { opacity: 1; transform: scale(1); } 100% { opacity: 0.8; transform: scale(0.98); } }`}</style>
        </div>
      ) : (
        <div style={{ width: "100%", animation: "slideUp 0.5s ease-out" }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <div style={{ fontSize: "64px", marginBottom: "16px" }}>🍔✨</div>
            <h1 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "36px", color: "#16a34a", margin: "0" }}>
              Order Delivered!
            </h1>
          </div>

          {!submitted ? (
            <div style={{ background: "#FDFBF9", padding: "32px", borderRadius: "24px", boxShadow: "0 12px 32px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.04)" }}>
              <h2 style={{ fontSize: "20px", textAlign: "center", margin: "0 0 24px 0", color: "#1A1817" }}>How was your food?</h2>
              
              <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginBottom: "24px" }}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button 
                    key={star} 
                    onClick={() => setRating(star)}
                    style={{ background: "none", border: "none", fontSize: "40px", cursor: "pointer", color: rating >= star ? "#fbbf24" : "#e5e7eb", transition: "0.2s" }}
                  >
                    ★
                  </button>
                ))}
              </div>

              <textarea 
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Leave a review for the chef..." 
                style={{ width: "100%", padding: "16px", borderRadius: "12px", border: "1px solid #D5D1CB", fontSize: "16px", minHeight: "120px", fontFamily: "inherit", boxSizing: "border-box", marginBottom: "24px" }}
              />

              <button 
                onClick={handleSubmitReview}
                disabled={rating === 0}
                style={{
                  width: "100%",
                  background: rating > 0 ? "#1A1817" : "#9ca3af",
                  color: "white",
                  border: "none",
                  padding: "16px",
                  borderRadius: "32px",
                  fontSize: "16px",
                  fontWeight: "bold",
                  cursor: rating > 0 ? "pointer" : "not-allowed",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
                  transition: "0.2s"
                }}
              >
                SUBMIT REVIEW
              </button>
            </div>
          ) : (
            <div style={{ textAlign: "center", background: "#FDFBF9", padding: "40px 24px", borderRadius: "24px", boxShadow: "0 12px 32px rgba(0,0,0,0.06)" }}>
              <div style={{ fontSize: "48px", marginBottom: "16px" }}>❤️</div>
              <h2 style={{ fontSize: "24px", color: "#1A1817", marginBottom: "8px" }}>Thank you!</h2>
              <p style={{ color: "#7A7571" }}>Your feedback means the world to us.</p>
            </div>
          )}
          <style>{`@keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }`}</style>
        </div>
      )}
    </div>
  );
}
