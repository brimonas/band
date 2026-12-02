import { useNavigate } from "react-router-dom";
import { Home } from "lucide-react";
import "./BackToMenuButton.css";

const BackToMenuButton = () => {
  const navigate = useNavigate();

  const returnToHome = () => {
    navigate("/");
  };

  return (
    <button
      type="button"
      onClick={returnToHome}
      className="back-to-menu-btn"
      aria-label="Volver a la pantalla principal"
    >
      <Home size={16} strokeWidth={2} />
      <span>Volver al Menú</span>
    </button>
  );
};

export default BackToMenuButton;
