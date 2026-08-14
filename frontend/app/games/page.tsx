"use client";

import Link from "next/link";

export default function GamesHub() {
  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "32px 24px", minHeight: "100vh", background: "#FAF8F5" }}>
      <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "#0f9d58", textDecoration: "none", fontWeight: "700", fontSize: "14px", textTransform: "uppercase", letterSpacing: "1px" }}>
        <span>←</span> Back to Menu
      </Link>
      
      <div style={{ marginTop: "40px", marginBottom: "40px" }}>
        <h1 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "42px", color: "#1A1817", margin: "0 0 8px 0" }}>
          Arcade
        </h1>
        <p style={{ color: "#7A7571", fontSize: "16px", margin: "0" }}>Kill time while we prepare your food.</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
        <Link href="/games/baddie-detector" style={{ textDecoration: "none" }}>
          <div style={{
            background: "linear-gradient(145deg, #ffffff, #fdfbf9)",
            border: "1px solid rgba(0,0,0,0.04)",
            borderRadius: "24px",
            padding: "24px",
            display: "flex",
            alignItems: "center",
            gap: "24px",
            boxShadow: "0 12px 32px rgba(0,0,0,0.06)",
            transition: "transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.2s"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-4px)";
            e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,0,0,0.1)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 12px 32px rgba(0,0,0,0.06)";
          }}
          >
            <div style={{ 
              width: "80px", 
              height: "80px", 
              background: "#FDF3F3",
              borderRadius: "20px", 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center", 
              fontSize: "36px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
              border: "1px solid rgba(236, 72, 153, 0.15)",
              flexShrink: 0
            }}>
              💅
            </div>
            <div>
              <h3 style={{ margin: "0 0 6px 0", fontSize: "22px", color: "#1A1817", fontFamily: "var(--font-playfair), serif", fontWeight: "700" }}>
                Baddie Detector
              </h3>
              <p style={{ margin: "0", color: "#7A7571", fontSize: "14px", lineHeight: "1.5" }}>
                Are you a certified baddie? Let the AI scan your face and decide your fate.
              </p>
            </div>
          </div>
        </Link>

        <Link href="/games/tic-tac-toe" style={{ textDecoration: "none" }}>
          <div style={{
            background: "linear-gradient(145deg, #ffffff, #fdfbf9)",
            border: "1px solid rgba(0,0,0,0.04)",
            borderRadius: "24px",
            padding: "24px",
            display: "flex",
            alignItems: "center",
            gap: "24px",
            boxShadow: "0 12px 32px rgba(0,0,0,0.06)",
            transition: "transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.2s"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-4px)";
            e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,0,0,0.1)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 12px 32px rgba(0,0,0,0.06)";
          }}
          >
            <div style={{ 
              width: "80px", 
              height: "80px", 
              background: "#F0F7FF",
              borderRadius: "20px", 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center", 
              fontSize: "36px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
              border: "1px solid rgba(59, 130, 246, 0.15)",
              flexShrink: 0
            }}>
              ❌
            </div>
            <div>
              <h3 style={{ margin: "0 0 6px 0", fontSize: "22px", color: "#1A1817", fontFamily: "var(--font-playfair), serif", fontWeight: "700" }}>
                Tic Tac Toe
              </h3>
              <p style={{ margin: "0", color: "#7A7571", fontSize: "14px", lineHeight: "1.5" }}>
                The classic X and O. Challenge a friend to a quick match while you wait.
              </p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
