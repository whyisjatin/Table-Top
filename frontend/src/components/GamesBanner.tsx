import { Gamepad2 } from "lucide-react";
import Link from "next/link";
import "../styles/GamesBanner.css";

function GamesBanner() {
  return (
    <Link href="/games" style={{ textDecoration: "none", display: "block" }}>
      <div className="games-banner">
        <Gamepad2 size={24} className="games-icon" />
        <div className="games-text">
          <h3>Play games until you wait for your order</h3>
        </div>
      </div>
    </Link>
  );
}

export default GamesBanner;
